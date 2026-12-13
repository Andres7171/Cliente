import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Pagina404 from "./components/Pagina404";
import axios from "axios";
import { useState } from "react";
import Menu from "./components/Menu";
import Contacto from "./components/Contacto";
import SobreMi from "./components/SobreMi";
import Swal from "sweetalert2";
import Aficiones from "./components/Aficiones";

function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Ir al gimnasio", completada: true },
    { id: 2, texto: "Hacer ejercicio de DWEC", completada: true },
    { id: 3, texto: "Ir al cine", completada: false },
  ]);

  function agregarTarea(textoTarea) {
    if (!textoTarea.trim()) {
      
      return;
    }
    if(textoTarea==='' || textoTarea===null){
      Swal.fire({
        title:'No se ha podido añadir la Tarea',
        text:'Debes escribir algo para poder añadir una tarea.No se aceptan formularios vacios',
        icon:"warning"
      })
      return
    }

    let nuevaTarea = {
      id: crypto.randomUUID(),
      texto: textoTarea.trim(),
      completada: false,
    };

    setTareas((oldTareas) => [...oldTareas, nuevaTarea]);
    Swal.fire({
          title: "Nueva Tarea Añadida",
          text: `Has añadido la tarea ${textoTarea}`,
          icon: "success",
        });
  }

  function eliminarTarea(idTarea) {
    alert("vas a eliminar una tarea");
    setTareas((oldTareas)=>oldTareas.filter(tarea=>tarea.id!==idTarea)
    )
  }

  function toogleCompletada(id) {
    setTareas((oldTareas)=>
      oldTareas.map(tarea=>
        tarea.id===id ? {...tarea, completada:!tarea.completada}: tarea
      )
    )
  }
  return (
    <>
      <BrowserRouter>
        <h1>Menu</h1>
        <Menu />
        <Routes>
          <Route
            path="/"
            element={<Home tareas={tareas} agregarTarea={agregarTarea} eliminarTarea={eliminarTarea} toogleCompletada={toogleCompletada} />}
          />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/sobre-mi" element={<SobreMi />} />
          <Route path="/aficiones" element={<Aficiones/>} />
          <Route path="*" element={<Pagina404 />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
