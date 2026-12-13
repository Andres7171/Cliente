import React from 'react'
import "./styles/Contador.css";

export default function Contador({tareas}) {
  let tareasTerminadas=0
  let tareasPendientes=0

  tareas.map((tarea,index)=>{
    if(tarea.completada===true){
        tareasTerminadas++
    }else{tareasPendientes++}
  })
  
    return (
    <section className="contador">
        <h1 className="titulo-contador">Resumen de tareas</h1>
        <div className="stats">
            <div className="stat">
                <p className="etiqueta">Total</p>
                <p className="numero">{tareas.length}</p>
            </div>

            <div className="stat pendientes">
                <p className="etiqueta">Pendientes</p>
                <p className="numero">{tareasPendientes}</p>
            </div>

            <div className="stat terminadas">
                <p className="etiqueta">Terminadas</p>
                <p className="numero">{tareasTerminadas}</p>
            </div>
        </div>

    </section>
  )
}
