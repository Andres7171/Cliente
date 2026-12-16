import React from 'react'
import "../styles/RutaConsultar.css";

export default function RutaConsultar({ruta}) {
  return (
    <div className="consulta-ruta">
        <img className="imagen-consulta" src={ruta.imagen} alt={ruta.nombre} />
        <h1 className="titulo-consulta">{ruta.nombre}</h1>
        <p className="ubicacion-consulta">{ruta.ubicacion}</p>

        <div className="datos-consulta">
            <div className="dato-consulta">
                <p className="etiqueta-consulta">Altura</p>
                <p className="valor-consulta">{ruta.altura} m</p>
            </div>
            <div className="dato-consulta">
                <p className="etiqueta-consulta">Duración</p>
                <p className="valor-consulta">{ruta.duracion} h</p>
            </div>
            <div className="dato-consulta">
                <p className="etiqueta-consulta">Dificultad</p>
                <p className="valor-consulta">{ruta.dificultad}</p>
            </div>
        </div>

        <p className="descripcion-consulta">{ruta.descripcion}</p>
    </div>
  )
}
