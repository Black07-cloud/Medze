import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Send,
  Trash2,
  User,
  Sparkles,
  AlertCircle,
  Mic,
  MicOff,
  Check,
} from "lucide-react";

import MainLayout from "../../components/layout/MainLayout";

/* =========================================================
   50 PREDEFINED HEALTH Q&A
   Categories are intentionally hidden from the UI.
========================================================= */

const QA_DATA = [
  // ================= GENERAL HEALTH =================
  {
    category: "General Health",
    question: "How much water should I drink daily?",
    keywords: ["water", "drink", "hydration", "daily", "dehydration"],
    answer:
      "Most adults need roughly 2–3 liters of fluids per day, but needs vary with body size, activity, climate, and health conditions. Drink regularly and more when exercising or in hot weather.",
  },
  {
    category: "General Health",
    question: "Why is sleep important?",
    keywords: ["sleep", "sleeping", "rest", "insomnia"],
    answer:
      "Good sleep supports memory, concentration, mood, immunity, and physical recovery. Most adults generally need around 7–9 hours of sleep each night.",
  },
  {
    category: "General Health",
    question: "What is a healthy diet?",
    keywords: ["healthy diet", "diet", "food", "nutrition", "eat healthy"],
    answer:
      "A healthy diet usually includes vegetables, fruits, whole grains, pulses, protein sources, healthy fats, and adequate fluids. Limit highly processed foods, excess sugar, and excess salt.",
  },
  {
    category: "General Health",
    question: "How much exercise should I do?",
    keywords: ["exercise", "workout", "physical activity", "fitness"],
    answer:
      "Adults generally benefit from at least 150 minutes of moderate aerobic activity per week, along with muscle-strengthening activities on 2 or more days.",
  },
  {
    category: "General Health",
    question: "How can I improve my immunity?",
    keywords: ["immunity", "immune system", "immune", "immunity improve"],
    answer:
      "Support your immune system through adequate sleep, balanced nutrition, regular physical activity, stress management, good hygiene, and recommended vaccinations.",
  },
  {
    category: "General Health",
    question: "How can I gain weight naturally?",
    keywords: ["gain weight", "weight gain", "increase weight", "underweight"],
    answer:
      "Try adding nutritious calorie-dense foods such as nuts, seeds, dairy, eggs, pulses, whole grains, and healthy oils. Strength training can also help build muscle. If you are unexpectedly losing weight, consult a healthcare professional.",
  },
  {
    category: "General Health",
    question: "How can I lose weight safely?",
    keywords: ["lose weight", "weight loss", "reduce weight", "fat loss"],
    answer:
      "Safe weight loss usually involves a sustainable calorie deficit, balanced nutrition, regular physical activity, adequate sleep, and realistic goals. Avoid extreme diets or rapid weight-loss methods.",
  },
  {
    category: "General Health",
    question: "Is breakfast important?",
    keywords: ["breakfast", "morning food", "morning meal"],
    answer:
      "Breakfast can be useful for some people, especially when it helps them maintain balanced nutrition and energy. There is no single breakfast pattern that works for everyone.",
  },
  {
    category: "General Health",
    question: "How can I reduce stress?",
    keywords: ["stress", "stress reduction", "relax", "anxiety"],
    answer:
      "Regular exercise, adequate sleep, breathing exercises, relaxation techniques, time outdoors, and talking with trusted people can help manage stress. Persistent or severe distress deserves professional support.",
  },
  {
    category: "General Health",
    question: "How often should I have a health checkup?",
    keywords: ["checkup", "health check", "medical checkup", "screening"],
    answer:
      "Checkup frequency depends on your age, health history, risk factors, and existing conditions. A healthcare professional can recommend appropriate screenings and follow-ups for you.",
  },

  // ================= DISEASES =================
  {
    category: "Diseases",
    question: "What is diabetes?",
    keywords: ["diabetes", "blood sugar", "sugar disease"],
    answer:
      "Diabetes is a condition in which blood glucose levels become too high because the body does not produce enough insulin, does not use insulin effectively, or both.",
  },
  {
    category: "Diseases",
    question: "What is high blood pressure?",
    keywords: ["blood pressure", "high bp", "hypertension", "bp"],
    answer:
      "High blood pressure, or hypertension, means blood pressure remains higher than the recommended range over time. It can increase the risk of heart disease, stroke, and kidney problems.",
  },
  {
    category: "Diseases",
    question: "What is anemia?",
    keywords: ["anemia", "anaemia", "low hemoglobin", "hemoglobin"],
    answer:
      "Anemia occurs when the blood does not have enough healthy red blood cells or hemoglobin to carry oxygen effectively. Iron deficiency is one common cause, but there are several others.",
  },
  {
    category: "Diseases",
    question: "What is asthma?",
    keywords: ["asthma", "breathing disease", "wheezing"],
    answer:
      "Asthma is a chronic condition involving inflammation and narrowing of the airways, which can cause symptoms such as wheezing, coughing, chest tightness, and shortness of breath.",
  },
  {
    category: "Diseases",
    question: "What is dengue?",
    keywords: ["dengue", "dengue fever", "mosquito fever"],
    answer:
      "Dengue is a viral infection transmitted mainly by infected Aedes mosquitoes. Fever, headache, body aches, nausea, and rash can occur. Severe symptoms require urgent medical evaluation.",
  },
  {
    category: "Diseases",
    question: "What is malaria?",
    keywords: ["malaria", "mosquito malaria", "malarial fever"],
    answer:
      "Malaria is a mosquito-borne infection caused by Plasmodium parasites. Fever, chills, sweating, headache, and weakness are common symptoms. Prompt medical testing and treatment are important.",
  },
  {
    category: "Diseases",
    question: "What is migraine?",
    keywords: ["migraine", "migraine headache", "severe headache"],
    answer:
      "Migraine is a neurological condition that can cause moderate to severe headache, often with nausea and sensitivity to light or sound. Symptoms can vary between people.",
  },
  {
    category: "Diseases",
    question: "What is a thyroid problem?",
    keywords: ["thyroid", "thyroid problem", "hypothyroid", "hyperthyroid"],
    answer:
      "Thyroid disorders occur when the thyroid gland produces too little or too much thyroid hormone. They can affect energy, weight, heart rate, temperature tolerance, and other body functions.",
  },
  {
    category: "Diseases",
    question: "What is fatty liver?",
    keywords: ["fatty liver", "liver fat", "liver disease"],
    answer:
      "Fatty liver means excess fat has accumulated in the liver. It can be associated with obesity, diabetes, metabolic problems, alcohol use, and other factors.",
  },
  {
    category: "Diseases",
    question: "What is COVID-19?",
    keywords: ["covid", "covid 19", "coronavirus"],
    answer:
      "COVID-19 is an infectious disease caused by the SARS-CoV-2 virus. Symptoms can range from mild respiratory symptoms to serious illness. Difficulty breathing or severe symptoms require medical attention.",
  },

  // ================= SYMPTOMS =================
  {
    category: "Symptoms Checker",
    question: "I have fever. What should I do?",
    keywords: ["fever", "temperature", "high temperature"],
    answer:
      "Rest, drink adequate fluids, and monitor your temperature. Seek medical care if the fever is severe, persistent, associated with confusion, difficulty breathing, severe dehydration, or other concerning symptoms.",
  },
  {
    category: "Symptoms Checker",
    question: "Why am I feeling dizzy?",
    keywords: ["dizzy", "dizziness", "giddy", "lightheaded"],
    answer:
      "Dizziness can have many causes, including dehydration, low blood pressure, low blood sugar, medication effects, or inner-ear problems. If it is severe, recurrent, or associated with weakness, fainting, chest pain, or difficulty speaking, seek urgent care.",
  },
  {
    category: "Symptoms Checker",
    question: "Why am I feeling tired all the time?",
    keywords: ["tired", "fatigue", "always tired", "weakness", "low energy"],
    answer:
      "Persistent fatigue can be related to poor sleep, stress, anemia, thyroid problems, infections, nutritional deficiencies, or other conditions. If it continues or affects daily life, consider a medical evaluation.",
  },
  {
    category: "Symptoms Checker",
    question: "I have a cough. What should I do?",
    keywords: ["cough", "coughing", "dry cough", "wet cough"],
    answer:
      "Rest, stay hydrated, and avoid smoke or other irritants. A cough lasting several weeks, or one accompanied by difficulty breathing, chest pain, coughing blood, or severe illness should be medically evaluated.",
  },
  {
    category: "Symptoms Checker",
    question: "I feel nauseous. What should I do?",
    keywords: ["nausea", "nauseous", "vomiting", "vomit"],
    answer:
      "Take small sips of fluid and try light foods when tolerated. Seek medical care if vomiting is persistent, you cannot keep fluids down, there is blood in vomit, severe abdominal pain, or signs of dehydration.",
  },
  {
    category: "Symptoms Checker",
    question: "I have stomach pain. What should I do?",
    keywords: ["stomach pain", "abdominal pain", "abdomen pain", "belly pain"],
    answer:
      "Mild stomach discomfort can have many causes. Rest and stay hydrated while monitoring symptoms. Severe or worsening pain, persistent vomiting, blood in stool, fainting, or a rigid abdomen needs urgent medical evaluation.",
  },
  {
    category: "Symptoms Checker",
    question: "I have a headache. What should I do?",
    keywords: ["headache", "head pain", "head ache"],
    answer:
      "Rest, drink enough fluids, and consider whether lack of sleep, stress, or skipped meals may be contributing. A sudden extremely severe headache, neurological symptoms, confusion, or loss of consciousness requires urgent medical attention.",
  },
  {
    category: "Symptoms Checker",
    question: "I have a sore throat. What should I do?",
    keywords: ["sore throat", "throat pain", "throat infection"],
    answer:
      "Warm fluids, adequate hydration, and rest may help. Seek medical advice if symptoms are severe, persistent, associated with difficulty breathing or swallowing, or accompanied by significant swelling.",
  },
  {
    category: "Symptoms Checker",
    question: "I have diarrhea. What should I do?",
    keywords: ["diarrhea", "loose motion", "loose stools", "watery stool"],
    answer:
      "The main priority is preventing dehydration. Drink fluids and consider oral rehydration solutions when appropriate. Seek medical care for severe dehydration, blood in stool, persistent symptoms, or severe abdominal pain.",
  },
  {
    category: "Symptoms Checker",
    question: "I am having difficulty breathing.",
    keywords: [
      "difficulty breathing",
      "shortness of breath",
      "breathing problem",
      "cannot breathe",
      "breathless",
    ],
    answer:
      "Difficulty breathing can be serious. If breathing difficulty is sudden, severe, or associated with chest pain, blue lips, confusion, fainting, or severe weakness, seek emergency medical help immediately.",
  },

  // ================= MEDICINES =================
  {
    category: "Medicine Recommendation",
    question: "What medicine can I take for a headache?",
    keywords: ["medicine headache", "headache medicine", "tablet headache"],
    answer:
      "The appropriate medicine depends on the cause of the headache and your health history. Common over-the-counter pain relievers may help some people, but check the label and consider advice from a pharmacist or clinician, especially if headaches are frequent.",
  },
  {
    category: "Medicine Recommendation",
    question: "What medicine can I take for fever?",
    keywords: ["fever medicine", "medicine fever", "tablet fever"],
    answer:
      "Fever treatment depends on the cause. Some people use over-the-counter fever-reducing medicines, but the correct choice and dose depend on age, health conditions, and other medicines. Follow the package directions or ask a pharmacist.",
  },
  {
    category: "Medicine Recommendation",
    question: "Can I take antibiotics for a cold?",
    keywords: ["antibiotics cold", "antibiotic cold", "cold medicine antibiotic"],
    answer:
      "Antibiotics do not treat viral infections such as most common colds. They should only be used when prescribed or recommended by a qualified healthcare professional for an appropriate bacterial infection.",
  },
  {
    category: "Medicine Recommendation",
    question: "Can I take painkillers every day?",
    keywords: ["painkiller daily", "painkillers every day", "daily painkiller"],
    answer:
      "Regular use of painkillers without medical guidance can cause side effects and, for some medicines, kidney, liver, stomach, or cardiovascular problems. Frequent pain should be evaluated rather than repeatedly self-treated.",
  },
  {
    category: "Medicine Recommendation",
    question: "Should I take medicine with food?",
    keywords: ["medicine with food", "medicine after food", "tablet food"],
    answer:
      "It depends on the specific medicine. Some medicines should be taken with food while others work best on an empty stomach. Always follow the medicine label or your healthcare professional's instructions.",
  },
  {
    category: "Medicine Recommendation",
    question: "Can I take two medicines together?",
    keywords: ["two medicines", "medicine together", "drug interaction", "combine medicine"],
    answer:
      "Some medicines can interact with each other, so do not assume that two medicines are safe to combine. Check with a pharmacist or doctor, especially when starting a new medicine.",
  },
  {
    category: "Medicine Recommendation",
    question: "What should I do if I miss a dose?",
    keywords: ["missed dose", "forgot medicine", "miss medicine", "missed medicine"],
    answer:
      "The correct action depends on the medicine. Check the medication instructions or ask a pharmacist. Do not automatically take a double dose unless a healthcare professional specifically tells you to.",
  },
  {
    category: "Medicine Recommendation",
    question: "Can I take medicine during pregnancy?",
    keywords: ["medicine pregnancy", "pregnancy medicine", "pregnant medicine"],
    answer:
      "Not all medicines are safe during pregnancy. Before taking a new medicine, including over-the-counter products or supplements, consult a qualified healthcare professional.",
  },
  {
    category: "Medicine Recommendation",
    question: "Can I drink alcohol while taking medicine?",
    keywords: ["alcohol medicine", "drink alcohol medicine", "alcohol tablet"],
    answer:
      "Alcohol can interact with some medicines and may increase side effects such as drowsiness, dizziness, stomach irritation, or liver problems. Check the medicine instructions or ask a pharmacist.",
  },
  {
    category: "Medicine Recommendation",
    question: "Can I stop my medicine when I feel better?",
    keywords: ["stop medicine", "stop medication", "feel better medicine"],
    answer:
      "Do not stop a prescribed medicine on your own unless your healthcare professional tells you to. Some medicines require gradual dose reduction, while stopping others early can cause the condition to return or worsen.",
  },

  // ================= PAIN =================
  {
    category: "Pain",
    question: "What should I do for lower back pain?",
    keywords: ["back pain", "lower back pain", "backache"],
    answer:
      "For mild back pain, staying gently active, avoiding prolonged bed rest, and using appropriate heat or cold may help. Seek medical care urgently if back pain is associated with weakness, numbness, loss of bladder or bowel control, fever, or major injury.",
  },
  {
    category: "Pain",
    question: "What should I do for neck pain?",
    keywords: ["neck pain", "neck ache", "cervical pain"],
    answer:
      "Gentle movement, good posture, and avoiding prolonged awkward positions may help mild neck pain. Seek medical attention if pain follows significant injury or is associated with weakness, numbness, severe headache, or other neurological symptoms.",
  },
  {
    category: "Pain",
    question: "What should I do for chest pain?",
    keywords: ["chest pain", "chest ache", "pain in chest"],
    answer:
      "Chest pain can have serious causes. If it is severe, new, persistent, pressure-like, or associated with shortness of breath, sweating, nausea, fainting, or pain spreading to the arm, jaw, or back, seek emergency medical help immediately.",
  },
  {
    category: "Pain",
    question: "What should I do for joint pain?",
    keywords: ["joint pain", "joint ache", "joints pain"],
    answer:
      "Mild joint pain may improve with appropriate activity modification, gentle movement, and rest. Persistent swelling, severe pain, redness, fever, or difficulty using the joint should be evaluated by a healthcare professional.",
  },
  {
    category: "Pain",
    question: "What should I do for knee pain?",
    keywords: ["knee pain", "knee ache", "knees pain"],
    answer:
      "For mild knee pain, reducing activities that worsen symptoms while maintaining gentle movement may help. Persistent pain, significant swelling, instability, or an injury should be assessed medically.",
  },
  {
    category: "Pain",
    question: "What should I do for tooth pain?",
    keywords: ["tooth pain", "toothache", "teeth pain"],
    answer:
      "Tooth pain can result from cavities, infection, gum problems, or other dental issues. Temporary pain relief may help, but a dentist should evaluate persistent or severe tooth pain, especially with swelling or fever.",
  },
  {
    category: "Pain",
    question: "What should I do for muscle pain?",
    keywords: ["muscle pain", "muscle ache", "body muscle pain"],
    answer:
      "Muscle pain after activity may improve with rest, gentle movement, hydration, and appropriate heat or cold. Severe pain, major swelling, weakness, dark urine, or pain after significant injury requires medical assessment.",
  },
  {
    category: "Pain",
    question: "What should I do for shoulder pain?",
    keywords: ["shoulder pain", "shoulder ache", "shoulder injury"],
    answer:
      "Mild shoulder pain may improve with relative rest and gentle movement. Avoid activities that significantly worsen the pain. Severe pain, deformity, weakness, or pain after an injury should be medically evaluated.",
  },
  {
    category: "Pain",
    question: "What should I do for period pain?",
    keywords: ["period pain", "menstrual pain", "period cramps", "menstrual cramps"],
    answer:
      "Heat, gentle physical activity, rest, and appropriate over-the-counter pain relief may help some people. Very severe, worsening, or unusual menstrual pain should be discussed with a healthcare professional.",
  },
  {
    category: "Pain",
    question: "When is pain an emergency?",
    keywords: [
      "pain emergency",
      "emergency pain",
      "serious pain",
      "dangerous pain",
    ],
    answer:
      "Pain may require emergency care when it is sudden or severe, follows major injury, or occurs with difficulty breathing, fainting, confusion, severe weakness, heavy bleeding, or other serious symptoms.",
  },
];

/* =========================================================
   HELPERS
========================================================= */

const normalizeText = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const findBestAnswer = (input) => {
  const normalizedInput = normalizeText(input);

  if (!normalizedInput) return null;

  let bestMatch = null;
  let bestScore = 0;

  QA_DATA.forEach((item) => {
    let score = 0;

    item.keywords.forEach((keyword) => {
      const normalizedKeyword = normalizeText(keyword);

      if (normalizedInput.includes(normalizedKeyword)) {
        score += normalizedKeyword.split(" ").length * 3;
      }

      const keywordWords = normalizedKeyword.split(" ");

      keywordWords.forEach((word) => {
        if (word.length > 2 && normalizedInput.includes(word)) {
          score += 1;
        }
      });
    });

    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  });

  return bestScore >= 2 ? bestMatch : null;
};

/* =========================================================
   COMPONENT
========================================================= */

const AIAssistant = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingStep, setThinkingStep] = useState(0);
  const [isListening, setIsListening] = useState(false);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);

  const thinkingSteps = [
    "Analyzing your question...",
    "Understanding the health context...",
    "Checking relevant symptoms...",
    "Checking for warning signs...",
    "Preparing a safe response...",
  ];

  /* Auto scroll */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isThinking, thinkingStep]);

  /* Thinking animation */
  useEffect(() => {
    if (!isThinking) return;

    setThinkingStep(0);

    const interval = setInterval(() => {
      setThinkingStep((prev) => {
        if (prev >= thinkingSteps.length - 1) {
          return prev;
        }

        return prev + 1;
      });
    }, 650);

    return () => clearInterval(interval);
  }, [isThinking]);

  /* Cleanup speech recognition */
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  /* =======================================================
     SEND MESSAGE
  ======================================================= */

  const handleSend = () => {
    const trimmedInput = input.trim();

    if (!trimmedInput || isThinking) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: trimmedInput,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsThinking(true);

    setTimeout(() => {
      const matchedQA = findBestAnswer(trimmedInput);

      let answer;

      if (matchedQA) {
        answer = matchedQA.answer;
      } else {
        answer =
          "I can help with general health information, symptoms, common diseases, medicines, and pain-related questions. Please describe your concern in a little more detail.";
      }

      const assistantMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: answer,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsThinking(false);
      setThinkingStep(0);
    }, 3400);
  };

  /* =======================================================
     ENTER KEY
  ======================================================= */

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  /* =======================================================
     CLEAR CHAT
  ======================================================= */

  const handleClearChat = () => {
    if (isThinking) return;

    setMessages([]);
    setInput("");

    setTimeout(() => {
      textareaRef.current?.focus();
    }, 100);
  };

  /* =======================================================
     MICROPHONE
  ======================================================= */

  const handleMic = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge."
      );
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-IN";

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      setInput(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <MainLayout>
      <div className="flex h-[calc(100vh-64px)] flex-col bg-slate-50">
        {/* =================================================
            HEADER
        ================================================== */}

        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                <Bot size={22} />
              </div>

              <div>
                <h1 className="text-base font-semibold text-slate-900">
                  Medze AI
                </h1>

                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />

                  <span className="text-xs text-slate-500">
                    Health Assistant
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClearChat}
              disabled={messages.length === 0 || isThinking}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              title="Clear chat"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </header>

        {/* =================================================
            CHAT AREA
        ================================================== */}

        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col px-4 py-6 sm:px-6">
            {messages.length === 0 && !isThinking ? (
              <div className="flex flex-1 items-center justify-center">
                <div className="w-full max-w-xl text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Sparkles size={30} />
                  </div>

                  <h2 className="text-2xl font-semibold text-slate-900">
                    How can I help you today?
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Ask me about your health, symptoms, diseases, medicines,
                    or pain.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                        <Bot size={17} />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm sm:max-w-[75%] ${
                        message.role === "user"
                          ? "rounded-br-md bg-blue-600 text-white"
                          : "rounded-bl-md border border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {message.content}
                    </div>

                    {message.role === "user" && (
                      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-600">
                        <User size={17} />
                      </div>
                    )}
                  </div>
                ))}

                {/* =================================================
                    REASONING STYLE EFFECT
                ================================================== */}

                {isThinking && (
                  <div className="flex gap-3">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                      <Bot size={17} />
                    </div>

                    <div className="w-full max-w-md rounded-2xl rounded-bl-md border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="mb-3 flex items-center gap-2">
                        <Sparkles
                          size={15}
                          className="animate-pulse text-blue-600"
                        />

                        <span className="text-xs font-semibold text-slate-700">
                          Medze AI
                        </span>
                      </div>

                      <div className="space-y-2">
                        {thinkingSteps.map((step, index) => {
                          const isActive = index === thinkingStep;
                          const isCompleted = index < thinkingStep;

                          return (
                            <div
                              key={step}
                              className={`flex items-center gap-2.5 text-xs transition-all duration-300 ${
                                isActive
                                  ? "translate-x-1 font-medium text-blue-600"
                                  : isCompleted
                                  ? "text-slate-400"
                                  : "text-slate-300"
                              }`}
                            >
                              <div
                                className={`flex h-5 w-5 items-center justify-center rounded-full ${
                                  isActive
                                    ? "bg-blue-50"
                                    : isCompleted
                                    ? "bg-slate-100"
                                    : "bg-slate-50"
                                }`}
                              >
                                {isCompleted ? (
                                  <Check size={12} />
                                ) : isActive ? (
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-600" />
                                ) : (
                                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                                )}
                              </div>

                              <span>{step}</span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-4 h-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-blue-600 transition-all duration-500"
                          style={{
                            width: `${((thinkingStep + 1) / thinkingSteps.length) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </main>

        {/* =================================================
            INPUT AREA
        ================================================== */}

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto w-full max-w-5xl px-4 py-3 sm:px-6">
            <div className="rounded-2xl border border-slate-300 bg-slate-50 p-2 shadow-sm transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
              <div className="flex items-end gap-2">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isThinking}
                  rows={1}
                  placeholder={
                    isThinking
                      ? "Medze AI is thinking..."
                      : "Ask a health question..."
                  }
                  className="max-h-32 min-h-[44px] flex-1 resize-none border-0 bg-transparent px-2 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
                />

                {/* MIC */}

                <button
                  type="button"
                  onClick={handleMic}
                  disabled={isThinking}
                  title={isListening ? "Stop listening" : "Voice input"}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                    isListening
                      ? "bg-red-50 text-red-600 hover:bg-red-100"
                      : "text-slate-500 hover:bg-slate-200 hover:text-slate-700"
                  } disabled:cursor-not-allowed disabled:opacity-40`}
                >
                  {isListening ? <MicOff size={19} /> : <Mic size={19} />}
                </button>

                {/* SEND */}

                <button
                  type="button"
                  onClick={handleSend}
                  disabled={!input.trim() || isThinking}
                  title="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  <Send size={18} />
                </button>
              </div>

              {/* Listening indicator */}

              {isListening && (
                <div className="flex items-center gap-2 px-2 pb-1 pt-2 text-xs text-red-500">
                  <span className="flex gap-0.5">
                    <span className="h-3 w-1 animate-pulse rounded-full bg-red-400" />
                    <span className="h-4 w-1 animate-pulse rounded-full bg-red-500 [animation-delay:100ms]" />
                    <span className="h-2 w-1 animate-pulse rounded-full bg-red-400 [animation-delay:200ms]" />
                  </span>

                  Listening...
                </div>
              )}
            </div>

            {/* Disclaimer */}

            <div className="mt-2 flex items-start justify-center gap-1.5 px-2 text-center text-[10px] leading-4 text-slate-400">
              <AlertCircle size={11} className="mt-0.5 shrink-0" />

              <span>
                Medze AI provides general health information and is not a
                replacement for professional medical advice or emergency care.
              </span>
            </div>
          </div>
        </footer>
      </div>
    </MainLayout>
  );
};

export default AIAssistant;