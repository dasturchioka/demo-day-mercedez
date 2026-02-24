// @ts-nocheck
"use client";
import Link from "next/link";
import { useState } from "react";
import { MapPin, Phone, Mail, ChevronRight, Home } from "lucide-react";

const workingHours = [
  { day: "Понедельник", hours: "9.00 - 18.00" },
  { day: "Вторник",     hours: "9.00 - 18.00" },
  { day: "Среда",       hours: "9.00 - 18.00" },
  { day: "Четверг",     hours: "9.00 - 18.00" },
  { day: "Пятница",     hours: "9.00 - 18.00" },
  { day: "Суббота",     hours: "9.00 - 16.00" },
  { day: "Воскресенье", closed: true },
];

const topics = [
  { value: "",        label: "---" },
  { value: "sales",   label: "Продажи" },
  { value: "service", label: "Сервис" },
  { value: "parts",   label: "Запчасти" },
  { value: "other",   label: "Другое" },
];

const inputStyle = {
  background: "transparent",
  border: "1px solid #3a3a3a",
  color: "#ccc",
  fontSize: "13px",
  padding: "12px 14px",
  width: "100%",
  outline: "none",
  marginBottom: "1px",
  boxSizing: "border-box",
};

function ContactRow({ icon, title, text }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "16px", marginBottom: "22px" }}>
      <div
        style={{
          width: "44px", height: "44px", borderRadius: "50%",
          border: "2px solid #555", background: "#111",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <p style={{ color: "#fff", fontWeight: "700", fontSize: "12.5px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "3px" }}>
          {title}
        </p>
        <p style={{ color: "#aaa", fontSize: "12px" }}>{text}</p>
      </div>
    </div>
  );
}

export default function ContactsPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: "", message: "" });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert("Ваше сообщение отправлено!"); };

  return (
    <div style={{ minHeight: "100vh", background: "#000", fontFamily: "'Segoe UI', Tahoma, sans-serif" }}>

      {/* ── HERO BANNER ── */}
      <div className="bg-fixed"
        style={{
          position: "sticky", height: "250px", display: "flex", alignItems: "center" ,
          backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/about3.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        {/* centered title */}
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <h1 style={{ color: "#fff", fontWeight: "700", fontSize: "26px", letterSpacing: "0.18em", textTransform: "uppercase", margin: 0 }}>
              КОНТАКТЫ
            </h1>
          </div>
          {/* breadcrumb */}
          <nav style={{ position: "absolute", right: "48px", display: "flex", alignItems: "center", gap: "4px", color: "#ccc", fontSize: "13px" }}>
            <Link href="/" className="flex items-center"><Home size={13} color="#fff" />
            <span style={{ color: "#fff", marginLeft: "4px" }}>Bosh Sahifa</span></Link>
            <ChevronRight size={13} />
            <span>Контакты</span>
          </nav>
      </div>

      {/* ── CONTENT ── */}
      <div style={{ background: "#000", paddingTop: "56px", paddingBottom: "64px" }}>

        {/* sub-header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <p style={{ color: "#777", fontSize: "12px", marginBottom: "6px" }}>Обратная связь</p>
          <h2 style={{ color: "#fff", fontWeight: "700", fontSize: "20px", letterSpacing: "0.04em", textTransform: "uppercase", margin: 0 }}>
            МЫ ОТВЕТИМ НА ВАШИ ВОПРОСЫ В ТЕЧЕНИЕ СУТКИ!
          </h2>
          <div style={{ width: "36px", height: "2px", background: "#555", margin: "12px auto 0" }} />
        </div>

        {/* two-column */}
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px", display: "flex", gap: "40px" }}>

          {/* FORM */}
          <form onSubmit={handleSubmit} style={{ flex: "1 1 0", display: "flex", flexDirection: "column", gap: 0 }}>
            <input type="text"  name="name"    value={form.name}    onChange={handleChange} placeholder="Имя и Фамилия"  style={inputStyle} />
            <input type="email" name="email"   value={form.email}   onChange={handleChange} placeholder="Email"           style={inputStyle} />
            <input type="tel"   name="phone"   value={form.phone}   onChange={handleChange} placeholder="Телефон номер"  style={inputStyle} />

            <div style={{ position: "relative", marginBottom: "1px" }}>
              <select name="topic" value={form.topic} onChange={handleChange}
                style={{ ...inputStyle, marginBottom: 0, appearance: "none", cursor: "pointer", background: "#000" }}
              >
                {topics.map((t) => (
                  <option key={t.value} value={t.value} style={{ background: "#111" }}>{t.label}</option>
                ))}
              </select>
              <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#666", pointerEvents: "none", fontSize: "11px" }}>▾</span>
            </div>

            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Ваше сообщение" rows={8}
              style={{ ...inputStyle, resize: "none", height: "180px" }}
            />

            <button type="submit"
              style={{
                background: "#111", border: "1px solid #333", color: "#fff",
                fontSize: "13px", padding: "12px", width: "100%",
                cursor: "pointer", letterSpacing: "0.05em",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#222")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#111")}
            >
              Отправить
            </button>
          </form>

          {/* CONTACT INFO */}
          <div style={{ width: "280px", flexShrink: 0 }}>
            <ContactRow icon={<MapPin size={17} color="#fff" />}  title="АДРЕС"         text="Узбекистан, г.Коканд, ул. Туркистон 1А" />
            <ContactRow icon={<Phone  size={17} color="#fff" />}  title="ТЕЛЕФОН НОМЕР" text="+998 90 000 01 00" />
            <ContactRow icon={<Mail   size={17} color="#fff" />}  title="EMAIL"         text="info@mercedes-benz-uzbekistan.uz" />

            {/* Working hours */}
            <div style={{ marginTop: "28px" }}>
              <p style={{ color: "#fff", fontWeight: "700", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "6px" }}>
                ВРЕМЯ РАБОТЫ
              </p>
              <div style={{ width: "32px", height: "2px", background: "#555", marginBottom: "14px" }} />
              {workingHours.map(({ day, hours, closed }) => (
                <div key={day} style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px", marginBottom: "5px" }}>
                  <span style={{ color: "#fff", fontWeight: "600" }}>{day}</span>
                  <span style={{ color: "#aaa" }}>{closed ? "Закрыто" : hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── FULL-WIDTH MAP ── */}
      <div style={{ width: "100%", height: "340px" }}>
        <iframe
          title="Mercedes-Benz Kokand"
          src="https://maps.google.com/maps?q=40.5296,70.9415&z=14&output=embed"
          width="100%" height="100%"
          style={{ border: 0, display: "block" }}
          allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}