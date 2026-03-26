export function Slide4() {
  const features = ["تحليل معمّق ودقيق", "كتابة احترافية متقدمة", "سياق نصي طويل جداً", "آمن وموثوق وأخلاقي"];
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(145deg, #1c1204 0%, #3d2506 50%, #4a2d08 100%)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Cairo', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
      dir="rtl"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');`}</style>

      <div style={{position:"absolute",width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle,rgba(251,191,36,0.15) 0%,transparent 70%)",top:-80,right:-60}} />
      <div style={{position:"absolute",width:200,height:200,borderRadius:"50%",background:"radial-gradient(circle,rgba(245,158,11,0.1) 0%,transparent 70%)",bottom:50,left:-50}} />
      {/* Spark decorations */}
      {["✦","✧","✦"].map((s,i)=>(
        <div key={i} style={{position:"absolute",color:"rgba(251,191,36,0.25)",fontSize:[24,16,20][i],top:[60,200,120][i],right:[40,80,180][i],fontWeight:"bold"}}>
          {s}
        </div>
      ))}

      <div style={{padding:"32px 32px 0",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{background:"rgba(251,191,36,0.15)",border:"1px solid rgba(251,191,36,0.3)",borderRadius:50,padding:"6px 16px"}}>
          <span style={{color:"#fcd34d",fontSize:12,fontWeight:700,letterSpacing:2}}>AI TOOLS</span>
        </div>
        <div style={{color:"rgba(255,255,255,0.35)",fontSize:13,fontWeight:600}}>3 / 5</div>
      </div>

      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px 32px"}}>
        <div style={{display:"flex",alignItems:"center",gap:18,marginBottom:24}}>
          <div style={{width:70,height:70,borderRadius:20,background:"linear-gradient(135deg,#f59e0b,#d97706)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,boxShadow:"0 8px 32px rgba(245,158,11,0.45)"}}>
            ✨
          </div>
          <div>
            <h2 style={{color:"white",fontSize:32,fontWeight:900,margin:0,lineHeight:1}}>Claude</h2>
            <p style={{color:"#fcd34d",fontSize:14,fontWeight:600,margin:"4px 0 0"}}>by Anthropic</p>
          </div>
        </div>

        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20}}>
          {"★★★★★".split("").map((s,i)=>(
            <span key={i} style={{color:"#fbbf24",fontSize:20}}>{s}</span>
          ))}
          <span style={{color:"rgba(255,255,255,0.7)",fontSize:15,fontWeight:700,marginRight:4}}>4.8</span>
          <span style={{color:"rgba(255,255,255,0.4)",fontSize:13}}>• +10 ملايين مستخدم</span>
        </div>

        <p style={{color:"rgba(255,255,255,0.75)",fontSize:16,lineHeight:1.75,marginBottom:24}}>
          مساعد ذكي من Anthropic يتميز بالأمان والدقة والتفكير العميق، رائع للكتابة الإبداعية والتحليلات المعقدة.
        </p>

        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {features.map((f,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:22,height:22,borderRadius:"50%",background:"rgba(251,191,36,0.15)",border:"1px solid rgba(251,191,36,0.35)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{color:"#fcd34d",fontSize:12,fontWeight:700}}>✓</span>
              </div>
              <span style={{color:"rgba(255,255,255,0.8)",fontSize:14,fontWeight:500}}>{f}</span>
            </div>
          ))}
        </div>

        <div style={{marginTop:24,display:"inline-flex",alignItems:"center",gap:8,background:"rgba(251,191,36,0.12)",border:"1px solid rgba(251,191,36,0.3)",borderRadius:12,padding:"10px 18px",width:"fit-content"}}>
          <span style={{color:"#fcd34d",fontSize:14,fontWeight:700}}>🔗 claude.ai</span>
        </div>
      </div>

      <div style={{padding:"0 32px 28px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",gap:6}}>
          {[1,2,3,4,5].map(i=>(
            <div key={i} style={{width:i===3?28:8,height:8,borderRadius:4,background:i===3?"#f59e0b":"rgba(255,255,255,0.2)"}} />
          ))}
        </div>
        <div style={{color:"rgba(255,255,255,0.4)",fontSize:12,fontWeight:600}}>اسحب للتالي 👈</div>
      </div>
    </div>
  );
}
