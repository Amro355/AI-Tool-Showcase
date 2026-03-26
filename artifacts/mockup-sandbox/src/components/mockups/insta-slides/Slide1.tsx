export function Slide1() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(145deg, #0a0a1a 0%, #1a1040 50%, #0d0d2b 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Cairo', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
      dir="rtl"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;800;900&display=swap');
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes pulse { 0%,100%{opacity:0.4;transform:scale(1)} 50%{opacity:0.8;transform:scale(1.05)} }
        .float { animation: float 4s ease-in-out infinite; }
        .pulse-bg { animation: pulse 3s ease-in-out infinite; }
      `}</style>

      {/* Background glows */}
      <div className="pulse-bg" style={{position:"absolute",width:350,height:350,borderRadius:"50%",background:"radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)",top:-50,right:-50}} />
      <div className="pulse-bg" style={{position:"absolute",width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)",bottom:-40,left:-40,animationDelay:"1.5s"}} />

      {/* Grid dots */}
      {Array.from({length:6}).map((_,r)=>Array.from({length:6}).map((_,c)=>(
        <div key={`${r}-${c}`} style={{position:"absolute",width:3,height:3,borderRadius:"50%",background:"rgba(255,255,255,0.06)",left:`${(c+1)*14}%`,top:`${(r+1)*14}%`}} />
      )))}

      {/* Main icon */}
      <div className="float" style={{fontSize:90,marginBottom:24,filter:"drop-shadow(0 0 30px rgba(139,92,246,0.6))"}}>🤖</div>

      {/* Title */}
      <div style={{textAlign:"center",padding:"0 32px"}}>
        <p style={{color:"rgba(255,255,255,0.5)",fontSize:15,letterSpacing:4,textTransform:"uppercase",marginBottom:12,fontWeight:600}}>
          BEST AI TOOLS 2025
        </p>
        <h1 style={{color:"white",fontSize:42,fontWeight:900,lineHeight:1.2,margin:"0 0 12px",textShadow:"0 0 40px rgba(139,92,246,0.5)"}}>
          أفضل 5 أدوات
        </h1>
        <h2 style={{color:"rgba(139,92,246,0.9)",fontSize:38,fontWeight:800,lineHeight:1.2,margin:"0 0 28px"}}>
          للذكاء الاصطناعي
        </h2>
        <p style={{color:"rgba(255,255,255,0.55)",fontSize:17,lineHeight:1.7,maxWidth:340,margin:"0 auto 36px"}}>
          اكتشف الأدوات التي ستُغيّر طريقة عملك وتُضاعف إنتاجيتك في 2025
        </p>
      </div>

      {/* Swipe hint */}
      <div style={{display:"flex",alignItems:"center",gap:10,background:"rgba(255,255,255,0.08)",backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:50,padding:"10px 22px"}}>
        <span style={{color:"rgba(255,255,255,0.7)",fontSize:14,fontWeight:600}}>اسحب لرؤية الأدوات</span>
        <span style={{fontSize:18}}>👈</span>
      </div>

      {/* Slide counter */}
      <div style={{position:"absolute",bottom:28,left:28,display:"flex",gap:6}}>
        {[1,2,3,4,5].map(i=>(
          <div key={i} style={{width:i===1?28:8,height:8,borderRadius:4,background:i===1?"white":"rgba(255,255,255,0.25)",transition:"all 0.3s"}} />
        ))}
      </div>

      {/* Page number */}
      <div style={{position:"absolute",bottom:28,right:28,color:"rgba(255,255,255,0.4)",fontSize:13,fontWeight:600}}>
        1 / 5
      </div>
    </div>
  );
}
