"use client";
import { useState, useEffect } from "react";

export default function LoadingScreen({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white">
        <div className="animate-spin" style={{ animationDuration: "2s" }}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/800px-Mercedes-Logo.svg.png"
            alt="Mercedes-Benz"
            width={80}
            height={80}
            style={{ objectFit: "contain" }}
          />
        </div>
        <span className="text-white text-sm tracking-widest uppercase mt-6">
          Loading...
        </span>
      </div>
    );
  }

  return <>{children}</>;
}