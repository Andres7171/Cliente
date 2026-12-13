import React from "react";
import "./styles/ListaTareas.css";

export default function ListaTareas({ tareas,eliminarTarea, toogleCompletada }) {
  return (
    <section className="lista-tareas">
      <h1 className="titulo-lista">Mi Lista de Tareas</h1>
      {tareas.length === 0 ? (<p className="lista-vacia">Aun no tienes tareas</p>) 
      : (
        <ul className="lista">
          {tareas.map((tarea, index) => {
            return (
              <li key={tarea.id} className={tarea.completada ? "tarea completada" : "tarea"}>
                <span className="texto-tarea">{tarea.texto}</span>


                    <button className="boton-completar" onClick={()=>toogleCompletada(tarea.id)}>{tarea.completada===true ? 'Hecha':'Terminar'}</button>

                <button className="boton-eliminar" onClick={()=>eliminarTarea(tarea.id)}>X</button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
