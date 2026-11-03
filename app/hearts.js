"use client";

import { useEffect } from "react";

const simbolos = ["❤", "♥", "❥", "💕"];

export default function Hearts() {
  useEffect(() => {
    const id = setInterval(() => {
      const c = document.createElement("span");
      c.className = "flutuante";
      c.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
      c.style.left = Math.random() * 100 + "vw";
      c.style.fontSize = 14 + Math.random() * 26 + "px";
      c.style.animationDuration = 6 + Math.random() * 6 + "s";
      c.addEventListener("animationend", () => c.remove());
      document.body.appendChild(c);
    }, 350);
    return () => clearInterval(id);
  }, []);

  return null;
}
