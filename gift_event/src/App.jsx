import React, { useState } from "react";
import Contador from "./pages/Contador";
import SeleccionRegalos from "./pages/SeleccionRegalos";
import Configuracion from "./pages/Configuracion";

function App() {
  const [pagina, setPagina] = useState("contador"); // "contador" | "seleccion" | "config"
  const [config, setConfig] = useState({
    regalos: [
      "---", "Una almuerzo romantico", "Una cena Romantica", "Un termo de terere",
      "---", "Un kit de cuidado para el pelo", "Un kit de Skincare", "Vale de 400Mil para una tienda",
      "Una cartera", "Perfume de preferencia"
    ],
    tiempo: 5 // segundos
  });

  const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

  return (
    <div className="min-h-screen bg-gray-100 items-center justify-center w-full">
      {pagina === "contador" && (
        <Contador
          tiempo={config.tiempo}
          onFinish={() => setPagina("seleccion")} // ⬅ redirige automáticamente
        />
      )}
      {pagina === "seleccion" && (
        <SeleccionRegalos
          regalos={shuffleArray(config.regalos)}
          maxSeleccion={
            9
          }
          
        />
      )}
      {pagina === "config" && (
        <Configuracion
          config={config}
          setConfig={setConfig}
        />
      )}
    </div>
  );
}

export default App;