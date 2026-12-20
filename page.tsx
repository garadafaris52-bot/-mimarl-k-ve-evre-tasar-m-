"use client";

import React, { useState } from "react";

export default function PlatformHome() {
  const [lang, setLang] = useState<"ar" | "en" | "tr">("ar");
  const [selectedTerm, setSelectedTerm] = useState<string>("مخطط تنفيذي");

  const translations = {
    ar: {
      title: "منصة هندسة التصميم الداخلي",
      subtitle: "إدارة المشاريع، المناهج، والمصطلحات التخصصية",
      studio: "الاستوديو الهندسي",
      curriculum: "المنهج الأكاديمي",
      terminology: "المصطلحات الثنائية",
      terms: {
        "مخطط تنفيذي": "Execution Plan",
        "قطاع معماري": "Architectural Section",
        "منظور ثلاثي": "3D Perspective",
      },
    },
    en: {
      title: "Interior Architecture Platform",
      subtitle: "Managing Projects, Curriculum, and Specialized Terminology",
      studio: "Design Studio",
      curriculum: "Academic Curriculum",
      terminology: "Dual-Layer Terminology",
      terms: {
        "مخطط تنفيذي": "Execution Plan",
        "قطاع معماري": "Architectural Section",
        "منظور ثلاثي": "3D Perspective",
      },
    },
    tr: {
      title: "İç Mimarlık Platformu",
      subtitle: "Projeler, Müfredat ve Uzmanlık Terimleri Yönetimi",
      studio: "Tasarım Stüdyosu",
      curriculum: "Akademik Müfredat",
      terminology: "Çift Katmanlı Terimler",
      terms: {
        "مخطط تنفيذي": "Uygulama Planı",
        "قطاع معماري": "Mimari Kesit",
        "منظور ثلاثي": "3D Perspektif",
      },
    },
  };

  const t = translations[lang];

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: "1200px", margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #ccc", paddingBottom: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", margin: 0 }}>{t.title}</h1>
          <p style={{ color: "#666" }}>{t.subtitle}</p>
        </div>
        <div>
          <button onClick={() => setLang("ar")} style={buttonStyle(lang === "ar")}>العربية</button>
          <button onClick={() => setLang("en")} style={buttonStyle(lang === "en")}>English</button>
          <button onClick={() => setLang("tr")} style={buttonStyle(lang === "tr")}>Türkçe</button>
        </div>
      </header>

      <main style={{ marginTop: "2rem", display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        <section style={{ border: "1px solid #eee", padding: "1.5rem", borderRadius: "8px" }}>
          <h2>{t.studio}</h2>
          <div style={{ marginTop: "1rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} style={{ border: "1px solid #ddd", padding: "1rem", borderRadius: "4px" }}>
                <h3>مشروع رقم {i}</h3>
                <p>تفاصيل المشروع والمراجعات الأكاديمية ستظهر هنا.</p>
              </div>
            ))}
          </div>
        </section>

        <aside style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div style={{ border: "1px solid #eee", padding: "1.5rem", borderRadius: "8px" }}>
            <h2>{t.terminology}</h2>
            <select 
              value={selectedTerm} 
              onChange={(e) => setSelectedTerm(e.target.value)}
              style={{ width: "100%", padding: "0.5rem", marginTop: "1rem" }}
            >
              <option value="مخطط تنفيذي">مخطط تنفيذي</option>
              <option value="قطاع معماري">قطاع معماري</option>
              <option value="منظور ثلاثي">منظور ثلاثي</option>
            </select>
            <div style={{ marginTop: "1rem", background: "#f9f9f9", padding: "1rem", borderRadius: "4px" }}>
              <strong>المصطلح:</strong> {selectedTerm}
              <br />
              <strong>الترجمة:</strong> {t.terms[selectedTerm as keyof typeof t.terms]}
            </div>
          </div>

          <div style={{ border: "1px solid #eee", padding: "1.5rem", borderRadius: "8px" }}>
            <h2>{t.curriculum}</h2>
            <p>الوصول إلى المواد الدراسية، الوحدات، والمخرجات التعليمية.</p>
          </div>
        </aside>
      </main>
    </div>
  );
}

function buttonStyle(active: boolean): React.CSSProperties {
  return {
    marginLeft: "0.5rem",
    padding: "0.5rem 1rem",
    border: "none",
    borderRadius: "4px",
    background: active ? "#333" : "#eee",
    color: active ? "#fff" : "#333",
    cursor: "pointer",
  };
}
