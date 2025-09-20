export default function HomePage() {
  return (
    <div className="container" style={{ textAlign: "center", padding: "70px 20px" }}>
      <h2 style={{ fontSize: "40px", fontWeight: "bold", marginBottom: "20px" }}>
        Welcome to <span style={{ color: "#ffdd57" }}>Stylish Agency</span>
      </h2>
      <p style={{ fontSize: "18px", marginBottom: "30px", maxWidth: "700px", marginInline: "auto" }}>
        We are a creative team delivering modern designs, apps, and digital marketing solutions.  
        Let's make your brand shine with our stylish touch!
      </p>
      <a href="/services" className="btn">Discover Services</a>

      {/* Services Section */}
      <div style={{ marginTop: "70px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "30px" }}>
        <div style={{ background: "rgba(255,255,255,0.1)", padding: "25px", borderRadius: "15px", transition: "0.3s", cursor: "pointer" }}>
          <h3 style={{ marginBottom: "10px", color: "#ffdd57" }}>🎨 Creative Design</h3>
          <p>Eye-catching and stylish website designs that attract users.</p>
        </div>
        <div style={{ background: "rgba(255,255,255,0.1)", padding: "25px", borderRadius: "15px", transition: "0.3s", cursor: "pointer" }}>
          <h3 style={{ marginBottom: "10px", color: "#ffdd57" }}>📱 Mobile Apps</h3>
          <p>Beautiful & functional apps for iOS and Android platforms.</p>
        </div>
        <div style={{ background: "rgba(255,255,255,0.1)", padding: "25px", borderRadius: "15px", transition: "0.3s", cursor: "pointer" }}>
          <h3 style={{ marginBottom: "10px", color: "#ffdd57" }}>🚀 Digital Growth</h3>
          <p>Boost your online reach with SEO, Ads & smart strategies.</p>
        </div>
      </div>
    </div>
  );
}
