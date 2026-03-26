export function Slide6() {
  const features = ["يفهم النصوص والصور والصوت", "بحث Google متكامل", "مهام متعددة ومعقدة", "يعمل على جميع أجهزة Google"];
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(145deg, #030a1c 0%, #0c1a3d 50%, #0e2050 100%)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Cairo', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
      dir="rtl"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');`}</style>

      <div style={{position:"absolute",width:350,height:350,borderRadius:"50%",background:"radial-gradient(circle,rgba(59,130,246,0.15) 0%,transparent 70%)",top:-100,right:-80}} />
      <div style={{position:"absolute",width:250,height:250,borderRadius:"50%",background:"radial-gradient(circle,rgba(16,185,129,0.08) 0%,transparent 70%)",bottom:-50,left:50}} />

      {/* Google colors dots decoration */}
      <div style={{position:"absolute",top:50,left:40,display:"flex",gap:8}}>
        {["#4285F4","#EA4335","#FBBC05","#34A853"].map((c,i)=>(
          <div key={i} style={{width:10,height:10,borderRadius:"50%",background:c,opacity:0.4}} />
        ))}
      </div>

      <div style={{padding:"32px 32px 0",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{background:"rgba(59,130,246,0.15)",border:"1px solid rgba(59,130,246,0.3)",borderRadius:50,padding:"6px 16px"}}>
          <span style={{color:"#93c5fd",fontSize:12,fontWeight:700,letterSpacing:2}}>AI TOOLS</span>
        </div>
        <div style={{color:"rgba(255,255,255,0.35)",fontSize:13,fontWeight:600}}>5 / 5</div>
      </div>

      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px 32px"}}>
        <div style={{display:"flex",alignItems:"center",gap:18,marginBottom:24}}>
          <div style={{width:70,height:70,borderRadius:20,background:"linear-gradient(135deg,#3b82f6,#1d4ed8)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,boxShadow:"0 8px 32px rgba(59,130,246,0.45)"}}>
            🌟
          </div>
          <div>
            <h2 style={{color:"white",fontSize:32,fontWeight:900,margin:0,lineHeight:1}}>Gemini</h2>
            <p style={{color:"#93c5fd",fontSize:14,fontWeight:600,margin:"4px 0 0"}}>by Google</p>
          </div>
        </div>

        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20}}>
          {"★★★★★".split("").map((s,i)=>(
            <span key={i} style={{color:"#fbbf24",fontSize:20}}>{s}</span>
          ))}
          <span style={{color:"rgba(255,255,255,0.7)",fontSize:15,fontWeight:700,marginRight:4}}>4.7</span>
          <span style={{color:"rgba(255,255,255,0.4)",fontSize:13}}>• +50 مليون مستخدم</span>
        </div>

        <p style={{color:"rgba(255,255,255,0.75)",fontSize:16,lineHeight:1.75,marginBottom:24}}>
          نموذج Google متعدد الوسائط المتكامل، يفهم النصوص والصور والصوت والفيديو، ومتصل بكل خدمات Google.
        </p>

        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {features.map((f,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:22,height:22,borderRadius:"50%",background:"rgba(59,130,246,0.2)",border:"1px solid rgba(59,130,246,0.4)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{color:"#93c5fd",fontSize:12,fontWeight:700}}>✓</span>
              </div>
              <span style={{color:"rgba(255,255,255,0.8)",fontSize:14,fontWeight:500}}>{f}</span>
            </div>
          ))}
        </div>

        <div style={{marginTop:24,display:"inline-flex",alignItems:"center",gap:8,background:"rgba(59,130,246,0.12)",border:"1px solid rgba(59,130,246,0.3)",borderRadius:12,padding:"10px 18px",width:"fit-content"}}>
          <span style={{color:"#93c5fd",fontSize:14,fontWeight:700}}>🔗 gemini.google.com</span>
        </div>
      </div>

      {/* Final slide - no swipe hint */}
      <div style={{padding:"0 32px 28px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",gap:6}}>
          {[1,2,3,4,5].map(i=>(
            <div key={i} style={{width:i===5?28:8,height:8,borderRadius:4,background:i===5?"#3b82f6":"rgba(255,255,255,0.2)"}} />
          ))}
        </div>
        <div style={{color:"rgba(255,255,255,0.4)",fontSize:12,fontWeight:600}}>📌 احفظ للاستخدام لاحقاً</div>
      </div>
    </div>
  );
}
