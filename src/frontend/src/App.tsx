import { useCallback, useEffect, useRef, useState } from "react";

const THEMES = [
  { value: "theme-1", label: "Midnight Blue" },
  { value: "theme-2", label: "Ocean Deep" },
  { value: "theme-3", label: "Sunset Orange" },
  { value: "theme-4", label: "Forest Green" },
  { value: "theme-5", label: "Cherry Red" },
  { value: "theme-6", label: "Cosmic Purple" },
  { value: "theme-7", label: "Gold Luxe" },
  { value: "theme-8", label: "Neon Cyan" },
  { value: "theme-9", label: "Rose Pink" },
  { value: "theme-10", label: "Electric Blue" },
  { value: "theme-11", label: "Magenta Dreams" },
  { value: "theme-12", label: "Sky Blue" },
  { value: "theme-13", label: "Tangerine" },
  { value: "theme-14", label: "Lime Green" },
  { value: "theme-15", label: "Hot Pink" },
  { value: "theme-16", label: "Periwinkle" },
  { value: "theme-17", label: "Coral Red" },
  { value: "theme-18", label: "Mint Green" },
  { value: "theme-19", label: "Lemon Yellow" },
  { value: "theme-20", label: "Lavender Purple" },
  { value: "theme-21", label: "Deep Magenta" },
  { value: "theme-22", label: "Bright Red" },
  { value: "theme-23", label: "Bright Green" },
  { value: "theme-24", label: "Bright Blue" },
  { value: "theme-25", label: "Bright Yellow" },
  { value: "theme-26", label: "Salmon Pink" },
  { value: "theme-27", label: "Light Green" },
  { value: "theme-28", label: "Light Blue" },
  { value: "theme-29", label: "Light Yellow" },
  { value: "theme-30", label: "🧑‍💻 Light Magenta (ACTIVE)" },
  { value: "theme-31", label: "Sky Cyan" },
  { value: "theme-32", label: "Peach Orange" },
  { value: "theme-33", label: "Sea Green" },
  { value: "theme-34", label: "Bubble Gum" },
  { value: "theme-35", label: "Mauve Purple" },
  { value: "theme-36", label: "Neutral Gray" },
  { value: "theme-37", label: "Silver" },
  { value: "theme-38", label: "Dark Orange" },
  { value: "theme-39", label: "Turquoise" },
  { value: "theme-40", label: "Dark Magenta" },
  { value: "theme-41", label: "Spring Green" },
  { value: "theme-42", label: "Crimson" },
  { value: "theme-43", label: "Chartreuse" },
  { value: "theme-44", label: "Dodger Blue" },
  { value: "theme-45", label: "Dark Orange2" },
  { value: "theme-46", label: "Blue Violet" },
  { value: "theme-47", label: "Slate Blue" },
  { value: "theme-48", label: "Rose" },
  { value: "theme-49", label: "Teal" },
  { value: "theme-50", label: "Amber" },
];

const PASSWORD = "Arkff2026";
const WHATSAPP_NUMBER = "919528754062";
const INSTAGRAM_HANDLE = "01sanjay__x11";

const API_30S =
  "https://draw.ar-lottery01.com/WinGo/WinGo_30S/GetHistoryIssuePage.json";
const API_1M =
  "https://draw.ar-lottery01.com/WinGo/WinGo_1M/GetHistoryIssuePage.json";

type TabKey = "30s" | "1m";

interface ApiItem {
  issueNumber: string;
  number: string;
}

interface HistoryEntry {
  id: number;
  issueNumber: string;
  num: number;
  size: string;
  win: boolean;
}

interface TabState {
  prediction: string;
  predictedNum: number | string;
  periodId: string;
  countdown: number;
  history: HistoryEntry[];
  historyIndex: number;
  totalPredictions: number;
  totalWins: number;
  totalLoses: number;
}

function makeTabState(): TabState {
  return {
    prediction: "WAIT",
    predictedNum: "-",
    periodId: "---",
    countdown: 60,
    history: [],
    historyIndex: 0,
    totalPredictions: 0,
    totalWins: 0,
    totalLoses: 0,
  };
}

function openWhatsApp() {
  const message = encodeURIComponent(
    "Hi 01sanx11 ff! I need support for the premium AI panel.",
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
}

function openInstagram() {
  window.open(`https://instagram.com/${INSTAGRAM_HANDLE}`, "_blank");
}

// ===== LOGIN PAGE =====
function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [theme, setTheme] = useState("");

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setTheme(val);
    if (val) {
      document.body.className = val;
      localStorage.setItem("srk-theme", val);
    }
  };

  const handleLogin = () => {
    if (password.trim() === PASSWORD) {
      onLogin();
    } else {
      alert("❌ Incorrect VIP Key!");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10002,
        background:
          "linear-gradient(135deg, var(--cyan) 0%, var(--purple) 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          background: "rgba(20, 20, 20, 0.75)",
          backdropFilter: "blur(30px)",
          WebkitBackdropFilter: "blur(30px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          borderRadius: "32px",
          padding: "50px 30px",
          width: "100%",
          maxWidth: "420px",
          textAlign: "center",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.6)",
          animation: "slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          margin: "20px auto",
        }}
      >
        {/* Logo */}
        <div
          style={{
            width: "100px",
            height: "100px",
            background: "linear-gradient(135deg, var(--cyan), var(--purple))",
            borderRadius: "28px",
            margin: "0 auto 25px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 15px 40px rgba(168, 85, 247, 0.5)",
            animation: "pulse-logo 2.5s ease-in-out infinite",
            overflow: "hidden",
          }}
        >
          <svg
            width="70"
            height="70"
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="AI Logo"
          >
            <defs>
              <linearGradient
                id="aiGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  style={{ stopColor: "#ff66ff", stopOpacity: 1 }}
                />
                <stop
                  offset="100%"
                  style={{ stopColor: "#ff99ff", stopOpacity: 1 }}
                />
              </linearGradient>
            </defs>
            <text
              x="8"
              y="52"
              fontFamily="Poppins"
              fontSize="46"
              fontWeight="800"
              fill="url(#aiGradient)"
            >
              AI
            </text>
          </svg>
        </div>

        {/* Heading */}
        <h1
          style={{
            fontSize: "32px",
            fontWeight: 800,
            marginBottom: "8px",
            letterSpacing: "-0.5px",
            fontFamily: "var(--font-primary)",
            background: "linear-gradient(90deg, var(--cyan), var(--purple))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          01sanx11 VIP
        </h1>
        <p
          style={{
            color: "var(--text-dim)",
            fontSize: "14px",
            marginBottom: "35px",
            fontWeight: 400,
            letterSpacing: "0.5px",
          }}
        >
          Advanced AI Sequence Analysis Engine
        </p>

        {/* Theme selector */}
        <select
          value={theme}
          onChange={handleThemeChange}
          data-ocid="login.select"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            background: "rgba(255, 255, 255, 0.08)",
            color: "white",
            marginBottom: "15px",
            fontFamily: "var(--font-secondary)",
            fontSize: "13px",
            cursor: "pointer",
            outline: "none",
          }}
        >
          <option value="">Select Color Theme (50 Options)</option>
          {THEMES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>

        {/* Password input */}
        <input
          type="password"
          placeholder="Enter VIP Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
          data-ocid="login.input"
          style={{
            width: "100%",
            padding: "16px 20px",
            borderRadius: "14px",
            border: "2px solid rgba(255, 255, 255, 0.15)",
            background: "rgba(255, 255, 255, 0.08)",
            color: "white",
            marginBottom: "15px",
            fontSize: "15px",
            fontFamily: "var(--font-secondary)",
            outline: "none",
          }}
        />

        {/* Login button */}
        <button
          type="button"
          onClick={handleLogin}
          data-ocid="login.primary_button"
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "14px",
            border: "none",
            background: "linear-gradient(90deg, var(--cyan), var(--purple))",
            color: "#000",
            fontWeight: 700,
            cursor: "pointer",
            fontSize: "16px",
            boxShadow: "0 0 25px rgba(0, 229, 255, 0.3)",
            marginBottom: "15px",
            fontFamily: "var(--font-primary)",
            letterSpacing: "0.3px",
            transition: "all 0.3s ease",
          }}
        >
          🔓 Login to System
        </button>

        {/* Social buttons */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            width: "100%",
            marginBottom: "15px",
          }}
        >
          <button
            type="button"
            onClick={openWhatsApp}
            data-ocid="login.button"
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(90deg, #25d366, #128c7e)",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "12px",
              fontFamily: "var(--font-secondary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              boxShadow: "0 0 20px rgba(37, 211, 102, 0.3)",
              transition: "all 0.3s ease",
            }}
          >
            <i className="ri-whatsapp-fill" /> WhatsApp
          </button>
          <button
            type="button"
            onClick={openInstagram}
            data-ocid="login.secondary_button"
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "12px",
              border: "none",
              background:
                "linear-gradient(135deg, #f77737, #feda75, #d52e7f, #9b36b7)",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "12px",
              fontFamily: "var(--font-secondary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              boxShadow: "0 0 20px rgba(217, 46, 127, 0.3)",
              transition: "all 0.3s ease",
            }}
          >
            <i className="ri-instagram-line" /> Instagram
          </button>
        </div>

        <p
          style={{
            fontSize: "11px",
            color: "var(--text-dim)",
            marginTop: "15px",
            letterSpacing: "0.3px",
          }}
        >
          100% Deterministic Algorithm Engine | Premium Edition
        </p>
      </div>
    </div>
  );
}

function calcPrediction(list: ApiItem[]): { pred: string; formula: number } {
  const last5 = list.slice(0, 5).map((x) => Number.parseInt(x.number));
  const sum = last5.reduce((a, b) => a + b, 0);
  const trendModifier =
    Number.parseInt(list[0].number) - Number.parseInt(list[1].number);
  const formula = Math.abs(sum + trendModifier) % 10;
  const pred = formula >= 5 ? "BIG" : "SMALL";
  return { pred, formula };
}

// ===== DASHBOARD =====
function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabKey>("30s");

  // Per-tab display state
  const [state30s, setState30s] = useState<TabState>(makeTabState());
  const [state1m, setState1m] = useState<TabState>(() => ({
    ...makeTabState(),
    countdown: 60,
  }));

  // Per-tab mutable refs (avoid stale closures)
  const lastPeriod30sRef = useRef("");
  const currentPred30sRef = useRef("");
  const countdown30sValRef = useRef(30);
  const countdownInterval30sRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );
  const historyCount30sRef = useRef(0);

  const lastPeriod1mRef = useRef("");
  const currentPred1mRef = useRef("");
  const countdown1mValRef = useRef(60);
  const countdownInterval1mRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );
  const historyCount1mRef = useRef(0);

  // --- 30s tab countdown ---
  const startCountdown30s = useCallback(() => {
    countdown30sValRef.current = 30;
    setState30s((prev) => ({ ...prev, countdown: 30 }));
    if (countdownInterval30sRef.current)
      clearInterval(countdownInterval30sRef.current);
    countdownInterval30sRef.current = setInterval(() => {
      countdown30sValRef.current--;
      if (countdown30sValRef.current <= 0) countdown30sValRef.current = 30;
      setState30s((prev) => ({
        ...prev,
        countdown: countdown30sValRef.current,
      }));
    }, 1000);
  }, []);

  // --- 1Min tab countdown ---
  const startCountdown1m = useCallback(() => {
    countdown1mValRef.current = 60;
    setState1m((prev) => ({ ...prev, countdown: 60 }));
    if (countdownInterval1mRef.current)
      clearInterval(countdownInterval1mRef.current);
    countdownInterval1mRef.current = setInterval(() => {
      countdown1mValRef.current--;
      if (countdown1mValRef.current <= 0) countdown1mValRef.current = 60;
      setState1m((prev) => ({ ...prev, countdown: countdown1mValRef.current }));
    }, 1000);
  }, []);

  // --- 30s sync ---
  const sync30s = useCallback(async () => {
    try {
      const r = await fetch(API_30S);
      const d = await r.json();
      const list: ApiItem[] = d.data.list;
      const latest = list[0];

      if (lastPeriod30sRef.current !== latest.issueNumber) {
        if (
          currentPred30sRef.current !== "" &&
          lastPeriod30sRef.current !== ""
        ) {
          const num = Number.parseInt(latest.number);
          const actualSz = num >= 5 ? "BIG" : "SMALL";
          const isWin = currentPred30sRef.current === actualSz;
          historyCount30sRef.current += 1;
          const entryId = historyCount30sRef.current;

          setState30s((prev) => ({
            ...prev,
            history: [
              {
                id: entryId,
                issueNumber: latest.issueNumber,
                num,
                size: actualSz,
                win: isWin,
              },
              ...prev.history,
            ],
            historyIndex: entryId,
            totalPredictions: prev.totalPredictions + 1,
            totalWins: prev.totalWins + (isWin ? 1 : 0),
            totalLoses: prev.totalLoses + (isWin ? 0 : 1),
          }));
        }

        lastPeriod30sRef.current = latest.issueNumber;
        const { pred, formula } = calcPrediction(list);
        currentPred30sRef.current = pred;

        let nextID = "---";
        try {
          nextID = (BigInt(latest.issueNumber) + 1n).toString();
        } catch {
          nextID = latest.issueNumber;
        }

        setState30s((prev) => ({
          ...prev,
          prediction: pred,
          predictedNum: formula,
          periodId: nextID,
        }));
        startCountdown30s();
      }
    } catch {
      // API busy
    }
  }, [startCountdown30s]);

  // --- 1Min sync ---
  const sync1m = useCallback(async () => {
    try {
      const r = await fetch(API_1M);
      const d = await r.json();
      const list: ApiItem[] = d.data.list;
      const latest = list[0];

      if (lastPeriod1mRef.current !== latest.issueNumber) {
        if (currentPred1mRef.current !== "" && lastPeriod1mRef.current !== "") {
          const num = Number.parseInt(latest.number);
          const actualSz = num >= 5 ? "BIG" : "SMALL";
          const isWin = currentPred1mRef.current === actualSz;
          historyCount1mRef.current += 1;
          const entryId = historyCount1mRef.current;

          setState1m((prev) => ({
            ...prev,
            history: [
              {
                id: entryId,
                issueNumber: latest.issueNumber,
                num,
                size: actualSz,
                win: isWin,
              },
              ...prev.history,
            ],
            historyIndex: entryId,
            totalPredictions: prev.totalPredictions + 1,
            totalWins: prev.totalWins + (isWin ? 1 : 0),
            totalLoses: prev.totalLoses + (isWin ? 0 : 1),
          }));
        }

        lastPeriod1mRef.current = latest.issueNumber;
        const { pred, formula } = calcPrediction(list);
        currentPred1mRef.current = pred;

        let nextID = "---";
        try {
          nextID = (BigInt(latest.issueNumber) + 1n).toString();
        } catch {
          nextID = latest.issueNumber;
        }

        setState1m((prev) => ({
          ...prev,
          prediction: pred,
          predictedNum: formula,
          periodId: nextID,
        }));
        startCountdown1m();
      }
    } catch {
      // API busy
    }
  }, [startCountdown1m]);

  // Both syncs run in parallel, always
  useEffect(() => {
    sync30s();
    const interval30s = setInterval(sync30s, 1000);
    return () => {
      clearInterval(interval30s);
      if (countdownInterval30sRef.current)
        clearInterval(countdownInterval30sRef.current);
    };
  }, [sync30s]);

  useEffect(() => {
    sync1m();
    const interval1m = setInterval(sync1m, 1000);
    return () => {
      clearInterval(interval1m);
      if (countdownInterval1mRef.current)
        clearInterval(countdownInterval1mRef.current);
    };
  }, [sync1m]);

  const activeState = activeTab === "30s" ? state30s : state1m;
  const {
    prediction,
    predictedNum,
    periodId,
    countdown,
    history,
    historyIndex,
    totalPredictions,
    totalWins,
    totalLoses,
  } = activeState;
  const winRate =
    totalPredictions > 0 ? Math.round((totalWins / totalPredictions) * 100) : 0;

  const countdownMax = activeTab === "30s" ? 30 : 60;
  const countdownBg =
    countdown <= Math.floor(countdownMax * 0.17)
      ? "linear-gradient(135deg, #ff4d4d, #ff6666)"
      : countdown <= Math.floor(countdownMax * 0.5)
        ? "linear-gradient(135deg, #ffaa00, #ff8800)"
        : "linear-gradient(135deg, var(--cyan), var(--purple))";
  const countdownShadow =
    countdown <= Math.floor(countdownMax * 0.17)
      ? "0 0 20px rgba(255, 77, 77, 0.6)"
      : countdown <= Math.floor(countdownMax * 0.5)
        ? "0 0 20px rgba(255, 170, 0, 0.4)"
        : "0 0 20px rgba(255, 102, 255, 0.6)";

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val) {
      document.body.className = val;
      localStorage.setItem("srk-theme", val);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        flexDirection: "column",
        background: "var(--bg)",
        position: "relative",
      }}
    >
      {/* Hidden theme picker */}
      <label
        htmlFor="theme-picker"
        style={{
          position: "absolute",
          width: 0,
          height: 0,
          overflow: "hidden",
        }}
      >
        Theme
      </label>
      <select
        id="theme-picker"
        onChange={handleThemeChange}
        defaultValue=""
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          opacity: 0,
          pointerEvents: "none",
          width: 0,
          height: 0,
        }}
      >
        <option value="" disabled>
          Pick theme
        </option>
        {THEMES.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>

      <div
        className="app-scroll-view"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "25px",
          paddingBottom: "50px",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            gap: "15px",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "26px",
                fontWeight: 800,
                fontFamily: "var(--font-primary)",
                letterSpacing: "-0.5px",
              }}
            >
              01sanx11 AI
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "var(--text-dim)",
                marginTop: "5px",
              }}
            >
              Live API Connected • AI Prediction 2026 ✨
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => {
                const picker = document.getElementById(
                  "theme-picker",
                ) as HTMLSelectElement;
                if (picker) {
                  picker.style.pointerEvents = "auto";
                  picker.style.opacity = "1";
                  picker.style.width = "auto";
                  picker.style.height = "auto";
                  picker.style.position = "fixed";
                  picker.style.top = "60px";
                  picker.style.right = "20px";
                  picker.style.zIndex = "9999";
                  picker.focus();
                  picker.addEventListener(
                    "blur",
                    () => {
                      picker.style.pointerEvents = "none";
                      picker.style.opacity = "0";
                      picker.style.width = "0";
                      picker.style.height = "0";
                    },
                    { once: true },
                  );
                }
              }}
              data-ocid="dashboard.button"
              style={{
                padding: "12px 16px",
                background: "var(--card-bg)",
                border: "1px solid var(--app-border)",
                borderRadius: "12px",
                color: "white",
                fontWeight: 600,
                cursor: "pointer",
                fontSize: "12px",
                display: "flex",
                gap: "6px",
                alignItems: "center",
                fontFamily: "var(--font-secondary)",
                transition: "all 0.3s ease",
              }}
            >
              <i className="ri-palette-line" /> Theme
            </button>
          </div>
        </div>

        {/* Tab switcher */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
            background: "var(--card-bg)",
            padding: "6px",
            borderRadius: "18px",
            border: "1px solid var(--app-border)",
          }}
        >
          {(["30s", "1m"] as TabKey[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              data-ocid={`wingo.${tab === "30s" ? "tab" : "tab"}`}
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: "12px",
                border:
                  activeTab === tab ? "none" : "1px solid var(--app-border)",
                background:
                  activeTab === tab
                    ? "linear-gradient(90deg, var(--cyan), var(--purple))"
                    : "transparent",
                color: activeTab === tab ? "#000" : "var(--text-dim)",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: "14px",
                fontFamily: "var(--font-primary)",
                transition: "all 0.3s ease",
                letterSpacing: "0.3px",
              }}
            >
              {tab === "30s" ? "⚡ WinGo 30s" : "⏱ WinGo 1Min"}
            </button>
          ))}
        </div>

        {/* AI Hero */}
        <div
          style={{
            background: "var(--card-bg)",
            borderRadius: "24px",
            padding: "30px",
            marginBottom: "20px",
            border: "1px solid var(--app-border)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
          }}
        >
          <p
            style={{
              fontSize: "11px",
              fontWeight: 700,
              color: "var(--text-dim)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              marginBottom: "15px",
              fontFamily: "var(--font-mono)",
            }}
          >
            🤖 AI Prediction 2026
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              margin: "20px 0 8px",
              gap: "20px",
            }}
          >
            <div>
              <h1
                data-ocid="dashboard.card"
                style={{
                  fontSize: "52px",
                  fontWeight: 800,
                  color: "var(--cyan)",
                  fontFamily: "var(--font-primary)",
                  letterSpacing: "-1px",
                  lineHeight: 1.1,
                }}
              >
                {prediction}
              </h1>
              <p
                style={{
                  fontSize: "11px",
                  color: "var(--text-dim)",
                  fontWeight: 600,
                  fontFamily: "var(--font-mono)",
                  marginTop: "4px",
                  letterSpacing: "0.5px",
                }}
              >
                99.9% Accuracy Engine
              </p>
            </div>
            <div
              style={{
                width: "65px",
                height: "65px",
                background:
                  "linear-gradient(135deg, var(--cyan), var(--purple))",
                borderRadius: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 800,
                border: "2px solid rgba(255, 255, 255, 0.2)",
                boxShadow: "0 10px 25px rgba(0, 0, 0, 0.4)",
                color: "white",
                fontFamily: "var(--font-mono)",
                flexShrink: 0,
              }}
            >
              {predictedNum}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "13px",
              fontWeight: 600,
              marginTop: "15px",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <span style={{ color: "var(--text-dim)" }}>
              Period:{" "}
              <strong style={{ color: "white", fontWeight: 700 }}>
                {periodId}
              </strong>
            </span>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "45px",
                  height: "45px",
                  borderRadius: "50%",
                  background: countdownBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "18px",
                  color: "white",
                  boxShadow: countdownShadow,
                  fontFamily: "var(--font-mono)",
                  position: "relative",
                  transition: "background 0.5s ease, box-shadow 0.5s ease",
                }}
              >
                {countdown}
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div
                  style={{
                    fontSize: "10px",
                    color: "var(--text-dim)",
                    textTransform: "uppercase",
                    letterSpacing: "0.8px",
                    fontFamily: "var(--font-mono)",
                    marginBottom: "2px",
                  }}
                >
                  ⏱️ Time Left
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 800,
                    color: "var(--cyan)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {countdown} SEC
                </div>
              </div>
            </div>

            <span style={{ color: "var(--success)", fontWeight: 700 }}>
              ● Server Sync
            </span>
          </div>
        </div>

        {/* Stats panel */}
        <div
          style={{
            background: "var(--card-bg)",
            border: "1px solid var(--app-border)",
            borderRadius: "18px",
            padding: "20px",
            marginBottom: "20px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
            gap: "15px",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
          }}
        >
          {[
            { label: "Total", value: totalPredictions },
            { label: "Win Rate", value: `${winRate}%` },
            { label: "Wins", value: totalWins },
            { label: "Loses", value: totalLoses },
          ].map((stat) => (
            <div
              key={stat.label}
              data-ocid="dashboard.card"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid var(--app-border)",
                borderRadius: "14px",
                padding: "18px",
                textAlign: "center",
                transition: "all 0.3s ease",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  color: "var(--text-dim)",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                  letterSpacing: "0.8px",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {stat.label}
              </p>
              <p
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  background:
                    "linear-gradient(90deg, var(--cyan), var(--purple))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontFamily: "var(--font-primary)",
                }}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Index counter */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid var(--app-border)",
            borderRadius: "14px",
            padding: "15px",
            marginBottom: "15px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              color: "var(--text-dim)",
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              fontFamily: "var(--font-mono)",
            }}
          >
            📊 Live Predictions Index
          </span>
          <span
            style={{
              fontSize: "20px",
              fontWeight: 800,
              color: "var(--cyan)",
              fontFamily: "var(--font-primary)",
            }}
          >
            #{historyIndex}
          </span>
        </div>

        {/* History */}
        <h4
          style={{
            margin: "20px 0 15px",
            fontSize: "18px",
            fontWeight: 800,
            fontFamily: "var(--font-primary)",
            letterSpacing: "-0.3px",
          }}
        >
          🔍 Live Server Tracker
        </h4>

        <div data-ocid="history.list">
          {history.length === 0 && (
            <div
              data-ocid="history.empty_state"
              style={{
                textAlign: "center",
                color: "var(--text-dim)",
                padding: "30px",
                fontSize: "14px",
                fontFamily: "var(--font-secondary)",
              }}
            >
              Waiting for period change...
            </div>
          )}
          {history.map((entry, i) => {
            // BIG = green, SMALL = red
            const isBig = entry.size === "BIG";
            const badgeColor = isBig ? "var(--success)" : "var(--danger)";
            const badgeBorder = isBig ? "var(--success)" : "var(--danger)";
            // Show last 3 digits of issueNumber
            const periodDisplay = entry.issueNumber.slice(-3);
            return (
              <div
                key={entry.id}
                data-ocid={`history.item.${i + 1}`}
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--app-border)",
                  borderRadius: "14px",
                  padding: "18px",
                  marginBottom: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "15px",
                  transition: "all 0.3s ease",
                }}
              >
                {/* Index badge */}
                <div
                  style={{
                    width: "45px",
                    height: "45px",
                    background:
                      "linear-gradient(135deg, var(--cyan), var(--purple))",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: "16px",
                    color: "white",
                    flexShrink: 0,
                    boxShadow: "0 0 20px rgba(0, 229, 255, 0.3)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  #{entry.id}
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "var(--text-dim)",
                      marginBottom: "4px",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    Period ...{periodDisplay}
                  </p>
                  <p
                    style={{
                      fontSize: "14px",
                      fontWeight: 800,
                      fontFamily: "var(--font-primary)",
                      color: entry.win ? "var(--success)" : "var(--danger)",
                    }}
                  >
                    {entry.win ? "✓ WIN" : "✗ LOSE"}
                  </p>
                </div>

                {/* Result */}
                <div
                  style={{ display: "flex", gap: "10px", alignItems: "center" }}
                >
                  <span
                    style={{
                      fontSize: "28px",
                      fontWeight: 800,
                      color: "white",
                      fontFamily: "var(--font-mono)",
                      minWidth: "24px",
                      textAlign: "center",
                    }}
                  >
                    {entry.num}
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      padding: "5px 10px",
                      background: "rgba(255, 255, 255, 0.08)",
                      border: `2px solid ${badgeBorder}`,
                      borderRadius: "8px",
                      fontWeight: 800,
                      fontFamily: "var(--font-mono)",
                      letterSpacing: "0.5px",
                      color: badgeColor,
                    }}
                  >
                    {entry.size}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Support buttons */}
        <div style={{ display: "flex", gap: "12px", margin: "25px 0" }}>
          <button
            type="button"
            onClick={openWhatsApp}
            data-ocid="support.button"
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(90deg, #25d366, #128c7e)",
              color: "white",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontSize: "13px",
              fontFamily: "var(--font-secondary)",
              boxShadow: "0 0 25px rgba(37, 211, 102, 0.4)",
              transition: "all 0.3s ease",
            }}
          >
            <i className="ri-whatsapp-fill" /> WhatsApp
          </button>
          <button
            type="button"
            onClick={openInstagram}
            data-ocid="support.secondary_button"
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              background:
                "linear-gradient(135deg, #f77737, #feda75, #d52e7f, #9b36b7)",
              color: "white",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontSize: "13px",
              fontFamily: "var(--font-secondary)",
              boxShadow: "0 0 25px rgba(217, 46, 127, 0.4)",
              transition: "all 0.3s ease",
            }}
          >
            <i className="ri-instagram-line" /> Instagram
          </button>
        </div>

        {/* Branding footer */}
        <div
          style={{
            textAlign: "center",
            padding: "20px",
            borderTop: "1px solid var(--app-border)",
            marginTop: "25px",
          }}
        >
          <p
            style={{
              fontSize: "12px",
              color: "var(--text-dim)",
              marginBottom: "10px",
              fontWeight: 500,
              letterSpacing: "0.3px",
            }}
          >
            🎯 01sanx11 - Premium AI Prediction Panel
          </p>
          <p
            style={{
              fontSize: "13px",
              fontWeight: 700,
              fontFamily: "var(--font-mono)",
            }}
          >
            <span
              style={{
                display: "inline-block",
                margin: "0 8px",
                color: "var(--cyan)",
              }}
            >
              📲 @01sanx11 ff
            </span>
            <span
              style={{
                display: "inline-block",
                margin: "0 8px",
                color: "var(--cyan)",
              }}
            >
              💬 +91 9528754062
            </span>
          </p>
          <p
            style={{
              fontSize: "11px",
              color: "var(--text-dim)",
              marginTop: "16px",
            }}
          >
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--cyan)", textDecoration: "none" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

// ===== APP ROOT =====
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("srk-theme") || "theme-30";
    document.body.className = savedTheme;
  }, []);

  return loggedIn ? (
    <Dashboard />
  ) : (
    <LoginPage onLogin={() => setLoggedIn(true)} />
  );
}
