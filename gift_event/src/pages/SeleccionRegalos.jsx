import React, { useState } from "react";
import "./SeleccionRegalos.css";

export default function SeleccionRegalos({ regalos, maxSeleccion, onFinish }) {
  const [seleccionados, setSeleccionados] = useState([]);
  const [flipped, setFlipped] = useState([]);

  const toggleRegalo = (index) => {
    if (seleccionados.includes(index)) return;
    if (seleccionados.length >= maxSeleccion) return;

    setSeleccionados([...seleccionados, index]);
    setFlipped([...flipped, index]);

    if (seleccionados.length + 1 === maxSeleccion) {
      const noSeleccionados = regalos.filter((_, i) => ![...seleccionados, index].includes(i));
      const blob = new Blob([noSeleccionados.join("\n")], { type: "text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "regalos_para_el_8.txt";
      a.click();
      onFinish();
    }
  };

  return (
    <div className="seleccion-container">
      <h1 className="title">Selecciona tus regalos</h1>

      <div className="grid-container">
        {regalos.map((regalo, index) => (
          <div
            key={index}
            className={`flip-card regalo ${flipped.includes(index) ? "flipped" : ""}`}
            onClick={() => toggleRegalo(index)}
          >
            <div className="flip-card-inner">
              <div className="flip-card-front" hover='{index}'>
                <img 
                  src="/caja-de-regalo.png" 
                  alt={`Regalo ${index + 1}`}
                  className="gift-image regalito"
                />
                <span className="gift-text-span">Regalo {index + 1}</span>
              </div>
              
              
              {/* Cara trasera - Texto legible */}
              <div className="flip-card-back">
                <div className="gift-text">{regalo}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="counter">
        Selecciona hasta {maxSeleccion} regalos
      </p>
    </div>
  );
}
