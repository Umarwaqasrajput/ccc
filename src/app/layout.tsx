import React from "react";
import "./global.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Stylish Agency</title>
      </head>
      <body>
        {/* Header */}
        <header style={{ background: "rgba(0,0,0,0.4)", padding: "15px 0" }}>
          <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#ffdd57" }}>⚡ Stylish Agency</h1>
            <nav>
              <a href="/" style={{ margin: "0 15px" }}>Home</a>
              <a href="/about" style={{ margin: "0 15px" }}>About</a>
              <a href="/services" style={{ margin: "0 15px" }}>Services</a>
              <a href="/contact" style={{ margin: "0 15px" }}>Contact</a>
            </nav>
          </div>
        </header>

        {/* Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer style={{ background: "rgba(0,0,0,0.6)", color: "#ffdd57", padding: "20px 0", textAlign: "center", marginTop: "40px" }}>
          <p>© 2025 Stylish Agency | Crafted with ⚡ Power</p>
        </footer>
      </body>
    </html>
  );
}
