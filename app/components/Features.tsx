"use client";

import { Phone, DollarSign, CheckSquare, User, Truck, Car } from "lucide-react";

const features = [
  {
    icon: Phone,
    title: "КОНСУЛЬТАЦИЯ",
    description: "Наши консультанты помогут вам, выбрать машину вашей мечты",
  },
  {
    icon: DollarSign,
    title: "ЦЕНА",
    description: "Самые низкие цены по всему Узбекистану только у нас",
  },
  {
    icon: CheckSquare,
    title: "КАЧЕСТВО",
    description: "Все автомобили проходят тест - драйвы",
  },
  {
    icon: User,
    title: "УВЕРЕННОСТЬ",
    description: "Вы не ошибитесь выбрав нас",
  },
  {
    icon: Truck,
    title: "ЗАКАЗ",
    description: "Мы гарантируем краткий срок на заказы",
  },
  {
    icon: Car,
    title: "ДОСТАВКА",
    description: "Доставка любую точку Узбекистана",
  },
];

export default function Features() {
  return (
    <>
      <style>{`
        .features-section {
          background: #000;
          padding: 60px 16px;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 380px);
          justify-content: center;
          gap: 0;
        }

        .feature-card {
          width: 380px;
          height: 268px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 32px 24px;
          cursor: pointer;
          transition: background 0.3s ease, color 0.3s ease;
          box-sizing: border-box;
        }

        .feature-card:hover {
          background: #fff;
        }

        /* Border: top row bottom border, left col right border */
        .feature-card:nth-child(1),
        .feature-card:nth-child(2),
        .feature-card:nth-child(3) {
          border-bottom: 1px solid white/0;
        }
        .feature-card:nth-child(1),
        .feature-card:nth-child(2),
        .feature-card:nth-child(4),
        .feature-card:nth-child(5) {
          border-right: 1px solid white/0;
        }

        .feature-icon-wrap {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 2px solid #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          transition: border-color 0.3s ease;
          flex-shrink: 0;
        }
        .feature-card:hover .feature-icon-wrap {
          border-color: #000;
        }

        .feature-icon {
          color: #fff;
          transition: color 0.3s ease;
          width: 32px;
          height: 32px;
        }
        .feature-card:hover .feature-icon {
          color: #000;
        }

        .feature-title {
          color: #fff;
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-bottom: 10px;
          transition: color 0.3s ease;
        }
        .feature-card:hover .feature-title {
          color: #000;
        }

        .feature-desc {
          color: #999;
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-size: 13px;
          line-height: 1.6;
          max-width: 200px;
          transition: color 0.3s ease;
        }
        .feature-card:hover .feature-desc {
          color: #555;
        }

        /* Tablet: 2 ustun */
        @media (max-width: 1200px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
            max-width: 700px;
            margin: 0 auto;
          }
          .feature-card {
            width: 100%;
            height: auto;
            min-height: 230px;
          }
          /* Reset borders */
          .feature-card:nth-child(1),
          .feature-card:nth-child(2),
          .feature-card:nth-child(3),
          .feature-card:nth-child(4),
          .feature-card:nth-child(5),
          .feature-card:nth-child(6) {
            border: none;
          }
          /* Tablet borders: 2 ustun */
          .feature-card:nth-child(1),
          .feature-card:nth-child(2),
          .feature-card:nth-child(3),
          .feature-card:nth-child(4) {
            border-bottom: 1px solid rgba(255,255,255,0.12);
          }
          .feature-card:nth-child(odd) {
            border-right: 1px solid rgba(255,255,255,0.12);
          }
        }

        /* Mobile: 1 ustun */
        @media (max-width: 600px) {
          .features-grid {
            grid-template-columns: 1fr;
            max-width: 100%;
          }
          .feature-card {
            width: 100%;
            min-height: 190px;
          }
          /* Reset all borders */
          .feature-card:nth-child(1),
          .feature-card:nth-child(2),
          .feature-card:nth-child(3),
          .feature-card:nth-child(4),
          .feature-card:nth-child(5),
          .feature-card:nth-child(6) {
            border: none;
            border-right: none !important;
          }
          .feature-card:not(:last-child) {
            border-bottom: 1px solid rgba(255,255,255,0.12);
          }
          .feature-icon-wrap {
            width: 64px;
            height: 64px;
          }
          .feature-icon {
            width: 24px;
            height: 24px;
          }
        }
      `}</style>

      <section className="features-section">
        <div className="features-grid -mt-[300px]">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="feature-card">
              <div className="feature-icon-wrap">
                <Icon className="feature-icon" strokeWidth={1.5} />
              </div>
              <h3 className="feature-title">{title}</h3>
              <p className="feature-desc">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}