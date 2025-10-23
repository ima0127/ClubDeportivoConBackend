import { useState } from "react";
import Reservas from "./Reservas";
import ReservasPendientes from "./components/ReservasPendientes";
import ReservasHechas from "./components/ReservasHechas";

function App() {
  const [pestaña, setPestaña] = useState("form"); 

  return (
    <div>

      {pestaña === "form" && <Reservas />}
      {pestaña === "pendientes" && <ReservasPendientes />}
      {pestaña === "hechas" && <ReservasHechas />}
      <nav class="navMenu">
        <button class = "btnFunciones" onClick={() => setPestaña("form")}>Reservar</button>
        <button class = "btnFunciones" onClick={() => setPestaña("pendientes")}>Pendientes</button>
        <button class = "btnFunciones" onClick={() => setPestaña("hechas")}>Hechas</button>
      </nav>
    </div>
  );
}

export default App;


