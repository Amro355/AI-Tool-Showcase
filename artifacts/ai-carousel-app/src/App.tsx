import { useState, useEffect, useCallback, useRef } from "react";

const SLIDE_DURATION = 6000; // ms per slide for auto-advance

const tools = [
  {
    id: 0,
    type: "cover" as const,
  },
  {
    id: 1,
    type: "tool" as const,
    name: "ChatGPT",
    company: "OpenAI",
    icon: "🤖",
    gradient: "linear-gradient(135deg,#10b981,#059669)",
    gradientBg: "linear-gradient(145deg, #022c22 0%, #064e3b 50%, #065f46 100%)",
    glow: "rgba(16,185,129,0.4)",
    accentRgb: "52,211,153",
    accent: "#6ee7b7",
    accentSolid: "#10b981",
    rating: 4.9,
    users: "+100 مليون مستخدم",
    description: "نموذج محادثة ذكي من OpenAI، قادر على الكتابة والبرمجة والتحليل والإجابة على أي سؤال بأسلوب طبيعي وذكي.",
    features: ["محادثة ذكية وطبيعية", "كتابة الكود بكفاءة", "تحليل المستندات", "إنشاء المحتوى الإبداعي"],
    link: "chat.openai.com",
    decorCircle1: "rgba(52,211,153,0.15)",
    decorCircle2: "rgba(52,211,153,0.1)",
    decorGlow: "rgba(52,211,153,0.12)",
    idx: 1,
  },
  {
    id: 2,
    type: "tool" as const,
    name: "Midjourney",
    company: "Midjourney Inc.",
    icon: "🎨",
    gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)",
    gradientBg: "linear-gradient(145deg, #1e0a3c 0%, #2d1b69 50%, #3b1f87 100%)",
    glow: "rgba(139,92,246,0.5)",
    accentRgb: "167,139,250",
    accent: "#c4b5fd",
    accentSolid: "#8b5cf6",
    rating: 4.8,
    users: "+20 مليون مستخدم",
    description: "أقوى أداة لتوليد الصور بالذكاء الاصطناعي، تُحوّل كلماتك إلى لوحات فنية واحترافية بجودة استثنائية.",
    features: ["تحويل النص لصور فنية", "أنماط بصرية متنوعة", "جودة سينمائية عالية", "إبداع لا محدود"],
    link: "midjourney.com",
    decorCircle1: "rgba(167,139,250,0.15)",
    decorCircle2: "rgba(167,139,250,0.1)",
    decorGlow: "rgba(236,72,153,0.15)",
    idx: 2,
  },
  {
    id: 3,
    type: "tool" as const,
    name: "Claude",
    company: "Anthropic",
    icon: "✨",
    gradient: "linear-gradient(135deg,#f59e0b,#d97706)",
    gradientBg: "linear-gradient(145deg, #1c1204 0%, #3d2506 50%, #4a2d08 100%)",
    glow: "rgba(245,158,11,0.45)",
    accentRgb: "251,191,36",
    accent: "#fcd34d",
    accentSolid: "#f59e0b",
    rating: 4.8,
    users: "+10 ملايين مستخدم",
    description: "مساعد ذكي من Anthropic يتميز بالأمان والدقة والتفكير العميق، رائع للكتابة الإبداعية والتحليلات المعقدة.",
    features: ["تحليل معمّق ودقيق", "كتابة احترافية متقدمة", "سياق نصي طويل جداً", "آمن وموثوق وأخلاقي"],
    link: "claude.ai",
    decorCircle1: "rgba(251,191,36,0.15)",
    decorCircle2: "rgba(251,191,36,0.1)",
    decorGlow: "rgba(245,158,11,0.1)",
    idx: 3,
  },
  {
    id: 4,
    type: "tool" as const,
    name: "GitHub Copilot",
    company: "GitHub & OpenAI",
    icon: "💻",
    gradient: "linear-gradient(135deg,#6366f1,#4f46e5)",
    gradientBg: "linear-gradient(145deg, #0d1117 0%, #161b22 50%, #21262d 100%)",
    glow: "rgba(99,102,241,0.4)",
    accentRgb: "99,102,241",
    accent: "#a5b4fc",
    accentSolid: "#6366f1",
    rating: 4.7,
    users: "+1 مليون مطوّر",
    description: "المساعد الذكي الأول للمبرمجين، يُكمل كودك تلقائياً ويقترح الحلول الذكية مباشرةً في بيئة التطوير.",
    features: ["إكمال الكود تلقائياً", "دعم أكثر من 20 لغة", "تكامل مع VSCode وغيره", "اقتراحات ذكية فورية"],
    link: "github.com/copilot",
    decorCircle1: "rgba(99,102,241,0.12)",
    decorCircle2: "rgba(99,102,241,0.08)",
    decorGlow: "rgba(139,92,246,0.08)",
    idx: 4,
  },
  {
    id: 5,
    type: "tool" as const,
    name: "Gemini",
    company: "Google",
    icon: "🌟",
    gradient: "linear-gradient(135deg,#3b82f6,#1d4ed8)",
    gradientBg: "linear-gradient(145deg, #030a1c 0%, #0c1a3d 50%, #0e2050 100%)",
    glow: "rgba(59,130,246,0.45)",
    accentRgb: "59,130,246",
    accent: "#93c5fd",
    accentSolid: "#3b82f6",
    rating: 4.7,
    users: "+50 مليون مستخدم",
    description: "نموذج Google متعدد الوسائط المتكامل، يفهم النصوص والصور والصوت والفيديو، ومتصل بكل خدمات Google.",
    features: ["يفهم النصوص والصور والصوت", "بحث Google متكامل", "مهام متعددة ومعقدة", "يعمل على جميع أجهزة Google"],
    link: "gemini.google.com",
    decorCircle1: "rgba(59,130,246,0.15)",
    decorCircle2: "rgba(59,130,246,0.1)",
    decorGlow: "rgba(16,185,129,0.08)",
    idx: 5,
  },
];

const TOTAL = tools.length; // 6 slides total (0 = cover, 1-5 = tools)

function CoverSlide() {
  return (
    <div
      style={{
        width: "100%", height: "100%",
        background: "linear-gradient(145deg, #0a0a1a 0%, #1a1040 50%, #0d0d2b 100%)",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
      }}
    >
      {/* Glows */}
      <div className="pulse-glow" style={{position:"absolute",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)",top:-80,right:-80}} />
      <div className="pulse-glow" style={{position:"absolute",width:350,height:350,borderRadius:"50%",background:"radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)",bottom:-60,left:-60,animationDelay:"1.5s"}} />
      {/* Dots */}
      {Array.from({length:5}).map((_,r)=>Array.from({length:5}).map((_,c)=>(
        <div key={`${r}-${c}`} style={{position:"absolute",width:3,height:3,borderRadius:"50%",background:"rgba(255,255,255,0.06)",left:`${(c+1)*16}%`,top:`${(r+1)*16}%`}} />
      )))}
      {/* Icon */}
      <div className="float-anim" style={{fontSize:100,marginBottom:28,filter:"drop-shadow(0 0 40px rgba(139,92,246,0.7))"}}>🤖</div>
      {/* Text */}
      <div style={{textAlign:"center",padding:"0 40px"}}>
        <p style={{color:"rgba(255,255,255,0.45)",fontSize:13,letterSpacing:5,textTransform:"uppercase",marginBottom:14,fontWeight:700}}>
          BEST AI TOOLS 2025
        </p>
        <h1 style={{color:"white",fontSize:"clamp(36px,6vw,52px)",fontWeight:900,lineHeight:1.15,margin:"0 0 10px",textShadow:"0 0 50px rgba(139,92,246,0.6)"}}>
          أفضل 5 أدوات
        </h1>
        <h2 style={{color:"rgba(139,92,246,0.95)",fontSize:"clamp(30px,5vw,44px)",fontWeight:800,lineHeight:1.15,margin:"0 0 30px"}}>
          للذكاء الاصطناعي
        </h2>
        <p style={{color:"rgba(255,255,255,0.5)",fontSize:"clamp(14px,2.5vw,18px)",lineHeight:1.75,maxWidth:360,margin:"0 auto 40px"}}>
          اكتشف الأدوات التي ستُغيّر طريقة عملك وتُضاعف إنتاجيتك في 2025
        </p>
      </div>
      {/* CTA */}
      <div style={{display:"flex",alignItems:"center",gap:10,background:"rgba(255,255,255,0.08)",backdropFilter:"blur(12px)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:50,padding:"12px 26px"}}>
        <span style={{color:"rgba(255,255,255,0.8)",fontSize:15,fontWeight:600}}>اضغط للتالي</span>
        <span style={{fontSize:18}}>👈</span>
      </div>
    </div>
  );
}

function ToolSlide({ tool, isLast }: { tool: typeof tools[1]; isLast: boolean }) {
  return (
    <div
      style={{
        width:"100%", height:"100%",
        background: tool.gradientBg,
        display:"flex", flexDirection:"column",
        position:"relative", overflow:"hidden",
      }}
    >
      {/* Decorative rings */}
      <div style={{position:"absolute",width:420,height:420,borderRadius:"50%",border:`1px solid rgba(${tool.accentRgb},0.15)`,top:-150,right:-100}} />
      <div style={{position:"absolute",width:300,height:300,borderRadius:"50%",border:`1px solid rgba(${tool.accentRgb},0.1)`,top:-100,right:-50}} />
      <div style={{position:"absolute",width:280,height:280,borderRadius:"50%",background:`radial-gradient(circle, ${tool.decorGlow} 0%, transparent 70%)`,bottom:-60,left:-60}} />

      {/* Header */}
      <div style={{padding:"clamp(20px,4vw,36px) clamp(20px,4vw,36px) 0",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
        <div style={{background:`rgba(${tool.accentRgb},0.15)`,border:`1px solid rgba(${tool.accentRgb},0.35)`,borderRadius:50,padding:"6px 18px"}}>
          <span style={{color:tool.accent,fontSize:11,fontWeight:800,letterSpacing:3}}>AI TOOLS</span>
        </div>
        <div dir="ltr" style={{color:"rgba(255,255,255,0.35)",fontSize:13,fontWeight:600}}>{tool.idx} / 5</div>
      </div>

      {/* Body */}
      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",padding:"clamp(16px,3vw,28px) clamp(20px,4vw,36px)",overflow:"hidden"}}>
        {/* Icon + name */}
        <div style={{display:"flex",alignItems:"center",gap:18,marginBottom:"clamp(16px,3vw,24px)"}}>
          <div style={{width:"clamp(56px,8vw,72px)",height:"clamp(56px,8vw,72px)",borderRadius:20,background:tool.gradient,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"clamp(28px,5vw,38px)",boxShadow:`0 8px 32px ${tool.glow}`,flexShrink:0}}>
            {tool.icon}
          </div>
          <div>
            <h2 style={{color:"white",fontSize:"clamp(22px,4vw,34px)",fontWeight:900,margin:0,lineHeight:1}}>{tool.name}</h2>
            <p style={{color:tool.accent,fontSize:"clamp(12px,1.8vw,15px)",fontWeight:600,margin:"5px 0 0"}}>by {tool.company}</p>
          </div>
        </div>

        {/* Rating */}
        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:"clamp(12px,2.5vw,20px)"}}>
          {"★★★★★".split("").map((s,i)=>(
            <span key={i} style={{color:"#fbbf24",fontSize:"clamp(16px,2.5vw,22px)"}}>{s}</span>
          ))}
          <span style={{color:"rgba(255,255,255,0.8)",fontSize:"clamp(13px,2vw,16px)",fontWeight:700,marginRight:4}}>{tool.rating}</span>
          <span style={{color:"rgba(255,255,255,0.4)",fontSize:"clamp(11px,1.6vw,14px)"}}>• {tool.users}</span>
        </div>

        {/* Description */}
        <p style={{color:"rgba(255,255,255,0.75)",fontSize:"clamp(13px,2vw,16px)",lineHeight:1.8,marginBottom:"clamp(14px,2.5vw,22px)"}}>
          {tool.description}
        </p>

        {/* Features */}
        <div style={{display:"flex",flexDirection:"column",gap:"clamp(7px,1.2vw,11px)"}}>
          {tool.features.map((f,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:"clamp(18px,2.8vw,24px)",height:"clamp(18px,2.8vw,24px)",borderRadius:"50%",background:`rgba(${tool.accentRgb},0.18)`,border:`1px solid rgba(${tool.accentRgb},0.4)`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{color:tool.accent,fontSize:11,fontWeight:800}}>✓</span>
              </div>
              <span style={{color:"rgba(255,255,255,0.82)",fontSize:"clamp(12px,1.8vw,15px)",fontWeight:500}}>{f}</span>
            </div>
          ))}
        </div>

        {/* Link */}
        <div style={{marginTop:"clamp(14px,2.5vw,24px)",display:"inline-flex",alignItems:"center",gap:8,background:`rgba(${tool.accentRgb},0.14)`,border:`1px solid rgba(${tool.accentRgb},0.32)`,borderRadius:14,padding:"10px 20px",width:"fit-content"}}>
          <span style={{color:tool.accent,fontSize:"clamp(12px,1.8vw,15px)",fontWeight:700}}>🔗 {tool.link}</span>
        </div>
      </div>

      {/* Footer dots */}
      <div style={{padding:"0 clamp(20px,4vw,36px) clamp(18px,3vw,28px)",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
        <div style={{display:"flex",gap:6}}>
          {[1,2,3,4,5].map(i=>(
            <div key={i} style={{width:i===tool.idx?28:8,height:8,borderRadius:4,background:i===tool.idx?tool.accentSolid:"rgba(255,255,255,0.2)",transition:"all 0.4s"}} />
          ))}
        </div>
        <div style={{color:"rgba(255,255,255,0.38)",fontSize:"clamp(10px,1.5vw,13px)",fontWeight:600}}>
          {isLast ? "📌 احفظ للاستخدام لاحقاً" : "اضغط للتالي 👈"}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState<"right"|"left">("right");
  const [animKey, setAnimKey] = useState(0);
  const touchStart = useRef<number|null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>|null>(null);

  const go = useCallback((next: number, direction: "right"|"left") => {
    if (next < 0 || next >= TOTAL) return;
    setDir(direction);
    setAnimKey(k => k + 1);
    setCurrent(next);
  }, []);

  const goNext = useCallback(() => {
    if (current < TOTAL - 1) go(current + 1, "right");
  }, [current, go]);

  const goPrev = useCallback(() => {
    if (current > 0) go(current - 1, "left");
  }, [current, go]);

  // Auto-advance
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (current < TOTAL - 1) {
      timerRef.current = setTimeout(goNext, SLIDE_DURATION);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, goNext]);

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") goNext();
      if (e.key === "ArrowRight" || e.key === "ArrowUp") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  // Touch swipe
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(dx) > 40) {
      if (dx < 0) goNext(); else goPrev();
    }
    touchStart.current = null;
  };

  const slide = tools[current];
  const animClass = dir === "right" ? "slide-enter-right" : "slide-enter-left";

  return (
    <div
      style={{
        width:"100vw", height:"100dvh",
        display:"flex", flexDirection:"column",
        background:"#0a0a1a", overflow:"hidden",
        fontFamily:"'Cairo',sans-serif",
      }}
      dir="rtl"
    >
      {/* Top bar */}
      <div style={{
        flexShrink:0,
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"12px 20px",
        background:"rgba(0,0,0,0.4)",
        backdropFilter:"blur(12px)",
        borderBottom:"1px solid rgba(255,255,255,0.06)",
        zIndex:10,
      }}>
        <span style={{color:"rgba(255,255,255,0.6)",fontSize:13,fontWeight:700}}>
          🤖 أفضل أدوات AI
        </span>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          {tools.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i, i > current ? "right" : "left")}
              style={{
                width: i === current ? 28 : 8,
                height: 8,
                borderRadius: 4,
                border: "none",
                cursor: "pointer",
                transition: "all 0.35s",
                background: i === current ? "white" : "rgba(255,255,255,0.25)",
              }}
            />
          ))}
        </div>
        <span dir="ltr" style={{color:"rgba(255,255,255,0.4)",fontSize:13,fontWeight:600}}>
          {current + 1} / {TOTAL}
        </span>
      </div>

      {/* Progress bar */}
      {current < TOTAL - 1 && (
        <div style={{height:2,background:"rgba(255,255,255,0.08)",flexShrink:0}}>
          <div
            key={`progress-${current}`}
            className="progress-bar"
            style={{
              height:"100%",
              background:"rgba(255,255,255,0.5)",
              "--duration": `${SLIDE_DURATION}ms`,
            } as React.CSSProperties}
          />
        </div>
      )}

      {/* Slide */}
      <div
        key={animKey}
        className={`${animClass} touch-zone`}
        style={{flex:1,overflow:"hidden",position:"relative"}}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClick={goNext}
      >
        {slide.type === "cover"
          ? <CoverSlide />
          : <ToolSlide tool={slide as typeof tools[1]} isLast={current === TOTAL - 1} />
        }
      </div>

      {/* Nav buttons */}
      <div style={{
        flexShrink:0,
        display:"flex", gap:12, justifyContent:"center", alignItems:"center",
        padding:"12px 20px 16px",
        background:"rgba(0,0,0,0.4)",
        backdropFilter:"blur(12px)",
        borderTop:"1px solid rgba(255,255,255,0.06)",
      }}>
        <button
          onClick={goPrev}
          disabled={current === 0}
          style={{
            width:44, height:44, borderRadius:"50%",
            background: current === 0 ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.1)",
            border:"1px solid rgba(255,255,255,0.15)",
            color: current === 0 ? "rgba(255,255,255,0.2)" : "white",
            fontSize:18, cursor: current === 0 ? "default" : "pointer",
            display:"flex", alignItems:"center", justifyContent:"center",
            transition:"all 0.2s",
          }}
        >
          ›
        </button>

        {/* Mini thumbnails */}
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          {tools.map((t, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); go(i, i > current ? "right" : "left"); }}
              style={{
                width: i === current ? 36 : 28,
                height: i === current ? 36 : 28,
                borderRadius: 10,
                background: t.type === "cover"
                  ? "linear-gradient(135deg,#7c3aed,#2563eb)"
                  : (t as typeof tools[1]).gradient,
                border: i === current ? "2px solid white" : "2px solid transparent",
                fontSize: i === current ? 18 : 14,
                cursor:"pointer",
                transition:"all 0.3s",
                opacity: i === current ? 1 : 0.5,
                display:"flex", alignItems:"center", justifyContent:"center",
              }}
            >
              {t.type === "cover" ? "🤖" : (t as typeof tools[1]).icon}
            </button>
          ))}
        </div>

        <button
          onClick={goNext}
          disabled={current === TOTAL - 1}
          style={{
            width:44, height:44, borderRadius:"50%",
            background: current === TOTAL-1 ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.1)",
            border:"1px solid rgba(255,255,255,0.15)",
            color: current === TOTAL-1 ? "rgba(255,255,255,0.2)" : "white",
            fontSize:18, cursor: current === TOTAL-1 ? "default" : "pointer",
            display:"flex", alignItems:"center", justifyContent:"center",
            transition:"all 0.2s",
          }}
        >
          ‹
        </button>
      </div>
    </div>
  );
}
