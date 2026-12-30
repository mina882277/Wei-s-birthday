import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * =========================================================
 * OUR STORY QUEST — 中央設定區（方便後續自行修改）
 * =========================================================
 */
export const GAME_CONFIG = {
  storageKey: "our_story_quest_awei_save_v1",
  playerName: "阿崴",
  title: "OUR STORY QUEST",
  subtitle: "A JOURNEY WRITTEN BY TWO PEOPLE",
  introQuote: "「這一段旅程，有著屬於我們的故事。」",

  assets: {
    // 預設使用你上傳的立繪拼貼；若改為單張去背立繪，可將 crop 設為 { scale: 1, posX: "50%", posY: "20%" }
    character: {
      idle: {
        src: "/assets/awei-character-sheet.png",
        crop: { scale: 1.48, posX: "23%", posY: "24%" },
      },
      win: {
        src: "/assets/awei-character-sheet.png",
        crop: { scale: 1.55, posX: "86%", posY: "18%" },
      },
      confused: {
        src: "/assets/awei-character-sheet.png",
        crop: { scale: 1.62, posX: "91%", posY: "42%" },
      },
      cast: {
        src: "/assets/awei-character-sheet.png",
        crop: { scale: 1.48, posX: "23%", posY: "24%" },
      },
      awaken: {
        src: "/assets/awei-character-sheet.png",
        crop: { scale: 1.38, posX: "78%", posY: "84%" },
      },
    },
    finalVideoUrl: "/assets/proposal-video.mp4",
  },

  levels: [
    { lv: 1, minXp: 0, title: "初階冒險者" },
    { lv: 2, minXp: 200, title: "火焰掌控者" },
    { lv: 3, minXp: 400, title: "炎之冒險者" },
    { lv: 4, minXp: 600, title: "覺醒魔導士" },
    { lv: 5, minXp: 800, title: "覺醒魔導士" },
    { lv: 6, minXp: 1000, title: "永恆之炎", isMax: true },
  ],

  chapters: [
    {
      id: 1,
      code: "CHAPTER 01",
      title: "THE BEGINNING",
      subtitle: "命運的相遇",
      cardTitle: "記憶碎片 01｜琴音與嘉義",
      cardNote: "管樂班的緣分與嘉義寒巡，讓兩條平行線開始靠近。",
      cardImage: "/assets/memory-ch1.jpg",
      bgGradient: "from-slate-950 via-blue-950 to-indigo-950",
    },
    {
      id: 2,
      code: "CHAPTER 02",
      title: "OUR MEMORIES",
      subtitle: "回憶的足跡",
      cardTitle: "記憶碎片 02｜旅途與日常",
      cardNote: "從第一份禮物、稱呼改變，到一起走過的城市與購物日。",
      cardImage: "/assets/memory-ch2.jpg",
      bgGradient: "from-slate-950 via-sky-950 to-slate-900",
    },
    {
      id: 3,
      code: "CHAPTER 03",
      title: "OUR FUTURE",
      subtitle: "未來的約定",
      cardTitle: "記憶碎片 03｜餐桌與四季",
      cardNote: "未來的廚神與每一個值得紀念的日子，都想和你一起。",
      cardImage: "/assets/memory-ch3.jpg",
      bgGradient: "from-slate-950 via-amber-950/60 to-blue-950",
    },
  ],

  questions: [
    {
      id: 1,
      chapter: 1,
      prompt: "第一次看到阿董，阿董用什麼樂器考管樂班？",
      options: { A: "豎笛", B: "直笛", C: "鋼琴", D: "二胡" },
      correct: "C",
      feedback: "「故事的起點，從考管樂班的緣分開始。」",
    },
    {
      id: 2,
      chapter: 1,
      prompt: "在嘉義見面的時候，阿董為什麼在嘉義？",
      options: { A: "樂團寒巡", B: "跟朋友旅遊", C: "跟家人旅遊", D: "樂團暑巡" },
      correct: "A",
      feedback: "「那趟嘉義之旅，似乎開始將我們的緣分開始慢慢靠近。」",
    },
    {
      id: 3,
      chapter: 1,
      prompt: "第一次慶祝週年紀念日的地方？",
      options: {
        A: "艾朋牛排",
        B: "史密斯華倫斯基牛排館",
        C: "洋城",
        D: "明水然",
      },
      correct: "B",
      feedback: "「第一次週年紀念，還記得嗎那時的心情？」",
    },
    {
      id: 4,
      chapter: 2,
      prompt: "阿董第一年送的生日禮物？",
      options: { A: "包包", B: "圍巾", C: "帽子", D: "耳機殼" },
      correct: "A",
      feedback: "「原來第一年的禮物，你還記得。」",
    },
    {
      id: 5,
      chapter: 2,
      prompt: "阿董第一次叫你寶貝是什麼時候？",
      options: {
        A: "2020.10.24",
        B: "2021.01.05",
        C: "2021.01.24",
        D: "2021.02.24",
      },
      correct: "B",
      feedback: "「這一天，我們的稱呼變得不一樣了。」",
    },
    {
      id: 6,
      chapter: 2,
      prompt: "阿董沒去過的國家？",
      options: { A: "德國", B: "西班牙", C: "葡萄牙", D: "荷蘭" },
      correct: "C",
      feedback: "「還有好多地方，等著我們一起探索。」",
    },
    {
      id: 7,
      chapter: 2,
      prompt: "哪個不是我們一起去過的景點？",
      options: { A: "羅浮宮", B: "凱旋門", C: "聖家堂", D: "聖心堂" },
      correct: "C",
      feedback: "「有些景點還要再一起去一次！」",
    },
    {
      id: 8,
      chapter: 2,
      prompt: "阿董說未來哪一天都是購物日？",
      options: { A: "0608", B: "0824", C: "1111", D: "0618" },
      correct: "D",
      feedback: "「購物日不能忘記！」",
    },
    {
      id: 9,
      chapter: 3,
      prompt: "未來誰比較可能負責常常煮好吃的東西給對方吃？",
      options: {
        A: "帥氣的阿崴",
        B: "美麗的阿董",
        C: "都不煮買外食",
        D: "請廚師",
      },
      correct: "A",
      feedback: "「未來的廚神，已經約定好了！」",
    },
    {
      id: 10,
      chapter: 3,
      multiSelect: true,
      prompt: "未來最重要的日子是哪些？（複選：需全選）",
      options: {
        A: "阿董的生日",
        B: "阿崴的生日",
        C: "交往紀念日",
        D: "結婚紀念日",
      },
      correct: ["A", "B", "C", "D"],
      feedback: "「這些日子，以後都要一起慶祝。」",
    },
  ],

  sunMoonPuzzle: {
    riddleLines: [
      "晨起有我，夜深有我，",
      "左右相伴，天地皆亮。",
      "猜一字。",
    ],
    hints: [
      "提示一：兩天住的飯店共同名稱",
      "提示二：一個象徵白晝，一個代表夜晚",
    ],
    acceptedAnswers: ["明"],
    revealLines: [
      "原來，日和月放在一起，就是一個「明」字。",
      "",
      "太陽有熱情的光芒，",
      "月亮有優雅的溫柔。",
      "",
      "它們有不同的模樣，",
      "卻一起照亮每一天。",
      "",
      "就像我們一樣。",
      "",
      "我們不需要時時刻刻都一樣，",
      "也不需要成為相同的人。",
      "因為有彼此，",
      "讓平凡的日子變得明亮。",
      "",
      "希望未來的每一天，",
      "無論日出或月落，",
      "我們都能繼續陪伴在彼此身邊。",
      "",
      "日月相伴，歲歲年年。",
    ],
    continueButtonText: "CONTINUE THE JOURNEY",
  },

  acrostic: {
    lines: [
      "你走進了我的世界，",
      "我願意把每件小事都跟你分享，",
      "不經意的日常填滿我們的生活，",
      "希望能跟你去闖人生的每一個挑戰。",
      "謝謝你陪我走過了兩年的遠距離，",
      "也把回憶連結成閃閃發光的世界。",
      "其實對我來說婚姻不只是一個契約，",
      "也想問問你知道嗎？我們還要在一起好久好久哦！",
    ],
    acceptedAnswers: ["我願意"],
  },

  ending: {
    part1: [
      "原來，這場冒險不只是為了尋找寶藏。",
      "而是想和你一起，走過更多未來的故事。",
    ],
    part1Sub: "OUR STORY IS NOT OVER.",
    part2: ["從今天開始，", "希望每一段新的旅程，都有你在身邊。"],
    part3: "我們的故事，還有很長很長的下一章。",
    finalBadge: "THE BEGINNING OF FOREVER.",
  },
};

const normalizeAnswer = (val) =>
  (val || "").replace(/[\s\p{P}\p{S}]+/gu, "").trim();

const getLevelInfo = (xp) => {
  if (xp >= 1000) return GAME_CONFIG.levels[5];
  if (xp >= 800) return GAME_CONFIG.levels[4];
  if (xp >= 600) return GAME_CONFIG.levels[3];
  if (xp >= 400) return GAME_CONFIG.levels[2];
  if (xp >= 200) return GAME_CONFIG.levels[1];
  return GAME_CONFIG.levels[0];
};

const DEFAULT_SAVE = {
  stage: "home", // home | stage1 | stage2 | stage3 | stage4 | stage5 | ending
  questionIndex: 0,
  xp: 0,
  answeredIds: [],
  unlockedCards: [],
  puzzleSolved: false,
  acrosticSolved: false,
  finalVideoDone: false,
};

function useSoundEffects() {
  const ctxRef = useRef(null);
  const bgmTimerRef = useRef(null);
  const [bgmOn, setBgmOn] = useState(false);

  const ensureCtx = () => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current && ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  };

  const playTone = (freq, duration, type = "triangle", gainPeak = 0.08, delay = 0) => {
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  };

  const sfx = {
    click: () => playTone(620, 0.08, "sine", 0.06),
    correct: () => {
      playTone(523.25, 0.14, "triangle", 0.09, 0);
      playTone(659.25, 0.14, "triangle", 0.09, 0.09);
      playTone(783.99, 0.28, "triangle", 0.1, 0.18);
    },
    wrong: () => {
      playTone(260, 0.16, "sawtooth", 0.05, 0);
      playTone(210, 0.22, "sawtooth", 0.05, 0.12);
    },
    levelUp: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        playTone(f, 0.24, "triangle", 0.1, i * 0.08)
      );
    },
  };

  useEffect(() => {
    if (!bgmOn) {
      if (bgmTimerRef.current) clearInterval(bgmTimerRef.current);
      return;
    }
    const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 392.0, 329.63, 293.66];
    let step = 0;
    const tick = () => {
      playTone(notes[step % notes.length], 0.65, "sine", 0.025);
      step += 1;
    };
    tick();
    bgmTimerRef.current = setInterval(tick, 900);
    return () => clearInterval(bgmTimerRef.current);
  }, [bgmOn]);

  return { sfx, bgmOn, toggleBgm: () => setBgmOn((v) => !v) };
}

function CharacterSprite({ state = "idle", size = "md", className = "" }) {
  const cfg = GAME_CONFIG.assets.character[state] || GAME_CONFIG.assets.character.idle;
  const dims =
    size === "lg"
      ? "h-44 w-44 sm:h-52 sm:w-52"
      : size === "sm"
      ? "h-24 w-24 sm:h-28 sm:w-28"
      : "h-36 w-36 sm:h-44 sm:w-44";

  const animClass =
    state === "win"
      ? "animate-bounce"
      : state === "confused"
      ? "animate-pulse"
      : state === "awaken"
      ? "scale-105 ring-2 ring-amber-300/80 shadow-[0_0_35px_rgba(251,191,36,0.55)]"
      : state === "cast"
      ? "shadow-[0_0_32px_rgba(251,146,60,0.6)]"
      : "";

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-amber-400/40 bg-slate-900/90 shadow-[0_0_24px_rgba(59,130,246,0.25)] ${dims} ${animClass} ${className}`}
    >
      <img
        src={cfg.src}
        alt="阿崴火焰魔導士立繪"
        style={{
          transform: `scale(${cfg.crop.scale})`,
          transformOrigin: `${cfg.crop.posX} ${cfg.crop.posY}`,
        }}
        className="h-full w-full object-cover transition-all duration-500"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-amber-300/10" />
    </div>
  );
}

function FireworksCanvas({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId;
    const particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const palette = ["#fbbf24", "#f97316", "#fef08a", "#fde68a", "#60a5fa", "#fffbeb"];

    const spawnBurst = () => {
      const cx = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
      const cy = Math.random() * canvas.height * 0.45 + canvas.height * 0.1;
      const count = 34;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = 1.6 + Math.random() * 4.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.014,
          color: palette[Math.floor(Math.random() * palette.length)],
          size: 1.8 + Math.random() * 2.5,
        });
      }
    };

    spawnBurst();
    const burstInterval = setInterval(spawnBurst, 780);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      rafId = requestAnimationFrame(render);
    };
    render();

    return () => {
      clearInterval(burstInterval);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
}

export default function App() {
  const [save, setSave] = useState(() => {
    try {
      const raw = localStorage.getItem(GAME_CONFIG.storageKey);
      return raw ? { ...DEFAULT_SAVE, ...JSON.parse(raw) } : DEFAULT_SAVE;
    } catch {
      return DEFAULT_SAVE;
    }
  });

  const { sfx, bgmOn, toggleBgm } = useSoundEffects();

  // Stage 1 狀態
  const [selectedSingle, setSelectedSingle] = useState(null);
  const [selectedMulti, setSelectedMulti] = useState([]);
  const [answerFeedback, setAnswerFeedback] = useState(null); // { type: 'ok' | 'err', text: string }
  const [charState, setCharState] = useState("idle");
  const [levelUpBanner, setLevelUpBanner] = useState(null);
  const [chapterClearModal, setChapterClearModal] = useState(null);

  // Stage 2 寶箱狀態
  const [chestOpened, setChestOpened] = useState(false);

  // Stage 4 日月解謎狀態
  const [revealedHints, setRevealedHints] = useState([]);
  const [puzzleInput, setPuzzleInput] = useState("");
  const [puzzleError, setPuzzleError] = useState("");
  const [puzzleAnimPhase, setPuzzleAnimPhase] = useState("idle"); // idle | merging | revealed

  // Stage 5 藏頭詩狀態
  const [visiblePoemCount, setVisiblePoemCount] = useState(0);
  const [poemInput, setPoemInput] = useState("");
  const [poemError, setPoemError] = useState("");
  const [questTransitionPhase, setQuestTransitionPhase] = useState("idle"); // idle | cinematic | done

  // Ending 階段動畫
  const [endingStep, setEndingStep] = useState(1);

  // 隱藏重置（連續點左上角徽章 5 次）
  const [secretTaps, setSecretTaps] = useState(0);
  const [showResetModal, setShowResetModal] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(GAME_CONFIG.storageKey, JSON.stringify(save));
    } catch {
      // ignore storage quota errors
    }
  }, [save]);

  const levelInfo = useMemo(() => getLevelInfo(save.xp), [save.xp]);
  const currentQuestion = GAME_CONFIG.questions[save.questionIndex] || GAME_CONFIG.questions[0];
  const currentChapter =
    GAME_CONFIG.chapters.find((c) => c.id === currentQuestion.chapter) || GAME_CONFIG.chapters[0];

  const xpInLevel = save.xp >= 1000 ? 1000 : save.xp % 200;
  const xpPercent = save.xp >= 1000 ? 100 : (xpInLevel / 200) * 100;

  // Stage 5 藏頭詩逐行淡入
  useEffect(() => {
    if (save.stage !== "stage5" || questTransitionPhase !== "idle") return;
    setVisiblePoemCount(0);
    let idx = 0;
    const timer = setInterval(() => {
      idx += 1;
      setVisiblePoemCount(idx);
      if (idx >= GAME_CONFIG.acrostic.lines.length) clearInterval(timer);
    }, 550);
    return () => clearInterval(timer);
  }, [save.stage, questTransitionPhase]);

  // Ending 電影感分段顯示（停留不自動重啟）
  useEffect(() => {
    if (save.stage !== "ending") return;
    setEndingStep(1);
    const t1 = setTimeout(() => setEndingStep(2), 2200);
    const t2 = setTimeout(() => setEndingStep(3), 4600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [save.stage]);

  const handleEmblemTap = () => {
    const next = secretTaps + 1;
    if (next >= 5) {
      setSecretTaps(0);
      setShowResetModal(true);
    } else {
      setSecretTaps(next);
    }
  };

  const confirmResetGame = () => {
    localStorage.removeItem(GAME_CONFIG.storageKey);
    setSave(DEFAULT_SAVE);
    setSelectedSingle(null);
    setSelectedMulti([]);
    setAnswerFeedback(null);
    setChestOpened(false);
    setRevealedHints([]);
    setPuzzleInput("");
    setPuzzleError("");
    setPuzzleAnimPhase("idle");
    setPoemInput("");
    setPoemError("");
    setQuestTransitionPhase("idle");
    setCharState("idle");
    setShowResetModal(false);
  };

  const toggleMultiOption = (key) => {
    sfx.click();
    setSelectedMulti((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleSubmitAnswer = (optionKey) => {
    const q = currentQuestion;
    let isCorrect = false;

    if (q.multiSelect) {
      const target = [...q.correct].sort().join(",");
      const picked = [...selectedMulti].sort().join(",");
      isCorrect = target === picked;
    } else {
      setSelectedSingle(optionKey);
      isCorrect = optionKey === q.correct;
    }

    if (!isCorrect) {
      sfx.wrong();
      setCharState("confused");
      setAnswerFeedback({
        type: "err",
        text: "TRY AGAIN！再仔細想想這段回憶，不扣經驗值喔。",
      });
      return;
    }

    sfx.correct();
    setCharState("win");

    const alreadyEarned = save.answeredIds.includes(q.id);
    const nextXp = alreadyEarned ? save.xp : Math.min(1000, save.xp + 100);
    const prevLv = getLevelInfo(save.xp).lv;
    const nextLvInfo = getLevelInfo(nextXp);

    if (!alreadyEarned && nextLvInfo.lv > prevLv) {
      sfx.levelUp();
      setCharState("awaken");
      setLevelUpBanner(`LEVEL UP！LV.${nextLvInfo.lv} — ${nextLvInfo.title}`);
      setTimeout(() => setLevelUpBanner(null), 2400);
    }

    const nextAnswered = alreadyEarned ? save.answeredIds : [...save.answeredIds, q.id];
    setSave((prev) => ({
      ...prev,
      xp: nextXp,
      answeredIds: nextAnswered,
    }));

    setAnswerFeedback({
      type: "ok",
      text: `CORRECT！${alreadyEarned ? "（此題已領過 XP）" : "EXP +100 "} ${q.feedback}`,
    });
  };

  const handleNextQuestion = () => {
    sfx.click();
    const q = currentQuestion;
    const isChapterEnd = q.id === 3 || q.id === 8 || q.id === 10;

    setAnswerFeedback(null);
    setSelectedSingle(null);
    setSelectedMulti([]);
    setCharState("idle");

    if (isChapterEnd) {
      const unlocked = save.unlockedCards.includes(q.chapter)
        ? save.unlockedCards
        : [...save.unlockedCards, q.chapter];
      setSave((prev) => ({ ...prev, unlockedCards: unlocked }));
      setChapterClearModal(q.chapter);
      return;
    }

    setSave((prev) => ({
      ...prev,
      questionIndex: Math.min(GAME_CONFIG.questions.length - 1, prev.questionIndex + 1),
    }));
  };

  const handleCloseChapterModal = () => {
    sfx.click();
    const finishedChapter = chapterClearModal;
    setChapterClearModal(null);

    if (finishedChapter === 3) {
      setSave((prev) => ({ ...prev, stage: "stage2" }));
      return;
    }
    setSave((prev) => ({
      ...prev,
      questionIndex: Math.min(GAME_CONFIG.questions.length - 1, prev.questionIndex + 1),
    }));
  };

  const handlePuzzleSubmit = (e) => {
    e.preventDefault();
    const cleaned = normalizeAnswer(puzzleInput);
    const valid = GAME_CONFIG.sunMoonPuzzle.acceptedAnswers.some(
      (ans) => normalizeAnswer(ans) === cleaned
    );
    if (!valid) {
      sfx.wrong();
      setPuzzleError("還不是這個字喔，可以試著打開提示再想想。");
      return;
    }
    sfx.levelUp();
    setPuzzleError("");
    setPuzzleAnimPhase("merging");
    setTimeout(() => {
      setPuzzleAnimPhase("revealed");
      setSave((prev) => ({ ...prev, puzzleSolved: true }));
    }, 1500);
  };

  const handlePoemSubmit = (e) => {
    e.preventDefault();
    const cleaned = normalizeAnswer(poemInput);
    const valid = GAME_CONFIG.acrostic.acceptedAnswers.some(
      (ans) => normalizeAnswer(ans) === cleaned
    );
    if (!valid) {
      sfx.wrong();
      setPoemError("再仔細看看這首詩，也許答案就藏在你還沒注意到的地方。");
      return;
    }
    sfx.levelUp();
    setPoemError("");
    setQuestTransitionPhase("cinematic");
    setCharState("awaken");
    setTimeout(() => {
      setQuestTransitionPhase("done");
      setSave((prev) => ({ ...prev, acrosticSolved: true, stage: "ending" }));
    }, 3800);
  };

  const canProceedQuestion =
    answerFeedback?.type === "ok" && save.answeredIds.includes(currentQuestion.id);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-slate-950 text-slate-100 selection:bg-amber-400/30">
      {/* 星空與火焰背景光暈 */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.16),_rgba(2,6,23,0.96)_65%)]" />
      <div className="pointer-events-none fixed -bottom-24 left-1/2 z-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-orange-500/15 blur-3xl" />

      <FireworksCanvas active={save.stage === "ending"} />

      {/* 頂部狀態列（手機優先、不擠壓） */}
      <header className="sticky top-0 z-30 border-b border-amber-400/25 bg-slate-950/85 px-3 py-2.5 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <button
            type="button"
            onClick={handleEmblemTap}
            className="flex items-center gap-2 rounded-lg border border-amber-400/35 bg-blue-950/70 px-2.5 py-1.5 font-semibold text-amber-200 active:scale-95"
            title="RPG Emblem"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_8px_#fb923c]" />
            <span>PLAYER：{GAME_CONFIG.playerName}</span>
          </button>

          {save.stage !== "home" && (
            <div className="flex flex-1 flex-wrap items-center justify-end gap-2 sm:gap-4">
              <span className="rounded bg-slate-900/90 px-2 py-1 text-amber-300">
                LV.{levelInfo.lv} {levelInfo.title}
              </span>
              <div className="w-28 sm:w-36">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>EXP {save.xp}</span>
                  <span>
                    {save.stage === "stage1"
                      ? `${save.questionIndex + 1}/10`
                      : save.stage.toUpperCase()}
                  </span>
                </div>
                <div className="mt-0.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-200 transition-all duration-500"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={toggleBgm}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-amber-200 hover:border-amber-400/60"
          >
            {bgmOn ? "BGM：ON" : "BGM：OFF"}
          </button>
        </div>
      </header>

      {/* LEVEL UP 橫幅 */}
      {levelUpBanner && (
        <div className="fixed inset-x-0 top-20 z-50 mx-auto w-fit rounded-full border-2 border-amber-300 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 px-6 py-2 text-sm font-bold text-slate-950 shadow-[0_0_30px_rgba(251,191,36,0.85)] animate-bounce">
          {levelUpBanner}
        </div>
      )}

      {/* 主舞台 */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-64px)] max-w-3xl flex-col justify-center px-4 py-6 sm:px-6">
        {/* 首頁 */}
        {save.stage === "home" && (
          <section className="flex flex-col items-center rounded-3xl border border-amber-400/35 bg-gradient-to-b from-blue-950/75 via-slate-950/85 to-slate-950/95 px-6 py-10 text-center shadow-[0_0_50px_rgba(15,23,42,0.9)]">
            <div className="mb-3 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1 text-xs tracking-[0.22em] text-amber-300">
              CASTLE NIGHT · FLAME MAGIC RPG
            </div>
            <h1 className="bg-gradient-to-r from-amber-200 via-yellow-300 to-orange-400 bg-clip-text text-3xl font-extrabold tracking-wider text-transparent sm:text-5xl">
              {GAME_CONFIG.title}
            </h1>
            <p className="mt-2 text-xs tracking-[0.25em] text-sky-200/85 sm:text-sm">
              {GAME_CONFIG.subtitle}
            </p>

            <CharacterSprite state="idle" size="lg" className="my-7" />

            <p className="max-w-md text-base leading-relaxed text-amber-100/95 sm:text-lg">
              {GAME_CONFIG.introQuote}
            </p>

            <button
              type="button"
              onClick={() => {
                sfx.levelUp();
                setSave((prev) => ({ ...prev, stage: "stage1" }));
              }}
              className="mt-8 w-full max-w-xs rounded-2xl border border-amber-200/70 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 px-6 py-4 text-base font-bold tracking-widest text-slate-950 shadow-[0_0_28px_rgba(249,115,22,0.6)] transition hover:brightness-110 active:scale-95"
            >
              START ADVENTURE
            </button>
          </section>
        )}

        {/* STAGE 01 — 十題回憶問答 */}
        {save.stage === "stage1" && (
          <section
            className={`rounded-3xl border border-amber-400/30 bg-gradient-to-b ${currentChapter.bgGradient} p-5 shadow-2xl sm:p-7`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <p className="text-xs tracking-widest text-amber-300">
                  {currentChapter.code}｜{currentChapter.title}
                </p>
                <h2 className="text-lg font-bold text-white sm:text-xl">
                  {currentChapter.subtitle}
                </h2>
              </div>
              <span className="rounded-full border border-amber-400/40 bg-slate-950/60 px-3 py-1 text-xs text-amber-200">
                第 {save.questionIndex + 1} / 10 題
              </span>
            </div>

            <div className="mb-5 flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/65 p-4 sm:flex-row">
              <CharacterSprite state={charState} size="md" />
              <div className="flex-1 text-center sm:text-left">
                <p className="text-xs uppercase tracking-widest text-orange-300">
                  {currentQuestion.multiSelect ? "複選挑戰（需全選）" : "單選挑戰"}
                </p>
                <p className="mt-1.5 text-base font-semibold leading-relaxed text-amber-50 sm:text-lg">
                  {currentQuestion.prompt}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {Object.entries(currentQuestion.options).map(([key, label]) => {
                const isSelected = currentQuestion.multiSelect
                  ? selectedMulti.includes(key)
                  : selectedSingle === key;

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      if (currentQuestion.multiSelect) {
                        toggleMultiOption(key);
                      } else {
                        handleSubmitAnswer(key);
                      }
                    }}
                    className={`flex items-center gap-3 rounded-2xl border px-4 py-4 text-left text-sm font-medium transition active:scale-[0.98] sm:text-base ${
                      isSelected
                        ? "border-amber-300 bg-amber-400/20 text-amber-100 shadow-[0_0_18px_rgba(251,191,36,0.3)]"
                        : "border-white/15 bg-slate-950/75 text-slate-100 hover:border-orange-400/60 hover:bg-slate-900"
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 font-bold text-slate-950">
                      {key}
                    </span>
                    <span className="leading-snug">{label}</span>
                  </button>
                );
              })}
            </div>

            {currentQuestion.multiSelect && (
              <button
                type="button"
                onClick={() => handleSubmitAnswer(null)}
                className="mt-4 w-full rounded-2xl border border-amber-300/70 bg-gradient-to-r from-orange-500 to-amber-400 py-3.5 font-bold text-slate-950 shadow-lg active:scale-95"
              >
                確認複選答案
              </button>
            )}

            {answerFeedback && (
              <div
                className={`mt-5 rounded-2xl border p-4 text-sm leading-relaxed sm:text-base ${
                  answerFeedback.type === "ok"
                    ? "border-amber-300/60 bg-amber-500/15 text-amber-100"
                    : "border-rose-400/60 bg-rose-950/60 text-rose-200"
                }`}
              >
                <p className="font-semibold">{answerFeedback.text}</p>
                {canProceedQuestion && (
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="mt-3 w-full rounded-xl bg-amber-300 py-3 font-bold text-slate-950 hover:bg-amber-200"
                  >
                    {save.questionIndex === 9 ? "完成十題，前往生日解鎖" : "下一題"}
                  </button>
                )}
              </div>
            )}

            {/* 已解鎖回憶卡片列 */}
            {save.unlockedCards.length > 0 && (
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="mb-2 text-xs tracking-wider text-amber-300/90">
                  已收藏回憶卡片（{save.unlockedCards.length}/3）
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {GAME_CONFIG.chapters
                    .filter((c) => save.unlockedCards.includes(c.id))
                    .map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl border border-amber-400/30 bg-slate-950/70 p-3 text-xs"
                      >
                        <p className="font-bold text-amber-200">{c.cardTitle}</p>
                        <p className="mt-1 text-slate-300">{c.cardNote}</p>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* STAGE 02 — BIRTHDAY UNLOCKED（手動點擊停留） */}
        {save.stage === "stage2" && (
          <section className="flex flex-col items-center rounded-3xl border border-amber-300/45 bg-slate-950/90 p-7 text-center shadow-[0_0_50px_rgba(251,191,36,0.2)]">
            <p className="text-xs tracking-[0.25em] text-amber-300">
              ALL MEMORY FRAGMENTS COLLECTED！LV.MAX — ETERNAL FLAME！
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-amber-200 sm:text-4xl">
              CONGRATULATIONS!
            </h2>
            <p className="mt-1 text-xl font-bold text-orange-300">HAPPY BIRTHDAY!</p>

            <CharacterSprite state="win" size="md" className="my-5" />

            <button
              type="button"
              onClick={() => {
                sfx.levelUp();
                setChestOpened(true);
              }}
              className={`rounded-3xl border-2 px-8 py-6 text-lg font-bold transition active:scale-95 ${
                chestOpened
                  ? "border-amber-200 bg-gradient-to-r from-amber-400/30 via-yellow-300/30 to-orange-400/30 text-amber-100 shadow-[0_0_40px_rgba(251,191,36,0.65)]"
                  : "border-amber-400/60 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
              }`}
            >
              {chestOpened ? "✨ 寶箱已開啟・BIRTHDAY GIFT UNLOCKED ✨" : "🎁 點擊開啟金色寶箱"}
            </button>

            <p className="mt-4 text-base text-slate-100">恭喜你完成所有回憶挑戰！</p>
            <p className="mt-1 text-sm text-amber-200/90">
              你已經成功解鎖一份專屬生日禮物。請領取你的生日禮物！
            </p>

            <button
              type="button"
              onClick={() => {
                sfx.click();
                setSave((prev) => ({ ...prev, stage: "stage3" }));
              }}
              className="mt-7 w-full max-w-xs rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 py-4 font-bold text-slate-950 shadow-lg"
            >
              進入下一階段
            </button>
          </section>
        )}

        {/* STAGE 03 — THE NEXT QUEST */}
        {save.stage === "stage3" && (
          <section className="flex flex-col items-center rounded-3xl border border-orange-400/40 bg-slate-950/90 p-8 text-center">
            <p className="text-sm tracking-[0.3em] text-orange-400">STAGE 03 — THE NEXT QUEST</p>
            <h2 className="mt-3 text-4xl font-extrabold text-amber-200">WAIT…!</h2>
            <div className="mt-6 space-y-2.5 text-base leading-relaxed text-slate-100 sm:text-lg">
              <p>但你以為冒險就這麼容易結束了嗎？</p>
              <p>別高興得太早！</p>
              <p>下一階段的挑戰還等著你。</p>
              <p className="font-semibold text-amber-300">真正的冒險，現在才要開始。</p>
            </div>
            <p className="mt-6 text-sm tracking-[0.25em] text-sky-300">ARE YOU READY?</p>
            <button
              type="button"
              onClick={() => {
                sfx.levelUp();
                setSave((prev) => ({ ...prev, stage: "stage4" }));
              }}
              className="mt-7 w-full max-w-xs rounded-2xl border border-amber-300/70 bg-gradient-to-r from-orange-500 to-amber-400 py-4 font-bold text-slate-950"
            >
              ACCEPT THE NEXT QUEST
            </button>
          </section>
        )}

        {/* STAGE 04 — 日月解謎（已更新題目、兩則提示與「明」融合動畫） */}
        {save.stage === "stage4" && (
          <section className="rounded-3xl border border-amber-400/35 bg-slate-950/90 p-6 sm:p-8">
            <p className="text-xs tracking-[0.25em] text-amber-300">
              STAGE 04 — THE SECRET OF TWO
            </p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-blue-950/40 p-5 text-center">
              {GAME_CONFIG.sunMoonPuzzle.riddleLines.map((line, i) => (
                <p
                  key={i}
                  className="text-lg font-semibold leading-relaxed text-amber-100 sm:text-xl"
                >
                  {line}
                </p>
              ))}
            </div>

            {/* 兩個獨立提示 */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {GAME_CONFIG.sunMoonPuzzle.hints.map((hintText, idx) => {
                const isOpen = revealedHints.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      sfx.click();
                      if (!isOpen) setRevealedHints((prev) => [...prev, idx]);
                    }}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                      isOpen
                        ? "border-amber-300/60 bg-amber-500/15 text-amber-100"
                        : "border-slate-700 bg-slate-900 text-amber-300 hover:border-amber-400/60"
                    }`}
                  >
                    {isOpen ? hintText : `查看提示 ${idx + 1}`}
                  </button>
                );
              })}
            </div>

            {puzzleAnimPhase === "idle" && !save.puzzleSolved && (
              <form onSubmit={handlePuzzleSubmit} className="mt-5 space-y-3">
                <input
                  type="text"
                  value={puzzleInput}
                  onChange={(e) => setPuzzleInput(e.target.value)}
                  placeholder="輸入你解出的字…"
                  className="w-full rounded-2xl border border-amber-400/40 bg-slate-900 px-4 py-3.5 text-center text-lg text-amber-100 outline-none focus:border-amber-300"
                />
                {puzzleError && <p className="text-sm text-rose-300">{puzzleError}</p>}
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 py-3.5 font-bold text-slate-950"
                >
                  解開謎題
                </button>
              </form>
            )}

            {/* 日＋月靠近融合為「明」 */}
            {puzzleAnimPhase === "merging" && (
              <div className="my-8 flex flex-col items-center justify-center">
                <div className="flex items-center gap-2 text-6xl font-extrabold text-amber-200">
                  <span className="translate-x-4 transition-transform duration-1000">日</span>
                  <span className="-translate-x-4 transition-transform duration-1000">月</span>
                </div>
                <p className="mt-3 text-sm tracking-widest text-amber-300">
                  光芒正在融合……
                </p>
              </div>
            )}

            {(puzzleAnimPhase === "revealed" || save.puzzleSolved) && (
              <div className="mt-6 rounded-2xl border border-amber-300/50 bg-gradient-to-b from-amber-500/15 to-slate-950 p-6 text-center shadow-[0_0_35px_rgba(251,191,36,0.28)]">
                <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full border border-amber-200/80 bg-amber-300/20 text-5xl font-extrabold text-amber-100 shadow-[0_0_35px_#fef08a]">
                  明
                </div>
                <p className="text-sm font-bold tracking-[0.25em] text-amber-300">
                  SUCCESSFUL DISCOVERY!
                </p>

                <div className="mt-5 space-y-1.5 text-sm leading-relaxed text-amber-50 sm:text-base">
                  {GAME_CONFIG.sunMoonPuzzle.revealLines.map((line, i) =>
                    line === "" ? (
                      <div key={i} className="h-3" />
                    ) : (
                      <p key={i}>{line}</p>
                    )
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    sfx.levelUp();
                    setSave((prev) => ({ ...prev, stage: "stage5" }));
                  }}
                  className="mt-7 w-full rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 py-4 font-bold text-slate-950"
                >
                  {GAME_CONFIG.sunMoonPuzzle.continueButtonText}
                </button>
              </div>
            )}
          </section>
        )}

        {/* STAGE 05 — 藏頭詩（每一句向左對齊） */}
        {save.stage === "stage5" && (
          <section className="rounded-3xl border border-amber-400/35 bg-slate-950/92 p-6 sm:p-8">
            <p className="text-xs tracking-[0.25em] text-amber-300">STAGE 05 — THE FINAL QUEST</p>
            <h2 className="mt-1 text-2xl font-bold text-amber-100">A SECRET MESSAGE FOR YOU</h2>

            <div className="mt-4 space-y-1 text-sm leading-relaxed text-slate-200">
              <p>冒險者，你已經通過了所有考驗。</p>
              <p>從我們相遇的那一天開始，到一起經歷的每一段旅程。</p>
              <p>現在，還有最後一個秘密等著你發現。仔細閱讀以下這首詩。</p>
            </div>

            <div className="my-6 flex flex-col items-center gap-5 lg:flex-row lg:items-start">
              <CharacterSprite state={charState} size="sm" className="shrink-0" />

              {/* 魔法卷軸：藏頭詩每一句嚴格向左對齊 */}
              <div className="mx-auto w-fit max-w-full rounded-2xl border border-amber-400/40 bg-gradient-to-b from-blue-950/80 to-slate-950/95 px-6 py-6 text-left shadow-[0_0_30px_rgba(251,191,36,0.14)]">
                {GAME_CONFIG.acrostic.lines.map((line, index) => {
                  const shown = index < visiblePoemCount;
                  return (
                    <p
                      key={index}
                      className={`mb-3 last:mb-0 text-left text-base leading-relaxed tracking-wide text-amber-200 transition-all duration-700 sm:text-lg ${
                        shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                      }`}
                    >
                      {line}
                    </p>
                  );
                })}
              </div>
            </div>

            {questTransitionPhase === "cinematic" ? (
              <div className="rounded-2xl border border-amber-300/60 bg-slate-950 p-8 text-center">
                <CharacterSprite state="awaken" size="lg" className="mx-auto" />
                <div className="mx-auto mt-6 h-24 w-24 rounded-full bg-gradient-to-t from-orange-400 via-amber-200 to-white blur-md animate-pulse" />
                <p className="mt-4 text-sm tracking-[0.2em] text-amber-200">
                  QUEST COMPLETE! THE SECRET HAS BEEN REVEALED.
                </p>
              </div>
            ) : (
              <form onSubmit={handlePoemSubmit} className="space-y-3">
                <p className="text-sm text-amber-100">
                  這首詩裡，藏著一個想問你的問題。找出真正的訊息，並輸入你的答案吧。
                </p>
                <input
                  type="text"
                  value={poemInput}
                  onChange={(e) => setPoemInput(e.target.value)}
                  placeholder="TYPE YOUR ANSWER HERE…"
                  className="w-full rounded-2xl border border-amber-400/45 bg-slate-900 px-4 py-4 text-base text-amber-100 outline-none focus:border-amber-300"
                />
                {poemError && <p className="text-sm text-rose-300">{poemError}</p>}
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 py-4 font-bold tracking-wider text-slate-950"
                >
                  SUBMIT ANSWER
                </button>
              </form>
            )}
          </section>
        )}

        {/* FINAL ENDING（停留不自動重啟） */}
        {save.stage === "ending" && (
          <section className="flex flex-col items-center rounded-3xl border border-amber-300/45 bg-slate-950/85 px-6 py-10 text-center shadow-[0_0_60px_rgba(251,191,36,0.28)]">
            <p className="text-xs tracking-[0.25em] text-amber-300">
              FINAL ENDING — OUR FOREVER BEGINS
            </p>

            <CharacterSprite state="win" size="lg" className="my-6" />

            <div className="space-y-2 text-base leading-relaxed text-amber-100 sm:text-lg">
              {GAME_CONFIG.ending.part1.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
              <p className="mt-2 font-bold tracking-widest text-amber-300">
                {GAME_CONFIG.ending.part1Sub}
              </p>
            </div>

            {endingStep >= 2 && (
              <div className="mt-6 space-y-1.5 text-base text-sky-100 transition-opacity duration-700 sm:text-lg">
                {GAME_CONFIG.ending.part2.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
            )}

            {endingStep >= 3 && (
              <div className="mt-6 space-y-4 transition-opacity duration-700">
                <p className="text-lg font-semibold text-amber-200 sm:text-xl">
                  「{GAME_CONFIG.ending.part3}」
                </p>
                <p className="rounded-full border border-amber-300/60 bg-amber-400/15 px-6 py-2.5 text-sm font-extrabold tracking-[0.22em] text-amber-200">
                  {GAME_CONFIG.ending.finalBadge}
                </p>
              </div>
            )}

            <div className="mt-7 w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-slate-900/90 p-3 text-xs text-slate-300">
              <video
                src={GAME_CONFIG.assets.finalVideoUrl}
                controls
                playsInline
                className="max-h-56 w-full rounded-xl bg-black"
              />
              <p className="mt-2 text-amber-200/90">
                影片播放完畢後，別忘了拿起現實中的實體卡片完成最後的秘密任務。
              </p>
            </div>
          </section>
        )}
      </main>

      {/* 章節通關彈窗 */}
      {chapterClearModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-amber-300/60 bg-slate-900 p-6 text-center">
            <p className="text-xs tracking-[0.25em] text-amber-300">CHAPTER CLEAR！</p>
            <h3 className="mt-2 text-xl font-bold text-white">解鎖回憶卡片</h3>
            <p className="mt-2 text-sm text-amber-100">
              {GAME_CONFIG.chapters.find((c) => c.id === chapterClearModal)?.cardTitle}
            </p>
            <button
              type="button"
              onClick={handleCloseChapterModal}
              className="mt-6 w-full rounded-xl bg-amber-400 py-3 font-bold text-slate-950"
            >
              繼續冒險
            </button>
          </div>
        </div>
      )}

      {/* 隱藏重置確認視窗 */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4">
          <div className="w-full max-w-sm rounded-3xl border border-rose-400/50 bg-slate-900 p-6 text-center">
            <h3 className="text-lg font-bold text-rose-200">重置遊戲進度？</h3>
            <p className="mt-2 text-xs text-slate-300">
              這會清除 localStorage 紀錄並回到首頁重新開始。
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="flex-1 rounded-xl border border-slate-600 py-2.5 text-sm text-slate-200"
              >
                取消
              </button>
              <button
                type="button"
                onClick={confirmResetGame}
                className="flex-1 rounded-xl bg-rose-500 py-2.5 text-sm font-bold text-white"
              >
                確認重置
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}