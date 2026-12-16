import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Pagina404 from "./components/Pagina404";
import Menu from "./components/Menu";
import Contacto from "./components/Contacto";
import SobreMi from "./components/SobreMi";
import Rutas from "./components/Rutas";

function App() {
  return (
    <>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<Rutas/>} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/sobre-mi" element={<SobreMi />} />
          <Route path="*" element={<Pagina404 />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
