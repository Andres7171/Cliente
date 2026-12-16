import React, { useEffect, useState } from "react";
import servicioRutas from "../servicios/servicioRutas";
import Swal from "sweetalert2";
import Modal from "./Modal";
import RutaConsultar from "./crud-ruta/RutaConsultar";
import "./styles/Rutas.css";
import RutasCrear from "./crud-ruta/RutasCrear";
import RutasEditar from "./crud-ruta/RutasEditar";
import RutasBorrar from "./crud-ruta/RutasBorrar";

export default function Rutas() {

  const [rutas,setRutas]=useState([])
  const [rutaSeleccionada,setRutaSeleccionada]=useState(null)

  const [modales,setModales]=useState({
    crear:false,
    consultar:false,
    editar:false
  })

  const gestionarModal=(tipoModal,estadoAbierto)=>{
    setModales((prevModales)=>({...prevModales,[tipoModal]:estadoAbierto}))
  }

  const consultarRuta=(ruta)=>{
    setRutaSeleccionada(ruta)
    gestionarModal('consultar',true)
  }

  const crearRuta=()=>{
    gestionarModal('crear',true)
  }

  const editarRuta=(ruta)=>{
    setRutaSeleccionada(ruta)
    gestionarModal('editar',true)
  }

  const borrarRuta=(ruta)=>{
    RutasBorrar(ruta,rutas,setRutas)
  }

  useEffect(()=>{
    servicioRutas.getAll()
        .then((response)=>{
            setRutas(response.data)
        })
        .catch((error)=>{
            Swal.fire({
                title:'Error al cargar los datos',
                text:'No se han podido cargar las rutas, revisa que el json-server esté encendido.',
                icon:'error'
            })
        })

  },[])

    return (
    <section className="rutas">
      <h1 className="titulo-rutas">Rutas de Montaña</h1>
      {
          rutas.length <= 0 ? (<p className="rutas-vacia">No se encontraron rutas, añade la primera.</p>)
          :(
            <ul className="lista-rutas">
              {
                rutas.map((ruta)=>(
                    <li key={ruta.id} className="ruta">
                        <img className="imagen-ruta" src={ruta.imagen} alt={ruta.nombre} />
                        <div className="info-ruta">
                            <strong className="nombre-ruta">{ruta.nombre}</strong>
                            <p className="ubicacion-ruta">{ruta.ubicacion}</p>
                            <div className="datos-ruta">
                                <span className="dato">{ruta.altura} m</span>
                                <span className="dato">{ruta.duracion} h</span>
                                <span className="dato dificultad">{ruta.dificultad}</span>
                            </div>
                            <div className="botones-ruta">
                                <button className="boton-consultar" onClick={()=>{consultarRuta(ruta)}}>Consultar</button>
                                <button className="boton-editar" onClick={()=>editarRuta(ruta)}>Editar</button>
                                <button className="boton-borrar" onClick={()=>borrarRuta(ruta)}>Borrar</button>
                            </div>
                        </div>
                    </li>
                ))
              }
            </ul>
          )
      }
      <button onClick={crearRuta} className="boton-anadir">Añadir Ruta</button>

      <Modal isOpen={modales.consultar} onClose={()=>gestionarModal('consultar',false)}>
        <RutaConsultar ruta={rutaSeleccionada}/>
      </Modal>

      <Modal isOpen={modales.crear} onClose={()=>gestionarModal('crear',false)}>
        <RutasCrear setRutas={setRutas} onClose={()=>gestionarModal('crear',false)} />
      </Modal>

      <Modal isOpen={modales.editar} onClose={()=>gestionarModal('editar',false)}>
        <RutasEditar ruta={rutaSeleccionada} setRutas={setRutas} onClose={()=>gestionarModal('editar',false)} />
      </Modal>
    </section>
  );
}
