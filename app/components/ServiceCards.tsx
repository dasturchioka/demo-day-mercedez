"use client";

import { useState } from "react";

const cards = [
  {
    id: 1,
    title: "МАГАЗИН",
    subtitle: "НАШ ОФИЦИАЛЬНЫЙ ДИЛЕРСКИЙ МАГАЗИН",
    buttonText: "Посмотреть",
    badge: null,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/banner3.webp",
  },
  {
    id: 2,
    title: "ТЕСТ ДРАЙВ",
    subtitle: "ХОТИТЕ ПОТЕСТИТЬ АВТОМОБИЛЬ, ТЕСТ ДРАЙВ К ВАШИМ УСЛУГАМ",
    buttonText: "Записаться",
    badge: null,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/banner1.webp",
  },
  {
    id: 3,
    title: "АКСЕССУАРЫ",
    subtitle: "МЫ ПРЕДЛАГАЕМ ВАМ НАШИ АКСЕССУАРЫ",
    buttonText: "Посмотреть",
    badge: null,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/banner2.webp",
  },
];

export default function ServiceCards() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <style>{`
        .service-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          width: 100%;
        }
        .service-card {
          position: relative;
          height: 220px;
          overflow: hidden;
          cursor: pointer;
        }
        .service-card:not(:last-child) {
          border-right: 1px solid rgba(80,80,80,0.4);
        }
        .service-card img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.7s ease;
        }
        .service-card:hover img {
          transform: scale(1.06);
        }

        /* Tablet: 2 ustun */
        @media (max-width: 1024px) {
          .service-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .service-card:not(:last-child) {
            border-right: none;
          }
          .service-card:nth-child(1),
          .service-card:nth-child(3) {
            border-right: 1px solid rgba(80,80,80,0.4);
          }
          .service-card:nth-child(1),
          .service-card:nth-child(2) {
            border-bottom: 1px solid rgba(80,80,80,0.4);
          }
          .service-card {
            height: 240px;
          }
        }

        /* Mobile: 1 ustun */
        @media (max-width: 640px) {
          .service-grid {
            grid-template-columns: 1fr;
          }
          .service-card:not(:last-child) {
            border-right: none !important;
            border-bottom: 1px solid rgba(80,80,80,0.4);
          }
          .service-card {
            height: 200px;
          }
        }
      `}</style>

      <section style={{ width: "100%", backgroundColor: "#000" }}>
        <div className="service-grid">
          {cards.map((card) => (
            <div
              key={card.id}
              className="service-card"
              onMouseEnter={() => setHovered(card.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Rasm */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={card.image} alt={card.title} />

              {/* Dark overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    hovered === card.id
                      ? "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.50) 55%, rgba(0,0,0,0.82) 100%)"
                      : "linear-gradient(to bottom, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0.92) 100%)",
                  transition: "background 0.5s",
                }}
              />

              {/* SALE badge */}
              {card.badge && (
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    zIndex: 20,
                    background: "#cc2200",
                    color: "#fff",
                    fontSize: 9,
                    fontWeight: 900,
                    padding: "4px 6px",
                    letterSpacing: "0.05em",
                    lineHeight: 1.3,
                    textAlign: "center",
                    whiteSpace: "pre-line",
                    fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  }}
                >
                  {card.badge}
                </div>
              )}

              {/* Kontent */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 10,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  paddingBottom: 28,
                  paddingLeft: 16,
                  paddingRight: 16,
                  textAlign: "center",
                }}
              >
                <h2
                  style={{
                    color: "#fff",
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    marginBottom: 6,
                    textShadow: "0 1px 8px rgba(0,0,0,0.9)",
                    fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  }}
                >
                  {card.title}
                </h2>

                <p
                  style={{
                    color: "#bbb",
                    fontSize: 9.5,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 14,
                    lineHeight: 1.6,
                    maxWidth: 240,
                    textShadow: "0 1px 4px rgba(0,0,0,0.9)",
                    fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  }}
                >
                  {card.subtitle}
                </p>

                <button
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: hovered === card.id ? "#000" : "#fff",
                    background: hovered === card.id ? "#fff" : "transparent",
                    border: "1px solid",
                    borderColor: hovered === card.id ? "#fff" : "rgba(255,255,255,0.65)",
                    padding: "7px 18px",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  }}
                >
                  {card.buttonText}
                  <span style={{ fontSize: 13, lineHeight: 1 }}>»</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}