import { useState } from 'react';
import ListaTareas from "./ListaTareas";
import FormularioTarea from "./FormularioTarea";
import Contador from "./Contador";
import "./estilos/Inicio.css";

function Inicio({ tareas, agregarTarea, eliminarTarea }) {
  return (
    <main className="inicio">
      <header className="inicio__header">
        <h1 className="inicio__title">Gestor de Tareas</h1>
        <p className="inicio__subtitle">Organiza tu día, una tarea a la vez</p>
      </header>

      <section className="inicio__formulario">
        <FormularioTarea agregarTarea={agregarTarea} />
      </section>

      <section className="inicio__lista">
        <ListaTareas tareas={tareas} eliminarTarea={eliminarTarea} />
      </section>

      <aside className="inicio__contador">
        <Contador tareas={tareas} />
      </aside>
    </main>
  );
}

export default Inicio;