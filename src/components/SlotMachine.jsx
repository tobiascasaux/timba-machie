import { useState } from "react";
import Reel from "./Reel";
import Resultado from "./Resultado";
import timba from "../assets/timba.png";

const simbolos = ["🍒", "🍋", "⭐"];

function SlotMachine() {
  const [reels, setReels] = useState(["❓", "❓", "❓"]);
  const [resultado, setResultado] = useState(null);

  const girar = () => {
    const r1 = simbolos[Math.floor(Math.random() * simbolos.length)];
    const r2 = simbolos[Math.floor(Math.random() * simbolos.length)];
    const r3 = simbolos[Math.floor(Math.random() * simbolos.length)];

    setReels([r1, r2, r3]);

    if (r1 === r2 && r2 === r3) {
      setResultado("GANASTE 2 PESOS MUGRIENTO");
    } else {
      setResultado("PERDISTE MARRON, SEGUI PARA GANAR LA MANUTENCION DE TUS HIJOS");
    }
  };

  return (
    <div className="container">
      {/* 🎰 TÍTULO */}
      <h1 className="titulo">APOSTA TODO NEGRASO</h1>

      {/* 🎡 REELS */}
      <div className="reels-container">
        <Reel simbolo={reels[0]} />
        <Reel simbolo={reels[1]} />
        <Reel simbolo={reels[2]} />
      </div>

      {/* 🎮 BOTÓN */}
      <button onClick={girar} className="boton">
        Gira negro timbero
      </button>

      {/* 🏆 RESULTADO */}
      <div className="resultado-box">
        <Resultado resultado={resultado} />
      </div>

      {/* 💰 MONEDAS */}
      {resultado === "GANASTE 2 PESOS MUGRIENTO" && (
        <div className="coins">
          {Array.from({ length: 60 }).map((_, i) => (
            <span
              key={i}
              className="coin"
              style={{
                left: Math.random() * 100 + "%",
                fontSize: 20 + Math.random() * 110 + "px",
                animationDelay: Math.random() * 1 + "s",
                animationDuration: 1 + Math.random() * 2 + "s"
              }}
            >
              {["💰", "🪙", "💸"][Math.floor(Math.random() * 3)]}
            </span>
          ))}
        </div>
      )}
      {resultado && resultado.includes("PERDISTE") && (
  <img src={timba} alt="perdiste" className="imagen-perder" />
)}
    </div>
  );
}

export default SlotMachine;