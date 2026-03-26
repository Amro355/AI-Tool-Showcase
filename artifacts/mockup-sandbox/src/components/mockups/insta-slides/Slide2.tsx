export function Slide2() {
  const features = ["محادثة ذكية وطبيعية", "كتابة الكود بكفاءة", "تحليل المستندات", "إنشاء المحتوى الإبداعي"];
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(145deg, #022c22 0%, #064e3b 50%, #065f46 100%)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Cairo', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
      dir="rtl"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');`}</style>

      {/* Decorative circle */}
      <div style={{position:"absolute",width:400,height:400,borderRadius:"50%",border:"1px solid rgba(52,211,153,0.15)",top:-150,right:-100}} />
      <div style={{position:"absolute",width:300,height:300,borderRadius:"50%",border:"1px solid rgba(52,211,153,0.1)",top:-100,right:-50}} />
      <div style={{position:"absolute",width:250,height:250,borderRadius:"50%",background:"radial-gradient(circle, rgba(52,211,153,0.12) 0%, transparent 70%)",bottom:0,left:-80}} />

      {/* Header bar */}
      <div style={{padding:"32px 32px 0",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{background:"rgba(52,211,153,0.15)",border:"1px solid rgba(52,211,153,0.3)",borderRadius:50,padding:"6px 16px"}}>
          <span style={{color:"#6ee7b7",fontSize:12,fontWeight:700,letterSpacing:2}}>AI TOOLS</span>
        </div>
        <div style={{color:"rgba(255,255,255,0.35)",fontSize:13,fontWeight:600}}>1 / 5</div>
      </div>

      {/* Main content */}
      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px 32px"}}>

        {/* Icon + name */}
        <div style={{display:"flex",alignItems:"center",gap:18,marginBottom:24}}>
          <div style={{width:70,height:70,borderRadius:20,background:"linear-gradient(135deg,#10b981,#059669)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,boxShadow:"0 8px 32px rgba(16,185,129,0.4)"}}>
            🤖
          </div>
          <div>
            <h2 style={{color:"white",fontSize:32,fontWeight:900,margin:0,lineHeight:1}}>ChatGPT</h2>
            <p style={{color:"#6ee7b7",fontSize:14,fontWeight:600,margin:"4px 0 0"}}>by OpenAI</p>
          </div>
        </div>

        {/* Rating */}
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20}}>
          {"★★★★★".split("").map((s,i)=>(
            <span key={i} style={{color:"#fbbf24",fontSize:20}}>{s}</span>
          ))}
          <span style={{color:"rgba(255,255,255,0.7)",fontSize:15,fontWeight:700,marginRight:4}}>4.9</span>
          <span style={{color:"rgba(255,255,255,0.4)",fontSize:13}}>• +100 مليون مستخدم</span>
        </div>

        {/* Description */}
        <p style={{color:"rgba(255,255,255,0.75)",fontSize:16,lineHeight:1.75,marginBottom:24}}>
          نموذج محادثة ذكي من OpenAI، قادر على الكتابة والبرمجة والتحليل والإجابة على أي سؤال بأسلوب طبيعي وذكي.
        </p>

        {/* Features */}
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {features.map((f,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:22,height:22,borderRadius:"50%",background:"rgba(52,211,153,0.2)",border:"1px solid rgba(52,211,153,0.4)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{color:"#6ee7b7",fontSize:12,fontWeight:700}}>✓</span>
              </div>
              <span style={{color:"rgba(255,255,255,0.8)",fontSize:14,fontWeight:500}}>{f}</span>
            </div>
          ))}
        </div>

        {/* Link */}
        <div style={{marginTop:24,display:"inline-flex",alignItems:"center",gap:8,background:"rgba(52,211,153,0.15)",border:"1px solid rgba(52,211,153,0.3)",borderRadius:12,padding:"10px 18px",width:"fit-content"}}>
          <span style={{color:"#6ee7b7",fontSize:14,fontWeight:700}}>🔗 chat.openai.com</span>
        </div>
      </div>

      {/* Slide counter dots */}
      <div style={{padding:"0 32px 28px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",gap:6}}>
          {[1,2,3,4,5].map(i=>(
            <div key={i} style={{width:i===1?28:8,height:8,borderRadius:4,background:i===1?"#10b981":"rgba(255,255,255,0.2)"}} />
          ))}
        </div>
        <div style={{color:"rgba(255,255,255,0.4)",fontSize:12,fontWeight:600}}>اسحب للتالي 👈</div>
      </div>
    </div>
  );
}
