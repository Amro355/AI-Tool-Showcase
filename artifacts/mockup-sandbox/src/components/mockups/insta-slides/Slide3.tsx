export function Slide3() {
  const features = ["تحويل النص لصور فنية", "أنماط بصرية متنوعة", "جودة سينمائية عالية", "إبداع لا محدود"];
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(145deg, #1e0a3c 0%, #2d1b69 50%, #3b1f87 100%)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Cairo', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
      dir="rtl"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');`}</style>

      {/* Decorative shapes */}
      <div style={{position:"absolute",width:350,height:350,borderRadius:"50%",border:"1px solid rgba(167,139,250,0.15)",top:-120,left:-80}} />
      <div style={{position:"absolute",width:200,height:200,borderRadius:"50%",background:"radial-gradient(circle, rgba(167,139,250,0.18) 0%, transparent 70%)",top:80,left:-60}} />
      <div style={{position:"absolute",width:250,height:250,background:"radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)",borderRadius:"50%",bottom:-50,right:-50}} />

      {/* Floating paint strokes */}
      <div style={{position:"absolute",top:30,left:"60%",width:60,height:8,borderRadius:4,background:"rgba(167,139,250,0.3)",transform:"rotate(-20deg)"}} />
      <div style={{position:"absolute",top:55,left:"55%",width:40,height:6,borderRadius:4,background:"rgba(236,72,153,0.3)",transform:"rotate(10deg)"}} />

      {/* Header */}
      <div style={{padding:"32px 32px 0",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{background:"rgba(167,139,250,0.15)",border:"1px solid rgba(167,139,250,0.3)",borderRadius:50,padding:"6px 16px"}}>
          <span style={{color:"#c4b5fd",fontSize:12,fontWeight:700,letterSpacing:2}}>AI TOOLS</span>
        </div>
        <div style={{color:"rgba(255,255,255,0.35)",fontSize:13,fontWeight:600}}>2 / 5</div>
      </div>

      {/* Main content */}
      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px 32px"}}>
        <div style={{display:"flex",alignItems:"center",gap:18,marginBottom:24}}>
          <div style={{width:70,height:70,borderRadius:20,background:"linear-gradient(135deg,#8b5cf6,#ec4899)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,boxShadow:"0 8px 32px rgba(139,92,246,0.5)"}}>
            🎨
          </div>
          <div>
            <h2 style={{color:"white",fontSize:32,fontWeight:900,margin:0,lineHeight:1}}>Midjourney</h2>
            <p style={{color:"#c4b5fd",fontSize:14,fontWeight:600,margin:"4px 0 0"}}>by Midjourney Inc.</p>
          </div>
        </div>

        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20}}>
          {"★★★★★".split("").map((s,i)=>(
            <span key={i} style={{color:"#fbbf24",fontSize:20}}>{s}</span>
          ))}
          <span style={{color:"rgba(255,255,255,0.7)",fontSize:15,fontWeight:700,marginRight:4}}>4.8</span>
          <span style={{color:"rgba(255,255,255,0.4)",fontSize:13}}>• +20 مليون مستخدم</span>
        </div>

        <p style={{color:"rgba(255,255,255,0.75)",fontSize:16,lineHeight:1.75,marginBottom:24}}>
          أقوى أداة لتوليد الصور بالذكاء الاصطناعي، تُحوّل كلماتك إلى لوحات فنية واحترافية بجودة استثنائية.
        </p>

        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {features.map((f,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:22,height:22,borderRadius:"50%",background:"rgba(167,139,250,0.2)",border:"1px solid rgba(167,139,250,0.4)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{color:"#c4b5fd",fontSize:12,fontWeight:700}}>✓</span>
              </div>
              <span style={{color:"rgba(255,255,255,0.8)",fontSize:14,fontWeight:500}}>{f}</span>
            </div>
          ))}
        </div>

        <div style={{marginTop:24,display:"inline-flex",alignItems:"center",gap:8,background:"rgba(167,139,250,0.15)",border:"1px solid rgba(167,139,250,0.3)",borderRadius:12,padding:"10px 18px",width:"fit-content"}}>
          <span style={{color:"#c4b5fd",fontSize:14,fontWeight:700}}>🔗 midjourney.com</span>
        </div>
      </div>

      <div style={{padding:"0 32px 28px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",gap:6}}>
          {[1,2,3,4,5].map(i=>(
            <div key={i} style={{width:i===2?28:8,height:8,borderRadius:4,background:i===2?"#8b5cf6":"rgba(255,255,255,0.2)"}} />
          ))}
        </div>
        <div style={{color:"rgba(255,255,255,0.4)",fontSize:12,fontWeight:600}}>اسحب للتالي 👈</div>
      </div>
    </div>
  );
}
