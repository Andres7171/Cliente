import React, { useState } from "react";
import "./styles/FormularioTarea.css";

export default function FormularioTarea({ agregarTarea }) {
  const [texto, setTexto] = useState("");

  const añadirTarea = (evento) => {
    evento.preventDefault();
    agregarTarea(texto);
    setTexto('')
    
  };

  return (
    <section className="formulario-tarea">
      <h1 className="titulo-formulario">FormularioTarea</h1>
      <form onSubmit={añadirTarea} action="" className="form-tarea">
        <label htmlFor="" className="label-tarea">
          Tarea:
        </label>
        <input
          type="text"
          className="input-tarea"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
          }}
        />
        <button type="submit" className="boton-tarea">
          Añadir
        </button>
      </form>
    </section>
  );
}
