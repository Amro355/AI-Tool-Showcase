import { useState, useEffect, useCallback } from "react";

const tools = [
  {
    id: 1,
    name: "ChatGPT",
    company: "OpenAI",
    icon: "🤖",
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    accentColor: "text-emerald-600",
    badgeColor: "bg-emerald-100 text-emerald-700",
    description:
      "نموذج محادثة ذكي قادر على الكتابة، البرمجة، التحليل، والإجابة على أسئلة معقدة بأسلوب طبيعي.",
    features: ["محادثة طبيعية", "كتابة الكود", "التحليل والبحث", "إنشاء المحتوى"],
    category: "محادثة وإنتاجية",
    rating: 4.9,
    users: "+100M",
    link: "chat.openai.com",
  },
  {
    id: 2,
    name: "Midjourney",
    company: "Midjourney Inc.",
    icon: "🎨",
    color: "from-violet-500 to-purple-700",
    bgColor: "bg-violet-50",
    borderColor: "border-violet-200",
    accentColor: "text-violet-600",
    badgeColor: "bg-violet-100 text-violet-700",
    description:
      "أداة توليد الصور بالذكاء الاصطناعي، تحوّل النصوص إلى لوحات فنية وصور احترافية بجودة عالية.",
    features: ["توليد صور فنية", "أنماط متعددة", "جودة سينمائية", "إبداع لا محدود"],
    category: "توليد الصور",
    rating: 4.8,
    users: "+20M",
    link: "midjourney.com",
  },
  {
    id: 3,
    name: "Claude",
    company: "Anthropic",
    icon: "✨",
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    accentColor: "text-amber-600",
    badgeColor: "bg-amber-100 text-amber-700",
    description:
      "مساعد ذكي متطور يتميز بالأمان والدقة في الإجابات، متخصص في التحليل العميق وكتابة المحتوى.",
    features: ["تحليل عميق", "كتابة احترافية", "آمن وموثوق", "سياق طويل"],
    category: "تحليل ومحادثة",
    rating: 4.8,
    users: "+10M",
    link: "claude.ai",
  },
  {
    id: 4,
    name: "GitHub Copilot",
    company: "GitHub & OpenAI",
    icon: "💻",
    color: "from-slate-600 to-gray-800",
    bgColor: "bg-slate-50",
    borderColor: "border-slate-200",
    accentColor: "text-slate-700",
    badgeColor: "bg-slate-100 text-slate-700",
    description:
      "مساعد البرمجة الأول في العالم، يكمل الكود تلقائياً ويقترح حلولاً ذكية أثناء الكتابة.",
    features: ["إكمال الكود", "دعم 20+ لغة", "تكامل مع IDE", "اقتراحات ذكية"],
    category: "برمجة وتطوير",
    rating: 4.7,
    users: "+1M مطور",
    link: "github.com/copilot",
  },
  {
    id: 5,
    name: "Gemini",
    company: "Google",
    icon: "🌟",
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    accentColor: "text-blue-600",
    badgeColor: "bg-blue-100 text-blue-700",
    description:
      "نموذج جوجل متعدد الوسائط، يفهم النصوص والصور والصوت والفيديو ويقدم استجابات ذكية شاملة.",
    features: ["متعدد الوسائط", "بحث متكامل", "مهام معقدة", "تكامل Google"],
    category: "ذكاء اصطناعي شامل",
    rating: 4.7,
    users: "+50M",
    link: "gemini.google.com",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= Math.floor(rating) ? "text-yellow-400" : star - 0.5 <= rating ? "text-yellow-300" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-sm font-semibold text-gray-700 ml-1">{rating}</span>
    </div>
  );
}

export function AICarousel() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const goTo = useCallback(
    (index: number, dir: "left" | "right" = "right") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 300);
    },
    [animating]
  );

  const prev = useCallback(() => {
    const newIndex = (current - 1 + tools.length) % tools.length;
    goTo(newIndex, "left");
  }, [current, goTo]);

  const next = useCallback(() => {
    const newIndex = (current + 1) % tools.length;
    goTo(newIndex, "right");
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [next]);

  const tool = tools[current];

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        fontFamily: "'Cairo', 'Tajawal', sans-serif",
      }}
      dir="rtl"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;800&display=swap');
        
        .slide-in-right {
          animation: slideInRight 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        .slide-in-left {
          animation: slideInLeft 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        .slide-out-right {
          animation: slideOutRight 0.3s ease-in forwards;
        }
        .slide-out-left {
          animation: slideOutLeft 0.3s ease-in forwards;
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(-60px) scale(0.97); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(60px) scale(0.97); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        .card-appear {
          animation: cardAppear 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        @keyframes cardAppear {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .pulse-dot {
          animation: pulseDot 1.5s ease-in-out infinite;
        }
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.7; }
        }
        .nav-btn:hover {
          transform: scale(1.05);
          background: rgba(255,255,255,0.2);
        }
        .nav-btn {
          transition: all 0.2s ease;
        }
        .feature-tag {
          backdrop-filter: blur(4px);
        }
      `}</style>

      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-4 border border-white/20">
            <span className="text-2xl">🚀</span>
            <span className="text-white/90 text-sm font-semibold tracking-wide">أدوات الذكاء الاصطناعي</span>
          </div>
          <h1 className="text-4xl font-extrabold text-white mb-2" style={{ fontFamily: "Cairo" }}>
            أفضل 5 أدوات AI في 2025
          </h1>
          <p className="text-white/60 text-base">اكتشف أقوى الأدوات التي تُحدث ثورة في عالم التقنية</p>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-1.5 mb-6 justify-center">
          {tools.map((t, i) => (
            <button
              key={t.id}
              onClick={() => goTo(i, i > current ? "right" : "left")}
              className="h-1 rounded-full transition-all duration-500 hover:opacity-80"
              style={{
                width: i === current ? "40px" : "20px",
                background: i === current ? "white" : "rgba(255,255,255,0.25)",
              }}
            />
          ))}
        </div>

        {/* Main Card */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
          <div
            key={current}
            className={`card-appear ${tool.bgColor} p-8 border ${tool.borderColor}`}
            style={{ minHeight: "340px" }}
          >
            {/* Card Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-3xl shadow-lg`}
                >
                  {tool.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{tool.name}</h2>
                  <p className="text-sm text-gray-500 font-medium">{tool.company}</p>
                  <StarRating rating={tool.rating} />
                </div>
              </div>
              <div className="text-left">
                <span
                  className={`inline-block text-xs font-bold px-3 py-1.5 rounded-full ${tool.badgeColor} mb-2`}
                >
                  {tool.category}
                </span>
                <div className="flex items-center gap-1.5 justify-end">
                  <span className="text-xs text-gray-500">المستخدمون</span>
                  <span className={`text-sm font-bold ${tool.accentColor}`}>{tool.users}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-700 text-base leading-relaxed mb-6 font-medium">
              {tool.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
              {tool.features.map((feature) => (
                <span
                  key={feature}
                  className={`feature-tag text-sm px-3.5 py-1.5 rounded-full bg-white/70 border ${tool.borderColor} ${tool.accentColor} font-semibold`}
                >
                  ✓ {feature}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="flex items-center justify-between">
              <div
                className={`inline-flex items-center gap-2 bg-gradient-to-r ${tool.color} text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md`}
              >
                <span>🔗</span>
                <span>{tool.link}</span>
              </div>

              {/* Counter */}
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm">
                  {current + 1} / {tools.length}
                </span>
                <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${tool.color} pulse-dot`} />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-5 mt-7">
          <button
            onClick={prev}
            className="nav-btn w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white shadow-lg backdrop-blur-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dot indicators */}
          <div className="flex gap-2">
            {tools.map((t, i) => (
              <button
                key={t.id}
                onClick={() => goTo(i, i > current ? "right" : "left")}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === current ? "28px" : "10px",
                  height: "10px",
                  background: i === current
                    ? "white"
                    : "rgba(255,255,255,0.3)",
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="nav-btn w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white shadow-lg backdrop-blur-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {/* Mini Previews */}
        <div className="flex gap-3 mt-7 justify-center">
          {tools.map((t, i) => (
            <button
              key={t.id}
              onClick={() => goTo(i, i > current ? "right" : "left")}
              className="flex flex-col items-center gap-1.5 group"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-xl shadow-md transition-all duration-300 ${
                  i === current
                    ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-transparent"
                    : "opacity-50 group-hover:opacity-80 group-hover:scale-105"
                }`}
              >
                {t.icon}
              </div>
              <span
                className={`text-xs font-semibold transition-all ${
                  i === current ? "text-white" : "text-white/40"
                }`}
              >
                {t.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
