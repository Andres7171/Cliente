import React from 'react'
import "../styles/AficionConsultar.css";

export default function AficionConsultar({aficion}) {
  return (
    <div className="consulta-aficion">
        <h1 className="titulo-consulta">{aficion.nombre}</h1>
        <p className="descripcion-consulta">{aficion.descripcion}</p>

    </div>
  )
}
