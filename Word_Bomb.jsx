import React, { useState, useEffect, useRef } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
  signInWithCustomToken,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
  increment,
} from "firebase/firestore";
import {
  LucideHeart,
  LucideTrophy,
  LucideSend,
  LucideCrown,
  LucideTimer,
  LucideUsers,
  LucidePlay,
  LucideCopy,
  LucideAlertCircle,
  LucideLoader,
  LucideCheck,
  LucideZap,
  LucideGlobe,
  LucideMessageSquare,
  LucideX,
  LucideSparkles,
  LucideTerminal,
  LucideBomb,
  LucidePause,
  LucideLogOut,
  LucideBookOpen,
  LucideSkull,
} from "lucide-react";

// --- Firebase Initialization ---
const firebaseConfig = JSON.parse(__firebase_config);
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== "undefined" ? __app_id : "default-app-id";

// --- Game Constants ---
const INITIAL_LIVES = 5;
const TURN_DURATION = 10;
const SYLLABLES = [
  "er",
  "in",
  "ty",
  "th",
  "on",
  "an",
  "re",
  "he",
  "at",
  "ed",
  "nd",
  "ha",
  "en",
  "es",
  "of",
  "or",
  "nt",
  "ea",
  "ti",
  "to",
  "it",
  "st",
  "io",
  "le",
  "is",
  "ou",
  "ar",
  "as",
  "de",
  "rt",
  "ve",
  "ss",
  "ra",
  "te",
  "hi",
  "me",
  "ne",
  "se",
  "sa",
  "si",
  "ll",
  "ch",
  "no",
  "ri",
  "ro",
  "co",
  "wa",
  "ce",
  "di",
  "fo",
  "la",
  "ma",
  "li",
  "be",
  "ur",
  "ge",
  "ca",
  "el",
  "ta",
  "ut",
  "ni",
  "pr",
  "ad",
  "ho",
  "wi",
  "tr",
  "mo",
  "pa",
  "un",
  "us",
  "wh",
  "lo",
  "pe",
  "ai",
  "rs",
  "ie",
  "po",
  "il",
  "we",
  "ow",
  "oo",
  "vo",
  "em",
  "sh",
  "pi",
  "fi",
  "bl",
  "sc",
  "su",
  "ir",
  "ab",
  "ec",
  "do",
  "fa",
  "ap",
  "am",
  "mi",
  "bu",
  "so",
  "ly",
  "os",
  "op",
  "bo",
  "di",
  "ex",
  "qu",
  "ul",
  "ag",
  "mu",
  "sp",
  "ba",
  "sy",
  "bi",
  "fe",
  "da",
  "iv",
  "hu",
  "gr",
  "ac",
  "ue",
  "go",
  "av",
  "ef",
  "wa",
  "vi",
  "sm",
  "pu",
  "ev",
  "ol",
  "dr",
  "ep",
  "ph",
  "ci",
  "cu",
  "ru",
  "up",
  "im",
  "ig",
  "gh",
  "tu",
  "ke",
  "ay",
  "ew",
  "cr",
  "gi",
  "lu",
  "if",
  "cl",
  "pl",
  "po",
  "ob",
  "fu",
  "gu",
  "id",
  "va",
  "ga",
  "br",
  "ju",
  "fr",
  "ov",
  "je",
  "oc",
  "gl",
  "od",
  "ki",
  "sw",
  "ak",
  "du",
  "jo",
  "ka",
  "sl",
  "ax",
  "fl",
  "by",
  "kn",
  "xi",
  "ze",
  "cy",
  "ox",
  "ja",
  "vu",
  "zu",
  "ps",
  "az",
  "vy",
  "qu",
];

const COMMON_WORDS_STRING =
  "the be to of and a in that have i it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us is are was were been has have had do does did done can could will would shall should may might must am is are was were be being been a an the and but or nor for yet so although because since unless if when while where how why who which that this these those my your his her its our their all both each every few little many much no other some any one two three four five six seven eight nine ten first second third last new old good bad big small long short high low great little own other old right left same different large small white black red green blue yellow young old early late next last now then here there up down in out on off over under above below to from with without of for by about between among through during before after against along around at behind beside beyond inside into near outside towards upon within without yes no not never always often usually sometimes seldom rarely perhaps probably possibly likely unlikely maybe certainly definitely absolutely indeed actually really truly very quite rather somewhat too enough almost nearly just only hardly scarcely barel simply merely exactly precisely specifically particularly especially clearly obviously evidently apparently seemingly supposedly allegedly reportedly purportedly presumably assumably arguably debitably questionably dubiously possibly conceivably imaginably feasibly plausibly potentially likely probably virtually practically substantially essentially basically fundamentally primarily principally chiefly mainly mostly largely generally universally broadly widely commonly typically characteristically traditionally historically culturally socially politically economically financially commercially industrially technologically scientifically artistically literally figuratively metaphorically symbolically poetically dramatically theatrically cinematically visually auditory wind fire water earth air spirit soul mind body heart head hand foot leg arm eye ear nose mouth tooth tongue lip cheek chin neck shoulder chest breast stomach belly back waist hip buttock thigh knee calf ankle foot toe heel nail hair skin bone muscle blood nerve vein artery brain heart lung liver kidney stomach intestine bladder womb testicle penis vagina breast milk sweat tear saliva urine feces sperm egg cell tissue organ system organism species genus family order class phylum kingdom domain life nature universe world earth moon sun star planet galaxy space time matter energy force power light sound heat cold hot warm cool dry wet rain snow ice wind cloud storm thunder lightning fog mist dew frost hail sleet rainbow hurricane tornado cyclone typhoon earthquake volcano tsunami flood drought famine war peace love hate joy sorrow anger fear hope despair faith doubt truth lie right wrong good evil just unjust fair unfair free bound rich poor happy sad strong weak healthy sick young old life death birth growth decay start end begin finish stop go come stay leave move stand sit lie walk run jump fly swim climb fall rise sink float push pull lift drop throw catch hold let keep give take steal break fix build destroy make create invent discover find lose win lose beat defeat help hurt kill save protect attack defend fight flee hide seek look listen smell taste touch feel think know understand believe remember forget dream sleep wake eat drink breathe speak talk shout whisper sing dance laugh cry smile frown stare glance watch see hear smell taste touch feel sense perceive observe notice recognize identify distinguish differentiate classify categorize organize arrange structure system method process procedure technique strategy tactic plan goal objective aim target purpose reason cause effect result outcome consequence implication significance importance value worth cost price expense charge fee tax duty tariff fine penalty debt loan credit interest profit loss gain income revenue earnings wages salary pay rent lease hire employ fire recruit train educate teach learn study research investigate explore examine analyze evaluate assess appraise judge critique review survey inspect monitor check control regulate manage direct lead guide rule govern command order decree law statute act bill code rule regulation standard policy protocol procedure practice custom tradition habit routine ritual ceremony celebration festival holiday vacation trip journey voyage travel tour visit guest host stranger friend enemy neighbor partner colleague associate member citizen subject resident native foreigner alien immigrant refugee exile prisoner captive slave master servant leader follower hero villain victim martyr saint sinner angel demon god devil spirit ghost phantom monster beast creature animal plant flower tree grass bush shrub weed fruit vegetable nut seed grain cereal bread meat fish bird insect reptile amphibian mammal human man woman child boy girl baby infant toddler teen adult elder parent father mother brother sister son daughter husband wife uncle aunt cousin nephew niece grandfather grandmother grandson granddaughter family relative ancestor descendant generation race ethnicity nationality language culture religion belief opinion view attitude sentiment emotion feeling mood temper disposition character personality nature essence soul spirit mind intellect reason logic memory imagination conscience consciousness awareness perception sensation intuition instinct impulse desire wish want need hope expectation ambition aspiration motivation intention plan design purpose goal aim target object end result outcome effect consequence conclusion decision judgment verdict sentence punishment reward prize award honor glory fame reputation prestige status rank position station office post job work career profession trade craft art science skill talent ability capacity power strength force energy vigor vitality health fitness wellness illness disease sickness ailment malady disorder condition state situation circumstance context environment setting background scene stage phase period era age epoch time date day week month year decade century millennium second minute hour moment instant flash blink wink breath heartbeat pulse rhythm cycle frequency rate speed velocity acceleration momentum inertia gravity mass weight volume density pressure temperature heat cold light sound color shape size form structure texture pattern design style fashion mode manner way method means medium instrument tool machine device engine motor vehicle car truck bus train plane ship boat bike wheel road street path track trail route way course direction distance location place spot point area region zone district territory province state country nation world universe space heaven hell earth sky sea land water air fire wind metal wood stone rock sand dust mud clay glass plastic rubber leather cloth paper ink paint oil gas liquid solid plasma atom molecule cell organ organism population community society culture civilization history geography biology physics chemistry astronomy math logic philosophy psychology sociology politics economics law medicine engineering technology art music literature poetry drama theater cinema dance sport game play fun joy sadness anger fear disgust surprise anticipation trust joy sorrow anger fear hope despair";
const WORD_LIST = new Set(COMMON_WORDS_STRING.split(" "));

// --- Sound Effects ---
const SOUNDS = {
  start: new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.m4a"
  ),
  correct: new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.m4a"
  ),
  wrong: new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.m4a"
  ),
  gameover: new Audio(
    "https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.m4a"
  ),
  tick: new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2507/2507-preview.m4a"
  ),
};

const playSound = (type) => {
  try {
    const audio = SOUNDS[type];
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch((err) => console.log("Audio play failed", err));
    }
  } catch (e) {
    console.error("Audio error", e);
  }
};

// --- Cyber Orb Component ---
const CyberOrb = ({ letters, isExploding, isPaused, localTimer }) => {
  if (isExploding) {
    return (
      <div className="w-64 h-64 md:w-80 md:h-80 flex items-center justify-center relative">
        <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping opacity-75"></div>
        <div className="absolute inset-0 bg-red-600 rounded-full animate-pulse blur-xl opacity-90"></div>
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <div className="text-6xl md:text-8xl font-black text-yellow-200 animate-bounce drop-shadow-[0_0_20px_rgba(255,0,0,1)] uppercase font-sans">
            BOOM!
          </div>
        </div>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-[ping_1s_ease-out_infinite]"
            style={{
              top: "50%",
              left: "50%",
              transform: `rotate(${i * 45}deg) translate(100px)`,
            }}
          />
        ))}
      </div>
    );
  }

  const urgency = Math.max(0, (10 - localTimer) / 10);

  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
      <div
        className={`absolute inset-0 rounded-full border-2 border-dashed border-slate-700/50 transition-all duration-1000 ${
          isPaused ? "" : "animate-[spin_12s_linear_infinite]"
        }`}
      />
      <div
        className={`absolute inset-4 rounded-full border border-cyan-500/20 border-t-cyan-400 border-b-cyan-400 transition-all duration-1000 ${
          isPaused ? "" : "animate-[spin_6s_linear_infinite_reverse]"
        }`}
        style={{ borderTopWidth: "2px", borderBottomWidth: "2px" }}
      />
      <div
        className={`
        absolute inset-10 rounded-full bg-slate-900 border-4 shadow-[0_0_40px_rgba(34,211,238,0.1)] flex items-center justify-center transition-all duration-500
        ${
          urgency > 0.7
            ? "border-red-500/50 shadow-red-500/30"
            : "border-cyan-500/40 shadow-cyan-500/20"
        }
        ${!isPaused && "animate-pulse"}
      `}
      >
        <div className="absolute inset-0 rounded-full opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-900 to-transparent" />
        <div
          className={`absolute inset-0 rounded-full border-2 border-transparent border-l-white opacity-20 ${
            !isPaused && "animate-[spin_1s_linear_infinite]"
          }`}
        />
      </div>
      <div className="relative z-10 text-center flex flex-col items-center justify-center">
        <div
          className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-2 font-sans transition-colors ${
            urgency > 0.7 ? "text-red-400" : "text-slate-500"
          }`}
        >
          SEQUENCE
        </div>
        <div
          className={`text-5xl md:text-7xl font-sans font-black tracking-wider uppercase transition-all duration-300 ${
            urgency > 0.7
              ? "text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)] scale-110"
              : "text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
          }`}
        >
          {letters}
        </div>
      </div>
    </div>
  );
};

const PlayerAvatar = ({ player, isCurrentTurn, totalPlayers, index }) => {
  const angle = (360 / totalPlayers) * index - 90;
  const radius = 180;
  return (
    <div
      className={`
        absolute transition-all duration-500 ease-out
        hidden lg:flex flex-col items-center justify-center w-28
        ${isCurrentTurn ? "z-20 scale-110" : "z-10 scale-90 opacity-60"}
      `}
      style={{
        transform: `rotate(${angle}deg) translate(${radius}px) rotate(${-angle}deg)`,
      }}
    >
      <div
        className={`
        relative w-14 h-14 rounded-full border-2 flex items-center justify-center
        ${
          isCurrentTurn
            ? "border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.4)] bg-slate-900"
            : "border-slate-700 bg-slate-950"
        }
        ${player.lives <= 0 ? "grayscale opacity-40" : ""}
        transition-all duration-300
      `}
      >
        <span className="text-xl font-bold font-sans text-cyan-100 uppercase">
          {player.name.substring(0, 2)}
        </span>
        {player.delta && (
          <div className="absolute -top-10 text-emerald-400 font-sans font-bold text-lg animate-bounce whitespace-nowrap drop-shadow-[0_0_5px_rgba(52,211,153,0.8)]">
            +{player.delta}
          </div>
        )}
      </div>
      <div
        className={`mt-2 text-center px-3 py-1 rounded-sm border transition-all font-sans ${
          isCurrentTurn
            ? "bg-slate-900/90 border-cyan-500/50 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="font-bold text-xs truncate max-w-[100px] text-slate-300">
          {player.name}
        </div>
        <div className="flex gap-1 justify-center mt-1">
          {[...Array(INITIAL_LIVES)].map((_, i) => (
            <LucideHeart
              key={i}
              size={10}
              className={`transition-all duration-300 ${
                i < player.lives
                  ? "fill-red-500 text-red-500 scale-100 drop-shadow-[0_0_3px_rgba(239,68,68,0.8)]"
                  : "text-slate-800 fill-slate-800 scale-75"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const MobilePlayerCard = ({ player, isCurrentTurn }) => (
  <div
    className={`
    flex items-center justify-between p-3 rounded-md mb-2 border-l-2 transition-all duration-300 flex-shrink-0 font-sans
    ${
      isCurrentTurn
        ? "bg-slate-800 border-cyan-500 shadow-lg translate-x-1"
        : "bg-slate-900/50 border-transparent"
    }
    ${player.lives <= 0 ? "opacity-50 grayscale" : ""}
  `}
  >
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs uppercase text-cyan-400">
        {player.name.substring(0, 2)}
      </div>
      <div>
        <div className="font-bold text-sm text-slate-200">{player.name}</div>
        <div className="text-xs text-slate-500">{player.score} PTS</div>
      </div>
    </div>
    <div className="flex gap-0.5">
      {[...Array(player.lives)].map((_, i) => (
        <LucideHeart
          key={i}
          size={14}
          className={`transition-colors ${
            i < player.lives
              ? "fill-red-500 text-red-500"
              : "text-slate-800 fill-slate-800"
          }`}
        />
      ))}
    </div>
  </div>
);

// --- New Rules Overlay Component ---
const RulesOverlay = ({ onClose }) => {
  const rules = [
    {
      title: "THE OBJECTIVE",
      icon: <LucideTerminal className="w-8 h-8 text-cyan-400" />,
      desc: "Type a valid English word containing the syllable shown in the center.",
    },
    {
      title: "TIME CRITICAL",
      icon: <LucideTimer className="w-8 h-8 text-yellow-400" />,
      desc: "You have 10 seconds per turn. Hesitation leads to detonation.",
    },
    {
      title: "SURVIVAL",
      icon: <LucideSkull className="w-8 h-8 text-red-500" />,
      desc: "Start with 5 lives. Lose a life if the timer hits zero. Last agent standing wins.",
    },
    {
      title: "MULTIPLAYER",
      icon: <LucideUsers className="w-8 h-8 text-emerald-400" />,
      desc: "Play solo to practice or join a party. Turns rotate clockwise.",
    },
  ];

  return (
    <div
      className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border border-slate-700 p-8 rounded-sm max-w-4xl w-full shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
        >
          <LucideX size={24} />
        </button>

        <h2 className="text-3xl font-black text-white font-sans tracking-tighter mb-8 text-center border-b border-slate-800 pb-4">
          MISSION PROTOCOLS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rules.map((rule, idx) => (
            <div
              key={idx}
              className="bg-slate-950/50 border border-slate-800 p-6 rounded-sm hover:border-cyan-500/50 transition-all group hover:scale-[1.02] cursor-default"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-900 rounded-sm group-hover:bg-slate-800 transition-colors shadow-lg">
                  {rule.icon}
                </div>
                <div>
                  <h3 className="font-bold text-cyan-400 font-sans tracking-wider mb-2 text-sm">
                    {rule.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {rule.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onClose}
            className="bg-cyan-600 hover:bg-cyan-500 text-black px-8 py-3 rounded-sm font-bold active:scale-95 transition-all font-sans uppercase text-sm tracking-widest shadow-[0_0_20px_rgba(8,145,178,0.3)]"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Layout Wrapper ---
const GameContainer = ({ children }) => (
  <div className="min-h-screen bg-black text-slate-200 flex items-center justify-center p-0 md:p-6 lg:p-8 font-sans">
    <div
      className="fixed inset-0 pointer-events-none opacity-20"
      style={{
        backgroundImage:
          "linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    ></div>

    <div className="w-full max-w-6xl h-[100dvh] md:h-[850px] md:max-h-[90vh] bg-slate-950/80 backdrop-blur-md md:rounded-sm shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col relative border border-slate-800 z-10">
      {children}
    </div>
  </div>
);

// --- Main Application ---

export default function App() {
  const [user, setUser] = useState(null);
  const [roomCode, setRoomCode] = useState("");
  const [gameState, setGameState] = useState("menu");
  const [roomData, setRoomData] = useState(null);
  const [players, setPlayers] = useState([]);
  const [inputWord, setInputWord] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [localTimer, setLocalTimer] = useState(10);
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  const [isExploding, setIsExploding] = useState(false);
  const [showRules, setShowRules] = useState(false); // Rules Overlay State

  const inputRef = useRef(null);
  const chatEndRef = useRef(null);

  // --- Auth & Setup ---
  useEffect(() => {
    const initAuth = async () => {
      if (typeof __initial_auth_token !== "undefined" && __initial_auth_token) {
        await signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await signInAnonymously(auth);
      }
    };
    initAuth();
    return onAuthStateChanged(auth, setUser);
  }, []);

  // --- Firestore Listeners ---
  useEffect(() => {
    if (!roomCode || !user) return;

    const roomUnsub = onSnapshot(
      doc(
        db,
        "artifacts",
        appId,
        "public",
        "data",
        "rooms",
        `room_${roomCode}`
      ),
      (doc) => {
        if (doc.exists()) {
          const data = doc.data();
          setRoomData(data);
          if (data.status === "playing" && gameState === "lobby") {
            setIsLoading(false);
            playSound("start");
            setGameState("playing");
          }
          if (data.status === "gameover") {
            if (gameState !== "gameover") playSound("gameover");
            setGameState("gameover");
          }
        }
      },
      (error) => console.error("Room sync error", error)
    );

    const playersUnsub = onSnapshot(
      collection(
        db,
        "artifacts",
        appId,
        "public",
        "data",
        `room_${roomCode}_players`
      ),
      (snapshot) => {
        const pList = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        pList.sort((a, b) => a.joinedAt?.toMillis() - b.joinedAt?.toMillis());
        setPlayers(pList);
      },
      (error) => console.error("Players sync error", error)
    );

    const chatUnsub = onSnapshot(
      collection(
        db,
        "artifacts",
        appId,
        "public",
        "data",
        `room_${roomCode}_chat`
      ),
      (snapshot) => {
        const mList = snapshot.docs.map((d) => d.data());
        mList.sort((a, b) => a.timestamp?.toMillis() - b.timestamp?.toMillis());
        setMessages(mList);
      },
      (error) => console.error("Chat sync error", error)
    );

    return () => {
      roomUnsub();
      playersUnsub();
      chatUnsub();
    };
  }, [roomCode, user, gameState]);

  // --- Game Logic ---
  useEffect(() => {
    if (inputWord) setFeedback(null);
  }, [inputWord]);

  useEffect(() => {
    if (gameState !== "playing" || !roomData) return;

    if (roomData.isPaused) {
      setLocalTimer(roomData.timeRemaining || 0);
      return;
    }

    if (roomData.syllable && isExploding) {
      setIsExploding(false);
    }

    const isMyTurn = players[roomData.currentTurn]?.id === user.uid;

    if (
      isMyTurn &&
      inputRef.current &&
      document.activeElement !== inputRef.current
    ) {
      inputRef.current.focus({ preventScroll: true });
    }

    let interval;
    const calculateTime = () =>
      roomData.turnEndTime
        ? Math.ceil((roomData.turnEndTime.toMillis() - Date.now()) / 1000)
        : 0;

    const updateTimer = () => {
      const remaining = calculateTime();
      setLocalTimer(Math.max(0, remaining));

      if (remaining <= 0 && !isExploding) {
        setIsExploding(true);
        if (isMyTurn) handleTimeUp();
      }
    };

    updateTimer();
    interval = setInterval(updateTimer, 500);

    return () => clearInterval(interval);
  }, [roomData?.currentTurn, roomData?.turnEndTime, roomData?.isPaused]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const generateRoomCode = () =>
    Math.random().toString(36).substring(2, 8).toUpperCase();

  const handleCopyCode = () => {
    const textArea = document.createElement("textarea");
    textArea.value = roomCode;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand("copy");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Fallback copy failed", err);
    }
    document.body.removeChild(textArea);
  };

  const handleExit = () => {
    setGameState("menu");
    setRoomCode("");
    setPlayers([]);
  };

  const togglePause = async () => {
    if (!roomData) return;

    if (roomData.isPaused) {
      const remainingSeconds = roomData.timeRemaining || 10;
      const newEndTime = new Date(Date.now() + remainingSeconds * 1000);
      await updateDoc(
        doc(
          db,
          "artifacts",
          appId,
          "public",
          "data",
          "rooms",
          `room_${roomCode}`
        ),
        {
          isPaused: false,
          turnEndTime: newEndTime,
        }
      );
    } else {
      const remaining = Math.max(
        0,
        Math.ceil((roomData.turnEndTime.toMillis() - Date.now()) / 1000)
      );
      await updateDoc(
        doc(
          db,
          "artifacts",
          appId,
          "public",
          "data",
          "rooms",
          `room_${roomCode}`
        ),
        {
          isPaused: true,
          timeRemaining: remaining,
        }
      );
    }
  };

  const createGameSetup = async (code, isHost) => {
    const codeUpper = code.toUpperCase();
    if (isHost) {
      await setDoc(
        doc(
          db,
          "artifacts",
          appId,
          "public",
          "data",
          "rooms",
          `room_${codeUpper}`
        ),
        {
          status: "lobby",
          hostId: user.uid,
          currentTurn: 0,
          syllable: "",
          round: 1,
          isPaused: false,
          createdAt: serverTimestamp(),
        }
      );
    }
    await setDoc(
      doc(
        db,
        "artifacts",
        appId,
        "public",
        "data",
        `room_${codeUpper}_players`,
        user.uid
      ),
      {
        name: name.trim(),
        lives: INITIAL_LIVES,
        score: 0,
        joinedAt: serverTimestamp(),
        isAlive: true,
      }
    );
    return codeUpper;
  };

  const startSinglePlayer = async () => {
    if (!name.trim()) return alert("Please enter a name");
    setIsLoading(true);
    const code = generateRoomCode();
    await createGameSetup(code, true);

    const firstSyllable =
      SYLLABLES[Math.floor(Math.random() * SYLLABLES.length)];
    const turnEndTime = new Date(Date.now() + TURN_DURATION * 1000);

    await updateDoc(
      doc(db, "artifacts", appId, "public", "data", "rooms", `room_${code}`),
      {
        status: "playing",
        syllable: firstSyllable,
        turnEndTime: turnEndTime,
        currentTurn: 0,
      }
    );

    setRoomCode(code);
    playSound("start");
    setGameState("playing");
    setIsLoading(false);
  };

  const joinMultiplayer = async (code = null, isHost = false) => {
    if (!name.trim()) return alert("Please enter a name");
    if (!isHost && !code) return alert("Please enter a room code");
    setIsLoading(true);

    const finalCode = code || generateRoomCode();
    await createGameSetup(finalCode, isHost);

    setRoomCode(finalCode);
    setGameState("lobby");
    setIsLoading(false);
  };

  const startGame = async () => {
    if (players.length < 1) return;
    setIsLoading(true);
    playSound("start");
    const firstSyllable =
      SYLLABLES[Math.floor(Math.random() * SYLLABLES.length)];
    const turnEndTime = new Date(Date.now() + TURN_DURATION * 1000);

    await updateDoc(
      doc(
        db,
        "artifacts",
        appId,
        "public",
        "data",
        "rooms",
        `room_${roomCode}`
      ),
      {
        status: "playing",
        syllable: firstSyllable,
        turnEndTime: turnEndTime,
        currentTurn: 0,
        isPaused: false,
      }
    );
  };

  const nextTurn = async (prevIdx, playerLostLife = false) => {
    let nextIndex = (prevIdx + 1) % players.length;
    let attempts = 0;
    while (!players[nextIndex].isAlive && attempts < players.length) {
      nextIndex = (nextIndex + 1) % players.length;
      attempts++;
    }

    const alivePlayers = players.filter((p) => p.isAlive);
    const gameOver =
      alivePlayers.length === 0 ||
      (players.length > 1 && alivePlayers.length === 1 && playerLostLife) ||
      (players.length === 1 && playerLostLife);

    const roomRef = doc(
      db,
      "artifacts",
      appId,
      "public",
      "data",
      "rooms",
      `room_${roomCode}`
    );
    if (gameOver) {
      await updateDoc(roomRef, { status: "gameover" });
    } else {
      const nextSyllable =
        SYLLABLES[Math.floor(Math.random() * SYLLABLES.length)];
      const turnEndTime = new Date(Date.now() + TURN_DURATION * 1000);
      await updateDoc(roomRef, {
        currentTurn: nextIndex,
        syllable: nextSyllable,
        turnEndTime: turnEndTime,
      });
      setIsExploding(false);
    }
  };

  const handleTimeUp = async () => {
    const myIndex = players.findIndex((p) => p.id === user.uid);
    if (myIndex === -1) return;

    const newLives = players[myIndex].lives - 1;
    await updateDoc(
      doc(
        db,
        "artifacts",
        appId,
        "public",
        "data",
        `room_${roomCode}_players`,
        user.uid
      ),
      {
        lives: newLives,
        isAlive: newLives > 0,
      }
    );
    addChatMessage("System", `${players[myIndex].name} lost a life! 💔`);
    nextTurn(myIndex, newLives <= 0);
  };

  const submitWord = async (e) => {
    e.preventDefault();
    if (gameState !== "playing" || isVerifying || roomData.isPaused) return;

    const cleanInput = inputWord.toLowerCase().trim();
    if (!cleanInput) return;

    setInputWord("");
    inputRef.current?.focus();

    if (!cleanInput.includes(roomData.syllable)) {
      setFeedback(`Must contain '${roomData.syllable.toUpperCase()}'`);
      playSound("wrong");
      setTimeout(() => inputRef.current?.focus(), 10);
      setTimeout(() => setFeedback(null), 2000);
      return;
    }

    let isValid = WORD_LIST.has(cleanInput);
    if (!isValid) {
      setIsVerifying(true);
      try {
        const res = await fetch(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${cleanInput}`
        );
        isValid = res.ok;
      } catch (err) {
        console.error("Dictionary API Error:", err);
        isValid = false;
      }
      setIsVerifying(false);
      setTimeout(() => inputRef.current?.focus(), 10);
    }

    if (!isValid) {
      setFeedback(`"${cleanInput}" is not a valid word`);
      playSound("wrong");
      setTimeout(() => inputRef.current?.focus(), 10);
      setTimeout(() => setFeedback(null), 2000);
      return;
    }

    playSound("correct");
    const timeBonus = localTimer * 10;
    const points = 10 + timeBonus;

    await updateDoc(
      doc(
        db,
        "artifacts",
        appId,
        "public",
        "data",
        `room_${roomCode}_players`,
        user.uid
      ),
      {
        score: increment(points),
        delta: points,
      }
    );

    setFeedback(null);
    nextTurn(players.findIndex((p) => p.id === user.uid));
  };

  const addChatMessage = async (sender, text) => {
    await setDoc(
      doc(
        collection(
          db,
          "artifacts",
          appId,
          "public",
          "data",
          `room_${roomCode}_chat`
        )
      ),
      {
        sender,
        text,
        timestamp: serverTimestamp(),
      }
    );
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    addChatMessage(name, chatInput);
    setChatInput("");
  };

  // --- Render Helpers ---

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-cyan-400 font-sans animate-pulse">
        Initializing System...
      </div>
    );

  // --- MENU ---
  if (gameState === "menu") {
    return (
      <GameContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
          {showRules && <RulesOverlay onClose={() => setShowRules(false)} />}

          <div className="w-full max-w-sm space-y-8 text-center">
            <div>
              <div className="inline-flex items-center justify-center p-4 bg-slate-900 border border-cyan-500/50 rounded-full mb-6 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <LucideBomb className="text-cyan-400 w-10 h-10" />
              </div>
              <h1 className="text-5xl font-black text-cyan-400 tracking-tighter mb-2 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                WORD<span className="text-white">BOMB</span>
              </h1>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs font-sans">
                The Time is Ticking...
              </p>
            </div>

            <div className="space-y-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-sm px-4 py-3 focus:border-cyan-500 outline-none text-cyan-100 font-bold text-center placeholder-slate-600 transition-all font-sans"
                placeholder="ENTER ALIAS"
              />

              <button
                onClick={startSinglePlayer}
                disabled={isLoading}
                className="w-full group relative overflow-hidden bg-cyan-600 text-black p-4 rounded-sm font-bold active:scale-95 transition-all flex items-center justify-center gap-2 hover:bg-cyan-400"
              >
                <span className="relative flex items-center gap-2 font-sans uppercase tracking-wide">
                  {isLoading ? (
                    <LucideLoader className="animate-spin w-5 h-5" />
                  ) : (
                    <LucideTerminal className="w-5 h-5" />
                  )}
                  Initialize Practice
                </span>
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-widest my-4">
                <span className="h-px bg-slate-800 flex-1" />
                <span>Multiplayer Uplink</span>
                <span className="h-px bg-slate-800 flex-1" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => joinMultiplayer(null, true)}
                  disabled={isLoading}
                  className="bg-slate-900 border border-slate-700 hover:border-cyan-500 hover:text-cyan-400 p-3 rounded-sm font-bold text-slate-400 active:scale-95 transition-all text-xs font-sans flex flex-col items-center gap-2"
                >
                  <LucideUsers size={20} className="mb-1" />
                  CREATE PARTY
                </button>
                <div className="relative">
                  <input
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value)}
                    placeholder="ACCESS CODE"
                    className="w-full h-full bg-slate-900 border border-slate-700 rounded-sm text-center uppercase font-sans text-xs font-bold tracking-widest focus:border-cyan-500 outline-none text-white"
                  />
                  {roomCode && (
                    <button
                      onClick={() => joinMultiplayer(roomCode)}
                      disabled={isLoading}
                      className="absolute right-1 top-1 bottom-1 bg-cyan-600 hover:bg-cyan-500 px-3 rounded-sm text-black font-bold text-xs shadow-sm transition-all"
                    >
                      JOIN
                    </button>
                  )}
                </div>
              </div>

              <button
                onClick={() => setShowRules(true)}
                className="w-full border border-slate-800 hover:bg-slate-900 hover:text-white text-slate-500 p-3 rounded-sm font-bold active:scale-95 transition-all text-xs font-sans flex items-center justify-center gap-2 uppercase tracking-widest mt-4"
              >
                <LucideBookOpen size={16} />
                Mission Protocols
              </button>
            </div>
          </div>
        </div>
      </GameContainer>
    );
  }

  // --- LOBBY ---
  if (gameState === "lobby") {
    return (
      <GameContainer>
        <div className="flex-1 flex flex-col p-6 md:p-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-slate-800 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
                <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest font-sans">
                  Status: Online
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-900 border border-cyan-500/30 rounded-lg shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                  <LucideBomb className="w-6 h-6 text-cyan-400" />
                </div>
                <h2 className="text-3xl font-black text-white tracking-tight font-sans">
                  MISSION CONTROL
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <button
                onClick={handleCopyCode}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500 px-4 py-3 rounded-sm transition-all group"
              >
                <span className="font-sans text-lg text-cyan-400 font-bold tracking-[0.2em] shadow-cyan-500/20">
                  {roomCode}
                </span>
                {copied ? (
                  <LucideCheck size={16} className="text-emerald-500" />
                ) : (
                  <LucideCopy
                    size={16}
                    className="text-slate-500 group-hover:text-cyan-400"
                  />
                )}
              </button>
              {players[0]?.id === user.uid && (
                <button
                  onClick={startGame}
                  disabled={isLoading}
                  className="flex-1 md:flex-none bg-emerald-600 text-black hover:bg-emerald-500 px-6 py-3 rounded-sm font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 active:scale-95 transition-all font-sans uppercase"
                >
                  {isLoading ? (
                    <LucideLoader className="animate-spin w-5 h-5" />
                  ) : (
                    <LucidePlay className="w-5 h-5" />
                  )}
                  DEPLOY
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 overflow-y-auto content-start">
            {players.map((p, idx) => (
              <div
                key={p.id}
                className="bg-slate-900/50 border border-slate-700 p-4 rounded-sm flex flex-col items-center gap-3 animate-in zoom-in duration-300 backdrop-blur-sm"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center font-bold text-2xl text-cyan-400 font-sans">
                    {p.name.substring(0, 2).toUpperCase()}
                  </div>
                  {p.id === roomData?.hostId && (
                    <div className="absolute -top-1 -right-1 bg-yellow-500 text-black p-1 rounded-full shadow-lg">
                      <LucideCrown size={12} fill="currentColor" />
                    </div>
                  )}
                </div>
                <span className="font-bold text-slate-300 truncate max-w-full font-sans">
                  {p.name}
                </span>
              </div>
            ))}
            {[...Array(Math.max(0, 8 - players.length))].map((_, i) => (
              <div
                key={`empty-${i}`}
                className="border border-dashed border-slate-800 p-4 rounded-sm flex flex-col items-center justify-center text-slate-700 gap-2 min-h-[140px]"
              >
                <LucideUsers className="opacity-20 w-8 h-8" />
                <span className="text-[10px] font-bold uppercase tracking-wider font-sans">
                  Open Slot
                </span>
              </div>
            ))}
          </div>
        </div>
      </GameContainer>
    );
  }

  // --- GAME OVER ---
  if (gameState === "gameover") {
    const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
    return (
      <GameContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-8 animate-in zoom-in duration-500 text-center">
          <div className="inline-flex p-4 bg-yellow-500/10 border border-yellow-500/50 rounded-full mb-6">
            <LucideTrophy className="w-12 h-12 text-yellow-500 animate-bounce" />
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-white mb-2 font-sans tracking-tighter">
            MISSION COMPLETE
          </h1>
          <p className="text-lg text-slate-400 mb-8 font-sans">
            Top Agent:{" "}
            <span className="text-cyan-400 font-bold">
              {sortedPlayers[0]?.name}
            </span>
          </p>

          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-sm overflow-hidden mb-8">
            <div className="max-h-60 overflow-y-auto">
              {sortedPlayers.map((p, idx) => (
                <div
                  key={p.id}
                  className="flex justify-between items-center p-4 border-b border-slate-800 last:border-0 hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-sans font-bold text-sm w-6 h-6 flex items-center justify-center rounded-sm ${
                        idx === 0
                          ? "bg-yellow-500 text-black"
                          : "bg-slate-800 text-slate-500"
                      }`}
                    >
                      #{idx + 1}
                    </span>
                    <span className="font-bold text-slate-300 font-sans">
                      {p.name}
                    </span>
                  </div>
                  <span className="font-sans font-bold text-cyan-400">
                    {p.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              setGameState("menu");
              setRoomCode("");
              setPlayers([]);
            }}
            className="bg-slate-800 text-white border border-slate-600 hover:border-white hover:bg-slate-700 px-8 py-3 rounded-sm font-bold active:scale-95 transition-all font-sans uppercase"
          >
            Return to Base
          </button>
        </div>
      </GameContainer>
    );
  }

  // --- PLAYING ---
  const isMyTurn = players[roomData?.currentTurn]?.id === user.uid;
  const isPaused = roomData?.isPaused;

  return (
    <GameContainer>
      <div className="flex flex-1 flex-col lg:flex-row overflow-hidden relative">
        {/* Paused Overlay */}
        {isPaused && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300">
            <div className="text-center">
              <LucidePause className="w-16 h-16 text-cyan-400 mx-auto mb-4 animate-pulse" />
              <h2 className="text-4xl font-black text-white font-sans tracking-widest">
                SYSTEM PAUSED
              </h2>
              <p className="text-slate-400 mt-2 font-sans">
                Awaiting resume command...
              </p>
            </div>
          </div>
        )}

        {/* Game Board */}
        <div className="flex-1 relative flex flex-col bg-slate-950/50">
          {/* Header */}
          <div className="absolute top-0 left-0 right-0 p-4 md:p-6 flex justify-between items-center z-30 pointer-events-none">
            <div className="flex items-center gap-2">
              <button
                onClick={handleExit}
                className="bg-red-900/20 hover:bg-red-900/40 border border-red-900/50 text-red-400 p-2 rounded-sm pointer-events-auto transition-all active:scale-95"
                title="Abort Mission"
              >
                <LucideLogOut size={20} />
              </button>
              <div className="bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-sm border border-slate-700 pointer-events-auto">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-sans">
                  Round
                </div>
                <div className="text-xl font-black text-white font-sans">
                  {roomData?.round || 1}
                </div>
              </div>
            </div>

            {/* Central Logo (New) */}
            <div className="absolute left-1/2 -translate-x-1/2 top-6 hidden md:flex items-center gap-2 pointer-events-auto opacity-50 hover:opacity-100 transition-opacity">
              <LucideBomb className="w-5 h-5 text-cyan-400" />
              <span className="font-black text-slate-500 text-xs tracking-[0.2em] font-sans">
                WORD BOMB
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Only Host can pause */}
              {players[0]?.id === user.uid && (
                <button
                  onClick={togglePause}
                  className="bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-cyan-400 p-2 rounded-sm pointer-events-auto transition-all active:scale-95"
                >
                  {isPaused ? (
                    <LucidePlay size={20} />
                  ) : (
                    <LucidePause size={20} />
                  )}
                </button>
              )}
              <div
                className={`bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-sm border pointer-events-auto flex items-center gap-3 transition-all ${
                  localTimer < 4
                    ? "border-red-500 bg-red-900/20"
                    : "border-slate-700"
                }`}
              >
                <LucideTimer
                  className={`w-5 h-5 ${
                    localTimer < 4
                      ? "text-red-500 animate-spin"
                      : "text-slate-500"
                  }`}
                />
                <div
                  className={`text-2xl font-black font-sans tabular-nums ${
                    localTimer < 4 ? "text-red-500" : "text-white"
                  }`}
                >
                  {localTimer.toString().padStart(2, "0")}
                </div>
              </div>
            </div>
          </div>

          {/* Central Play Area */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden">
            {/* Tech Grid Lines in BG */}
            <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
              <div className="w-[80%] h-px bg-cyan-500/50 absolute top-1/2"></div>
              <div className="h-[80%] w-px bg-cyan-500/50 absolute left-1/2"></div>
              <div className="w-[400px] h-[400px] border border-cyan-500/20 rounded-full absolute"></div>
              <div className="w-[600px] h-[600px] border border-dashed border-slate-700 rounded-full absolute animate-[spin_60s_linear_infinite]"></div>
            </div>

            <div
              className={`
                    relative z-20 flex flex-col items-center justify-center w-64 h-64 md:w-80 md:h-80 transition-all duration-300
                    ${isMyTurn ? "scale-105" : "scale-100 opacity-90"}
                `}
            >
              <CyberOrb
                letters={roomData?.syllable}
                isExploding={isExploding}
                isPaused={isPaused}
                localTimer={localTimer}
              />

              {!isExploding && (
                <div className="absolute -bottom-16 md:-bottom-20 w-64 md:w-80 px-4">
                  <form
                    onSubmit={submitWord}
                    className={`transition-all duration-300 relative ${
                      isMyTurn && !isPaused
                        ? "opacity-100 translate-y-0"
                        : "opacity-40 translate-y-4 pointer-events-none"
                    }`}
                  >
                    {feedback && (
                      <div className="absolute -top-14 left-0 right-0 flex justify-center z-50">
                        <div className="bg-red-500 text-black font-sans text-xs font-bold px-3 py-1.5 rounded-sm shadow-[0_0_15px_rgba(239,68,68,0.5)] flex items-center gap-1 animate-bounce uppercase">
                          <LucideAlertCircle size={12} /> {feedback}
                        </div>
                      </div>
                    )}
                    <div className="relative">
                      <input
                        ref={inputRef}
                        value={inputWord}
                        onChange={(e) => setInputWord(e.target.value)}
                        disabled={!isMyTurn || isVerifying || isPaused}
                        placeholder={isMyTurn ? "INPUT CODE..." : "STANDBY..."}
                        className={`w-full text-center p-3 md:p-4 rounded-sm shadow-xl border-2 outline-none font-bold text-lg md:text-xl uppercase tracking-wider transition-all font-sans
                                        ${
                                          feedback
                                            ? "border-red-500 bg-red-950/50 text-red-400 shake"
                                            : isMyTurn
                                            ? "border-cyan-400 bg-slate-900 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.1)]"
                                            : "border-slate-800 bg-slate-950 text-slate-600"
                                        }
                                    `}
                        autoFocus
                        autoComplete="off"
                      />
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Desktop Circle Avatars */}
            <div className="hidden lg:block absolute inset-0 pointer-events-none">
              <div className="relative w-full h-full flex items-center justify-center">
                {players.map((p, i) => (
                  <PlayerAvatar
                    key={p.id}
                    player={p}
                    isCurrentTurn={i === roomData?.currentTurn}
                    totalPlayers={players.length}
                    index={i}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Player List (Bottom) */}
          <div className="lg:hidden bg-slate-900 border-t border-slate-800 h-32 md:h-40 overflow-y-auto p-4 z-20">
            <div className="flex gap-2 overflow-x-auto pb-2 snap-x">
              {players.map((p, i) => (
                <MobilePlayerCard
                  key={p.id}
                  player={p}
                  isCurrentTurn={i === roomData?.currentTurn}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Chat (Desktop Only) */}
        <div
          className={`
            hidden lg:flex flex-col w-80 bg-slate-900 border-l border-slate-800 shadow-2xl z-30 font-sans
        `}
        >
          <div className="p-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between font-bold text-slate-400 tracking-wide text-xs">
            <div className="flex items-center gap-2">
              <LucideGlobe size={14} className="text-cyan-500" />
              COMMS LINK
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-black/20">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.sender === name ? "items-end" : "items-start"
                } animate-in slide-in-from-bottom-2 fade-in duration-300`}
              >
                <span className="text-[9px] font-bold text-slate-500 mb-1 uppercase tracking-wide px-1">
                  {msg.sender}
                </span>
                <div
                  className={`px-3 py-2 rounded-sm text-xs font-medium max-w-[90%] border ${
                    msg.sender === "System"
                      ? "bg-red-900/20 border-red-900 text-red-400 w-full text-center"
                      : msg.sender === name
                      ? "bg-cyan-900/20 border-cyan-700 text-cyan-100"
                      : "bg-slate-800 border-slate-700 text-slate-300"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={handleSendChat}
            className="p-3 border-t border-slate-800 bg-slate-900 flex gap-2"
          >
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-700 rounded-sm px-3 py-2 text-xs font-medium focus:border-cyan-500 focus:outline-none transition-all text-white placeholder-slate-600"
              placeholder="TRANSMIT..."
            />
            <button
              type="submit"
              className="bg-slate-800 hover:bg-cyan-600 hover:text-black text-cyan-400 border border-slate-700 rounded-sm w-10 flex items-center justify-center transition-all active:scale-95"
            >
              <LucideSend size={14} />
            </button>
          </form>
        </div>
      </div>
    </GameContainer>
  );
}
