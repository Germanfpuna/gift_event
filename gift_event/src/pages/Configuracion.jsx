import React, { useState } from "react";

export default function Configuracion({ config, setConfig }) {
  const [tiempo, setTiempo] = useState(config.tiempo);
  const [regalos, setRegalos] = useState([...config.regalos]);

  const guardar = () => {
    setConfig({ tiempo: parseInt(tiempo), regalos });
    alert("Configuración guardada!");
  };

  return (
    <div className="flex flex-col gap-2 p-4 bg-white shadow-lg">
      <label>Tiempo del contador (segundos)</label>
      <input
        type="number"
        value={tiempo}
        onChange={(e) => setTiempo(e.target.value)}
        className="border p-1"
      />
      <label>Regalos:</label>
      {regalos.map((r, i) => (
        <input
          key={i}
          value={r}
          onChange={(e) => {
            const nuevaLista = [...regalos];
            nuevaLista[i] = e.target.value;
            setRegalos(nuevaLista);
          }}
          className="border p-1"
        />
      ))}
      <button onClick={guardar} className="bg-blue-500 text-white p-2 mt-2">
        Guardar
      </button>
    </div>
  );
}