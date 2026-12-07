
import { useEffect, useRef, useState } from "react";
import {
  Volume2,
  VolumeX,
  Play,
  SkipForward,
  Sparkles,
} from "lucide-react";

import welcomeAudio from "../../assets/falcon-welcome.mp3";

export default function IntroSplash() {
  const audioRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animationRef = useRef(null);
  const finishTimeoutRef = useRef(null);
  const finishedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isEntering, setIsEntering] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  // مستويات أعمدة الصوت
  const [levels, setLevels] = useState(
    Array(32).fill(6)
  );

  // تأثير ظهور المقدمة
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setIsEntering(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  // تشغيل المقدمة تلقائياً
  useEffect(() => {
    window.__FALCON_INTRO_DONE__ = false;

    window.dispatchEvent(
      new Event("falcon:intro-started")
    );

    const audio = audioRef.current;

    if (audio) {
      audio.muted = isMuted;

      audio.play()
        .then(() => {
          setNeedsTap(false);
        })
        .catch(() => {
          setNeedsTap(true);
          setIsPlaying(false);
        });
    }

    return () => {
      if (audio) audio.pause();

      cancelAnimationFrame(animationRef.current);
      clearTimeout(finishTimeoutRef.current);

      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, []);

  // التحكم في كتم الصوت
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // إنشاء محلل ترددات الصوت
  const startVisualizer = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      if (!audioContextRef.current) {
        const AudioContextClass =
          window.AudioContext ||
          window.webkitAudioContext;

        if (!AudioContextClass) return;

        const audioContext = new AudioContextClass();

        const analyser = audioContext.createAnalyser();

        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.75;

        const source =
          audioContext.createMediaElementSource(audio);

        source.connect(analyser);
        analyser.connect(audioContext.destination);

        audioContextRef.current = audioContext;
        analyserRef.current = analyser;
      }

      const context = audioContextRef.current;
      const analyser = analyserRef.current;

      if (context.state === "suspended") {
        await context.resume();
      }

      const dataArray = new Uint8Array(
        analyser.frequencyBinCount
      );

      const barCount = 32;
      let lastUpdate = 0;

      cancelAnimationFrame(animationRef.current);

      const animate = (timestamp) => {
        if (timestamp - lastUpdate >= 40) {
          analyser.getByteFrequencyData(dataArray);

          const newLevels = Array.from(
            { length: barCount },
            (_, index) => {
              const dataIndex = Math.floor(
                (index / barCount) * dataArray.length
              );

              const value = dataArray[dataIndex];

              return Math.max(
                6,
                Math.min(55, (value / 255) * 55)
              );
            }
          );

          setLevels(newLevels);
          lastUpdate = timestamp;
        }

        if (!audio.paused && !audio.ended) {
          animationRef.current =
            requestAnimationFrame(animate);
        }
      };

      animationRef.current =
        requestAnimationFrame(animate);

    } catch (error) {
      console.error("Visualizer error:", error);
    }
  };

  // تشغيل الصوت يدوياً
  const handlePlay = async () => {
    if (!audioRef.current || finishedRef.current) return;

    try {
      await audioRef.current.play();
      setNeedsTap(false);
    } catch (error) {
      console.error("Audio playback failed:", error);
    }
  };

  // إنهاء المقدمة بحركة ناعمة
  const handleFinish = () => {
    if (finishedRef.current) return;

    finishedRef.current = true;

    if (audioRef.current) {
      audioRef.current.pause();
    }

    cancelAnimationFrame(animationRef.current);

    setIsPlaying(false);
    setIsExiting(true);

    // انتظار انتهاء حركة الاختفاء
    finishTimeoutRef.current = setTimeout(() => {
      setIsVisible(false);

      window.__FALCON_INTRO_DONE__ = true;

      window.dispatchEvent(
        new Event("falcon:intro-finished")
      );

    }, 550);
  };

  // عند انتهاء الصوت
  const handleAudioEnd = () => {
    handleFinish();
  };

  if (!isVisible) return null;

  return (
    <section
      className={`
        fixed inset-0 z-[999999]
        flex items-center justify-center
        overflow-hidden px-5
        bg-[#050816]
        transition-all duration-500 ease-in-out
        ${
          isEntering && !isExiting
            ? "opacity-100 scale-100"
            : isExiting
            ? "opacity-0 scale-105"
            : "opacity-0 scale-95"
        }
      `}
    >
      {/* Background Effects */}
      <div
        className="
          absolute -left-32 -top-32
          h-80 w-80 rounded-full
          bg-cyan-500/20 blur-[120px]
        "
      />

      <div
        className="
          absolute -bottom-32 -right-32
          h-80 w-80 rounded-full
          bg-pink-500/20 blur-[120px]
        "
      />

      {/* Intro Card */}
      <div
        className={`
          relative w-full max-w-xl
          overflow-hidden rounded-3xl
          border border-white/10
          bg-[#0B1120]/90
          p-7 text-center
          shadow-2xl shadow-cyan-950/30
          backdrop-blur-xl sm:p-10
          transition-all duration-500 ease-out
          ${
            isEntering && !isExiting
              ? "translate-y-0 scale-100"
              : isExiting
              ? "-translate-y-5 scale-95"
              : "translate-y-8 scale-95"
          }
        `}
      >
        {/* Logo */}
        <div
          className="
            mx-auto mb-6
            flex h-16 w-16 items-center justify-center
            rounded-2xl
            border border-cyan-400/30
            bg-cyan-400/10
            text-cyan-300
            shadow-lg shadow-cyan-500/10
          "
        >
          <Sparkles size={32} />
        </div>

        {/* Title */}
        <p className="
          mb-3 text-sm font-semibold
          tracking-[0.3em] text-cyan-400
        ">
          WELCOME TO
        </p>

        <h1 className="
          text-4xl font-black tracking-wide
          text-white sm:text-5xl
        ">
          FALCON
          <span className="
            ml-2 bg-gradient-to-r
            from-cyan-400 to-pink-500
            bg-clip-text text-transparent
          ">
            STORE
          </span>
        </h1>

        <p className="
          mx-auto mt-5 max-w-md
          text-sm leading-7 text-gray-400
          sm:text-base
        ">
          استعد تكتشف عالم من الأناقة والستايل...
          كل اللي بتحبه في مكان واحد!
        </p>

        {/* Real Audio Waveform */}
        <div className="
          my-9 flex h-16
          items-center justify-center gap-1
        ">
          {levels.map((height, index) => (
            <div
              key={index}
              className="
                w-1 rounded-full
                bg-gradient-to-t
                from-cyan-500 to-pink-400
                transition-[height] duration-75
              "
              style={{
                height: `${height}px`,
                opacity: isPlaying ? 1 : 0.4,
              }}
            />
          ))}
        </div>

        {/* Audio */}
        <audio
          ref={audioRef}
          src={welcomeAudio}
          onEnded={handleAudioEnd}
          onPlay={() => {
            setIsPlaying(true);
            startVisualizer();
          }}
          onPause={() => setIsPlaying(false)}
          preload="auto"
        />

        {/* Status */}
        <p className="
          mb-5 text-sm text-gray-400
        ">
          {needsTap
            ? "اضغط تشغيل علشان تسمع ترحيب Falcon Store"
            : isPlaying
            ? "بنجهزلك تجربة تسوق مميزة..."
            : "أهلاً بيك في Falcon Store"}
        </p>

        {/* Controls */}
        <div className="
          flex flex-wrap
          items-center justify-center gap-3
        ">
          <button
            onClick={handlePlay}
            disabled={isPlaying}
            className="
              flex items-center gap-2
              rounded-full
              bg-gradient-to-r
              from-cyan-500 to-blue-500
              px-6 py-3
              font-semibold text-white
              shadow-lg shadow-cyan-500/20
              transition duration-300
              hover:scale-105
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            <Play size={18} />
            تشغيل الصوت
          </button>

          <button
            onClick={() => setIsMuted((prev) => !prev)}
            className="
              flex h-12 w-12
              items-center justify-center
              rounded-full
              border border-white/10
              bg-white/5 text-gray-300
              transition hover:border-cyan-400
              hover:text-cyan-400
            "
            aria-label={
              isMuted ? "إلغاء كتم الصوت" : "كتم الصوت"
            }
          >
            {isMuted
              ? <VolumeX size={20} />
              : <Volume2 size={20} />
            }
          </button>
        </div>

        {/* Skip */}
        <button
          onClick={handleFinish}
          className="
            mx-auto mt-7
            flex items-center gap-2
            text-sm text-gray-500
            transition hover:text-white
          "
        >
          تخطي المقدمة
          <SkipForward size={15} />
        </button>

      </div>
    </section>
  );
}
