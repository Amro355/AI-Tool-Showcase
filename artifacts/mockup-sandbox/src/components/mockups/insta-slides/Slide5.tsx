export function Slide5() {
  const features = ["إكمال الكود تلقائياً", "دعم أكثر من 20 لغة", "تكامل مع VSCode وغيره", "اقتراحات ذكية فورية"];
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(145deg, #0d1117 0%, #161b22 50%, #21262d 100%)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Cairo', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
      dir="rtl"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');
      .code-line { font-family: 'JetBrains Mono','Fira Code','Courier New',monospace; }`}</style>

      {/* Code lines in background */}
      {[
        {text:"const ai = new Copilot();",top:60,opacity:0.07},
        {text:"// AI suggestion accepted",top:130,opacity:0.05},
        {text:"function generateCode() {",top:200,opacity:0.06},
        {text:"  return ai.complete(prompt);",top:235,opacity:0.04},
      ].map((l,i)=>(
        <div key={i} className="code-line" style={{position:"absolute",right:24,top:l.top,color:`rgba(99,102,241,${l.opacity})`,fontSize:13}}>
          {l.text}
        </div>
      ))}

      <div style={{position:"absolute",width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle,rgba(99,102,241,0.12) 0%,transparent 70%)",top:-80,right:-60}} />
      <div style={{position:"absolute",width:200,height:200,borderRadius:"50%",background:"radial-gradient(circle,rgba(139,92,246,0.08) 0%,transparent 70%)",bottom:-40,left:-40}} />

      <div style={{padding:"32px 32px 0",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{background:"rgba(99,102,241,0.15)",border:"1px solid rgba(99,102,241,0.3)",borderRadius:50,padding:"6px 16px"}}>
          <span style={{color:"#a5b4fc",fontSize:12,fontWeight:700,letterSpacing:2}}>AI TOOLS</span>
        </div>
        <div style={{color:"rgba(255,255,255,0.35)",fontSize:13,fontWeight:600}}>4 / 5</div>
      </div>

      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px 32px"}}>
        <div style={{display:"flex",alignItems:"center",gap:18,marginBottom:24}}>
          <div style={{width:70,height:70,borderRadius:20,background:"linear-gradient(135deg,#6366f1,#4f46e5)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,boxShadow:"0 8px 32px rgba(99,102,241,0.4)"}}>
            💻
          </div>
          <div>
            <h2 style={{color:"white",fontSize:28,fontWeight:900,margin:0,lineHeight:1}}>GitHub Copilot</h2>
            <p style={{color:"#a5b4fc",fontSize:14,fontWeight:600,margin:"4px 0 0"}}>by GitHub & OpenAI</p>
          </div>
        </div>

        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20}}>
          {"★★★★★".split("").map((s,i)=>(
            <span key={i} style={{color:"#fbbf24",fontSize:20}}>{s}</span>
          ))}
          <span style={{color:"rgba(255,255,255,0.7)",fontSize:15,fontWeight:700,marginRight:4}}>4.7</span>
          <span style={{color:"rgba(255,255,255,0.4)",fontSize:13}}>• +1 مليون مطوّر</span>
        </div>

        <p style={{color:"rgba(255,255,255,0.75)",fontSize:16,lineHeight:1.75,marginBottom:24}}>
          المساعد الذكي الأول للمبرمجين، يُكمل كودك تلقائياً ويقترح الحلول الذكية مباشرةً في بيئة التطوير.
        </p>

        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {features.map((f,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:22,height:22,borderRadius:"50%",background:"rgba(99,102,241,0.2)",border:"1px solid rgba(99,102,241,0.4)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{color:"#a5b4fc",fontSize:12,fontWeight:700}}>✓</span>
              </div>
              <span style={{color:"rgba(255,255,255,0.8)",fontSize:14,fontWeight:500}}>{f}</span>
            </div>
          ))}
        </div>

        <div style={{marginTop:24,display:"inline-flex",alignItems:"center",gap:8,background:"rgba(99,102,241,0.12)",border:"1px solid rgba(99,102,241,0.3)",borderRadius:12,padding:"10px 18px",width:"fit-content"}}>
          <span style={{color:"#a5b4fc",fontSize:14,fontWeight:700}}>🔗 github.com/copilot</span>
        </div>
      </div>

      <div style={{padding:"0 32px 28px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",gap:6}}>
          {[1,2,3,4,5].map(i=>(
            <div key={i} style={{width:i===4?28:8,height:8,borderRadius:4,background:i===4?"#6366f1":"rgba(255,255,255,0.2)"}} />
          ))}
        </div>
        <div style={{color:"rgba(255,255,255,0.4)",fontSize:12,fontWeight:600}}>اسحب للتالي 👈</div>
      </div>
    </div>
  );
}
