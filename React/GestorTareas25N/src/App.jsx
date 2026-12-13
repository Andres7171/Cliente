import { useState } from "react";
import "./App.css";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Inicio from "./componentes/Inicio";
import Contacto from "./componentes/Contacto";
import Sobremi from "./componentes/Sobremi";
import Menu from "./componentes/Menu";
// import ListaTareas from './componente/ListaTareas';

function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Ir al gimnasio", completada: true },
    { id: 2, texto: "Hacer ejercicio de DWEC", completada: true },
    { id: 3, texto: "Ir al cine", completada: false },
  ]);

  /*agregarTarea(texto) */

  const agregarTarea = (texto) => {
    if (!texto.trim()) return; // evita tareas vacías

    const nuevaTarea = {
      id: crypto.randomUUID(), // o Date.now() si prefieres
      texto: texto.trim(),
      completada: false, // las nuevas tareas empiezan sin completar
    };

    setTareas((prevTareas) => [...prevTareas, nuevaTarea]);
  };
  /*EliminarTarea(id) */

  const eliminarTarea=(id)=>{

    alert("Vas a eliminar la tarea")

  }

  /*togglecompletada() */

  return (
    <>
    <BrowserRouter>
    <Menu/>
    <Routes>      
       <Route path="/" element={<Inicio agregarTarea={agregarTarea} tareas={tareas} eliminarTarea={eliminarTarea}/>} />
       <Route path="/contacto" element={<Contacto />} />
       <Route path="/sobre-mi" element={<Sobremi />} />
    </Routes>
       
    
    </BrowserRouter>  
    </>
  );
}

export default App;
