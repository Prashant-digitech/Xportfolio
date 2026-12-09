"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Mic,
  Square,
  X,
  Send,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowUpRight,
  Loader2,
  Music,
} from "lucide-react";
import { usePortfolio } from "@/components/PortfolioContext";
import { processVoiceCommand } from "@/lib/voiceNlpEngine";
import type { PortfolioSearchResult } from "@/lib/portfolioSearch";
import { trackEvent } from "@/utils/telemetry";
import { cinematicMusic } from "@/utils/cinematicMusic";

interface AssistantTurn {
  id: string;
  role: "user" | "assistant";
  text: string;
  intentLabel?: string;
  results?: PortfolioSearchResult[];
  routeHref?: string;
}

const MAX_RECORD_SECONDS = 30;

const QUICK_VOICE_PROMPTS = [
  "Open Gallery",
  "How many projects remaining?",
  "Show EduTrack AI",
  "Open Movie Posters",
  "Switch to light mode",
];

function getSupportedAudioMimeType(): string {
  if (typeof MediaRecorder === "undefined") return "";
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
  ];
  return candidates.find((m) => MediaRecorder.isTypeSupported(m)) || "";
}

export default function VoiceAssistantDock() {
  const router = useRouter();
  const { setTheme } = useTheme();
  const { toggleRecruiterMode, toggleSound, activeVideo } = usePortfolio();

  const [open, setOpen] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [listening, setListening] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [textInput, setTextInput] = useState("");
  const [processing, setProcessing] = useState(false);
  const [audioLevels, setAudioLevels] = useState<number[]>([0.2, 0.25, 0.2, 0.25, 0.2]);
  const [micSupported, setMicSupported] = useState(true);
  const [turns, setTurns] = useState<AssistantTurn[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! Tap the mic to record your voice (up to 30s) or type anything — I can open pages, search projects like EduTrack AI or DeepAstro, report gallery completion %, or toggle themes.",
      intentLabel: "NLP & Voice Ready",
    },
  ]);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMicSupported(
      typeof navigator !== "undefined" &&
        Boolean(navigator.mediaDevices?.getUserMedia) &&
        typeof MediaRecorder !== "undefined"
    );

    const muted = cinematicMusic.isUserMuted();
    setMusicEnabled(!muted);

    if (!muted) {
      void cinematicMusic.start();
    }

    const unlockAutoplay = () => {
      if (!cinematicMusic.isUserMuted() && !cinematicMusic.getIsPlaying()) {
        void cinematicMusic.start();
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cinematicMusic.stop();
      } else if (!cinematicMusic.isUserMuted()) {
        void cinematicMusic.start();
      }
    };

    window.addEventListener("pointerdown", unlockAutoplay, { passive: true });
    window.addEventListener("keydown", unlockAutoplay, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("pointerdown", unlockAutoplay);
      window.removeEventListener("keydown", unlockAutoplay);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    if (activeVideo) {
      cinematicMusic.stop();
    } else if (musicEnabled && !cinematicMusic.isUserMuted()) {
      void cinematicMusic.start();
    }
  }, [activeVideo, musicEnabled]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [turns, transcribing, processing, open]);

  const cleanupAudioResources = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAudioLevels([0.2, 0.25, 0.2, 0.25, 0.2]);
    setRecordSeconds(0);
  }, []);

  const speakReply = useCallback(
    (text: string) => {
      if (!voiceOutputEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.03;
        utterance.pitch = 1.0;
        utterance.onstart = () => setSpeaking(true);
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utterance);
      } catch {
        setSpeaking(false);
      }
    },
    [voiceOutputEnabled]
  );

  const executeCommand = useCallback(
    async (rawQuery: string) => {
      const trimmed = rawQuery.trim();
      if (!trimmed) return;

      setTurns((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: "user", text: trimmed },
      ]);
      setProcessing(true);
      trackEvent("voice_assistant_query", trimmed, "global");

      const nlp = processVoiceCommand(trimmed);

      if (nlp.intent === "theme" && nlp.themeTarget) {
        setTheme(nlp.themeTarget);
      } else if (nlp.intent === "recruiter_mode" && typeof nlp.recruiterTarget === "boolean") {
        toggleRecruiterMode(nlp.recruiterTarget);
      } else if (nlp.intent === "music_toggle") {
        const nextEnabled =
          typeof nlp.musicTarget === "boolean"
            ? nlp.musicTarget
            : !musicEnabled;
        cinematicMusic.setUserMuted(!nextEnabled);
        setMusicEnabled(nextEnabled);
      } else if (nlp.intent === "sound_toggle") {
        toggleSound();
      } else if (nlp.intent === "scroll_top" && typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (nlp.intent === "navigate" && nlp.routeHref) {
        if (nlp.routeHref.endsWith(".pdf")) {
          window.open(nlp.routeHref, "_blank", "noopener,noreferrer");
        } else {
          router.push(nlp.routeHref);
        }
      }

      if (nlp.intent !== "ai_query") {
        setTurns((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: nlp.displayReply,
            intentLabel: nlp.intent.replace("_", " ").toUpperCase(),
            results: nlp.results,
            routeHref: nlp.routeHref,
          },
        ]);
        speakReply(nlp.spokenReply);
        setProcessing(false);
        return;
      }

      // Open-ended AI fallback via /api/ai
      try {
        const res = await fetch("/api/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: trimmed,
            system:
              "You are PS Voice Assistant for Prashant Sisodhiya's portfolio (Senior Product & UI/UX Designer, Creative Director, Educator; 14 UI/UX case studies including EduTrack AI, DeepAstro, TradeX Pro, CosmosX, Veronixx; 13 creative galleries; 7 motion showreels). Answer concisely in 1-3 sentences.",
            maxTokens: 220,
            temperature: 0.3,
          }),
        });
        const data = (await res.json()) as { success?: boolean; content?: string };
        const replyText =
          data?.success && typeof data.content === "string" && data.content.trim()
            ? data.content.trim()
            : "Prashant Sisodhiya is a Senior Product & UI/UX Designer, Creative Director, and Educator with 14 UI/UX case studies including EduTrack AI, DeepAstro, and TradeX Pro, plus 13 creative galleries.";
        setTurns((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: replyText,
            intentLabel: "AI ASSISTANT",
          },
        ]);
        speakReply(replyText.slice(0, 260));
      } catch {
        const fallback =
          "I couldn't reach the cloud AI right now, but you can ask me to open any page (Gallery, UX, Motion, Journey), check completion %, or search projects like EduTrack AI.";
        setTurns((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: fallback,
            intentLabel: "OFFLINE FALLBACK",
          },
        ]);
        speakReply(fallback);
      } finally {
        setProcessing(false);
      }
    },
    [musicEnabled, router, setTheme, speakReply, toggleRecruiterMode, toggleSound]
  );

  const stopAndTranscribe = useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
    }
    setListening(false);
  }, []);

  const startListening = useCallback(async () => {
    setOpen(true);

    if (!micSupported) {
      setTurns((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          role: "assistant",
          text: "Microphone recording is unavailable in this browser context. Type your command below and press Enter.",
          intentLabel: "TEXT INPUT",
        },
      ]);
      return;
    }

    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      // Live audio level meter from the active microphone stream
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);

        const tick = () => {
          analyser.getByteTimeDomainData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i++) {
            const v = (data[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / data.length);
          const norm = Math.min(1, rms * 6);
          setAudioLevels([
            Math.max(0.18, norm * 0.75),
            Math.max(0.22, norm * 0.95),
            Math.max(0.25, norm),
            Math.max(0.22, norm * 0.9),
            Math.max(0.18, norm * 0.7),
          ]);
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      } catch {
        // Waveform fallback if AudioContext is blocked
      }

      const mimeType = getSupportedAudioMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      recorder.onstop = async () => {
        const blobType = mimeType || "audio/webm";
        const audioBlob = new Blob(chunksRef.current, { type: blobType });
        chunksRef.current = [];
        cleanupAudioResources();

        if (audioBlob.size < 500) {
          setTurns((prev) => [
            ...prev,
            {
              id: `warn-${Date.now()}`,
              role: "assistant",
              text: "No audio captured. Hold or speak clearly into your microphone, then tap Stop & Send.",
              intentLabel: "AUDIO CHECK",
            },
          ]);
          return;
        }

        setTranscribing(true);
        try {
          const formData = new FormData();
          formData.append("audio", audioBlob, "voice-command.webm");
          const res = await fetch("/api/transcribe", {
            method: "POST",
            body: formData,
          });
          const data = (await res.json()) as { transcript?: string; error?: string };
          const transcript = (data?.transcript || "").trim();

          if (!transcript) {
            setTurns((prev) => [
              ...prev,
              {
                id: `empty-${Date.now()}`,
                role: "assistant",
                text: data?.error
                  ? `Transcription error: ${data.error}`
                  : "I didn't catch clear words in that recording. Please try speaking again or type your command below.",
                intentLabel: "TRANSCRIPTION",
              },
            ]);
          } else {
            await executeCommand(transcript);
          }
        } catch {
          setTurns((prev) => [
            ...prev,
            {
              id: `err-${Date.now()}`,
              role: "assistant",
              text: "Network error while transcribing audio. You can still type any command below.",
              intentLabel: "TRANSCRIPTION ERROR",
            },
          ]);
        } finally {
          setTranscribing(false);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setListening(true);
      setRecordSeconds(0);

      let elapsed = 0;
      timerRef.current = setInterval(() => {
        elapsed += 1;
        setRecordSeconds(elapsed);
        if (elapsed >= MAX_RECORD_SECONDS) {
          stopAndTranscribe();
        }
      }, 1000);
    } catch (err) {
      cleanupAudioResources();
      setListening(false);
      const name = err instanceof Error ? err.name : "";
      const msg =
        name === "NotAllowedError" || name === "PermissionDeniedError"
          ? "Microphone permission was blocked. Please allow microphone access in your browser site settings and try again."
          : name === "NotFoundError"
            ? "No microphone device was found on this system. You can type your command below."
            : "Could not access the microphone. Please check your audio device or type your command below.";
      setTurns((prev) => [
        ...prev,
        {
          id: `mic-err-${Date.now()}`,
          role: "assistant",
          text: msg,
          intentLabel: "MICROPHONE ACCESS",
        },
      ]);
    }
  }, [cleanupAudioResources, executeCommand, micSupported, stopAndTranscribe]);

  // Global Alt+M shortcut to toggle Voice Assistant
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "m") {
        e.preventDefault();
        if (listening) {
          stopAndTranscribe();
        } else {
          void startListening();
        }
      } else if (e.key === "Escape" && open) {
        setOpen(false);
        if (listening) stopAndTranscribe();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [listening, open, startListening, stopAndTranscribe]);

  useEffect(() => {
    return () => {
      cleanupAudioResources();
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        try {
          mediaRecorderRef.current.stop();
        } catch {}
      }
    };
  }, [cleanupAudioResources]);

  const formatSecs = (s: number) => `0:${String(s).padStart(2, "0")}`;

  return (
    <div
      className="fixed bottom-5 left-4 sm:left-6 z-40 flex flex-col items-start gap-3 font-sans"
      data-voice-assistant="true"
    >
      {/* Expanded Google-Assistant-style Voice & NLP Panel */}
      {open && (
        <section
          role="dialog"
          aria-label="PS Voice AI Assistant"
          className="w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75vh] rounded-3xl border border-gray-200 dark:border-[#2A3441] bg-white/95 dark:bg-[#0B101B]/95 backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Google-style 4-color aurora top accent bar */}
          <div className="h-1 w-full bg-gradient-to-r from-[#00E5FF] via-[#3B82F6] via-[#A855F7] to-[#F5BA42]" />

          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-200 dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#00E5FF] to-[#3B82F6] text-[#06070A] shadow-md">
                <Mic className="w-4 h-4" />
                {listening && (
                  <span className="absolute inset-0 rounded-full animate-ping bg-[#00E5FF]/50" />
                )}
              </span>
              <div>
                <div className="text-xs font-black uppercase tracking-wider text-[#0A0F1D] dark:text-white flex items-center gap-1.5">
                  <span>PS Voice Assistant</span>
                  <Sparkles className="w-3 h-3 text-[#00E5FF]" />
                </div>
                <div className="text-[10px] font-mono text-gray-500 dark:text-gray-400">
                  {listening
                    ? `Recording ${formatSecs(recordSeconds)} / 0:${MAX_RECORD_SECONDS}`
                    : transcribing
                      ? "Transcribing speech with AI..."
                      : processing
                        ? "Understanding intent..."
                        : speaking
                          ? "Speaking response..."
                          : "NLP + Audio Engine Ready (Alt+M)"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (speaking && typeof window !== "undefined" && "speechSynthesis" in window) {
                    window.speechSynthesis.cancel();
                    setSpeaking(false);
                  }
                  setVoiceOutputEnabled((v) => !v);
                }}
                aria-label={voiceOutputEnabled ? "Mute spoken replies" : "Enable spoken replies"}
                className="p-2 rounded-xl text-gray-500 hover:text-[#0A0F1D] dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                {voiceOutputEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  if (listening) stopAndTranscribe();
                }}
                aria-label="Close Voice Assistant"
                className="p-2 rounded-xl text-gray-500 hover:text-[#0A0F1D] dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Conversation Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[340px]" aria-live="polite">
            {turns.map((turn) => (
              <div
                key={turn.id}
                className={`flex flex-col ${turn.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    turn.role === "user"
                      ? "bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-[#06070A] font-semibold"
                      : "bg-gray-100 dark:bg-[#141B29] text-[#111318] dark:text-gray-200 border border-gray-200/80 dark:border-white/10"
                  }`}
                >
                  {turn.intentLabel && (
                    <span className="block text-[9px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] mb-1">
                      {turn.intentLabel}
                    </span>
                  )}
                  <p>{turn.text}</p>
                </div>

                {turn.results && turn.results.length > 0 && (
                  <div className="mt-2 w-full space-y-1.5">
                    {turn.results.slice(0, 3).map((res) => (
                      <Link
                        key={res.id}
                        href={res.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-[#101725] border border-gray-200 dark:border-white/10 hover:border-[#00E5FF] transition-colors"
                      >
                        <div className="relative w-11 h-8 rounded-lg overflow-hidden shrink-0 bg-[#0A0E17]">
                          <Image
                            src={res.image}
                            alt={res.title}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-[#0A0F1D] dark:text-white truncate">
                            {res.title}
                          </div>
                          <div className="text-[10px] font-mono text-gray-500 dark:text-gray-400 truncate">
                            {res.categoryBadge}
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {(transcribing || processing) && (
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#00E5FF]" />
                <span>{transcribing ? "Transcribing your voice..." : "Processing command..."}</span>
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          {/* Live Acoustic Waveform + Stop & Send button when recording */}
          {listening && (
            <div className="px-4 py-2.5 bg-[#00E5FF]/10 border-t border-[#00E5FF]/25 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {audioLevels.map((lvl, idx) => (
                  <span
                    key={idx}
                    className="w-1.5 rounded-full bg-gradient-to-t from-[#00E5FF] to-[#A855F7] transition-all duration-75"
                    style={{ height: `${Math.round(8 + lvl * 24)}px` }}
                  />
                ))}
                <span className="ml-2 text-[10px] font-mono font-bold uppercase tracking-wider text-[#003882] dark:text-[#00E5FF] tabular-nums">
                  {formatSecs(recordSeconds)} / 0:{MAX_RECORD_SECONDS}
                </span>
              </div>
              <button
                type="button"
                onClick={stopAndTranscribe}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-md cursor-pointer"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>Stop &amp; Send</span>
              </button>
            </div>
          )}

          {/* Quick Suggested Voice Prompts */}
          <div className="px-3 py-2 border-t border-gray-100 dark:border-white/5 flex gap-1.5 overflow-x-auto touch-pan-x overscroll-x-contain thin-x-scrollbar">
            {QUICK_VOICE_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void executeCommand(prompt)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-gray-100 dark:bg-[#141B29] hover:bg-[#00E5FF]/15 border border-gray-200 dark:border-white/10 text-[10px] font-mono font-semibold text-[#1E293B] dark:text-gray-300 cursor-pointer transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar + Mic Toggle */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!textInput.trim()) return;
              const q = textInput;
              setTextInput("");
              void executeCommand(q);
            }}
            className="p-3 border-t border-gray-200 dark:border-white/10 flex items-center gap-2 bg-gray-50/80 dark:bg-[#080C14]"
          >
            <button
              type="button"
              onClick={listening ? stopAndTranscribe : () => void startListening()}
              disabled={transcribing}
              aria-label={listening ? "Stop voice recording and send" : "Start voice recording"}
              className={`p-2.5 rounded-full shrink-0 transition-all cursor-pointer disabled:opacity-50 ${
                listening
                  ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30 animate-pulse"
                  : "bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-[#06070A] hover:scale-105"
              }`}
            >
              {listening ? <Square className="w-4 h-4 fill-current" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Say or type any command..."
              aria-label="Voice or text command input"
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white dark:bg-[#111622] border border-gray-200 dark:border-[#2A3441] text-xs focus:outline-none focus:border-[#00E5FF]"
            />

            <button
              type="submit"
              aria-label="Send voice command"
              disabled={!textInput.trim() || processing || transcribing}
              className="p-2.5 rounded-xl bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-[#06070A] disabled:opacity-40 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Bottom-Left Floating Controls: Voice AI Mic Signal + Cinematic Music Toggle */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (!open) {
              setOpen(true);
              if (micSupported) {
                void startListening();
              }
            } else if (listening) {
              stopAndTranscribe();
            } else {
              setOpen(false);
            }
          }}
          aria-label={open ? "Toggle Voice Assistant" : "Open Voice AI Assistant"}
          aria-expanded={open}
          data-voice-trigger="true"
          className={`group relative inline-flex items-center gap-2.5 px-4 py-3 rounded-full shadow-2xl border backdrop-blur-xl transition-all duration-300 cursor-pointer ${
            listening
              ? "bg-[#06070A] text-white border-[#00E5FF] shadow-[0_0_25px_rgba(0,229,255,0.45)]"
              : "bg-white/95 dark:bg-[#0B101B]/95 text-[#0A0F1D] dark:text-white border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF]"
          }`}
        >
          {/* Mic + Signal Symbol */}
          <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-[#00E5FF] via-[#3B82F6] to-[#A855F7] text-[#06070A] shadow-sm">
            <Mic className="w-3.5 h-3.5" aria-hidden="true" />
            {listening && (
              <span className="absolute -inset-1 rounded-full border-2 border-[#00E5FF] animate-ping opacity-75" />
            )}
          </span>

          {/* Live 3-bar Signal Symbol */}
          <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
            <span
              className={`w-0.5 rounded-full transition-all ${
                listening ? "h-3.5 bg-[#00E5FF] animate-pulse" : "h-1.5 bg-[#003882] dark:bg-[#00E5FF]"
              }`}
            />
            <span
              className={`w-0.5 rounded-full transition-all ${
                listening ? "h-2.5 bg-[#3B82F6] animate-pulse" : "h-3 bg-[#3B82F6]"
              }`}
            />
            <span
              className={`w-0.5 rounded-full transition-all ${
                listening ? "h-3.5 bg-[#A855F7] animate-pulse" : "h-2 bg-[#A855F7]"
              }`}
            />
          </span>

          <span className="text-[11px] font-mono font-extrabold uppercase tracking-wider hidden sm:inline">
            {listening ? "Listening" : "Voice AI"}
          </span>
        </button>

        {/* Cinematic Music On/Off Toggle */}
        <button
          type="button"
          onClick={() => {
            const next = cinematicMusic.toggle();
            setMusicEnabled(next);
          }}
          aria-pressed={musicEnabled}
          aria-label={musicEnabled ? "Turn off cinematic music" : "Turn on cinematic music"}
          title={musicEnabled ? "Cinematic Music: ON (Click to Turn Off)" : "Cinematic Music: OFF (Click to Play)"}
          data-music-toggle="true"
          className={`inline-flex items-center gap-2 px-3.5 py-3 rounded-full shadow-2xl border backdrop-blur-xl transition-all duration-300 cursor-pointer ${
            musicEnabled
              ? "bg-white/95 dark:bg-[#0B101B]/95 text-[#003882] dark:text-[#00E5FF] border-[#003882]/30 dark:border-[#00E5FF]/40 hover:border-[#00E5FF]"
              : "bg-white/90 dark:bg-[#0B101B]/90 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-[#2A3441] hover:text-[#0A0F1D] dark:hover:text-white"
          }`}
        >
          {musicEnabled ? (
            <Music className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider hidden sm:inline">
            {musicEnabled ? "Music ON" : "Music OFF"}
          </span>
        </button>
      </div>
    </div>
  );
}
