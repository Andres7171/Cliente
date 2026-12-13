import React, { useEffect, useState } from "react";
import servicioAficiones from "../servicios/servicioAficiones";
import Swal from "sweetalert2";
import Modal from "./Modal";
import AficionConsultar from "./crud-aficion/AficionConsultar";
import "./styles/Aficiones.css";
import AficionesCrear from "./crud-aficion/AficionesCrear";
import AficionesEditar from "./crud-aficion/AficionesEditar";
import AficionesBorrar from "./crud-aficion/AficionesBorrar";

export default function Aficiones() {
  
  const [aficiones,setAficiones]=useState([])
  const [aficionSeleccionada,setAficionSeleccionada]=useState(null)

  const [modales,setModales]=useState({
    crear:false,
    consultar:false,
    editar:false
  })

  const gestionarModal=(tipoModal,estadoAbierto)=>{
    setModales((prevModales)=>({...prevModales,[tipoModal]:estadoAbierto}))
  }

  const consultarAficion=(aficion)=>{
    setAficionSeleccionada(aficion)
    gestionarModal('consultar',true)
  }

  const crearAficion=()=>{
    gestionarModal('crear',true)
  }

  const editarAficion=(aficion)=>{
    setAficionSeleccionada(aficion)
    gestionarModal('editar',true)
  }

  const borrarAficion=(aficion)=>{
    AficionesBorrar(aficion,aficiones,setAficiones)
  }


  
  useEffect(()=>{
    servicioAficiones.getAll()
        .then((response)=>{
            setAficiones(response.data)
        })
        .catch((error)=>{
            Swal.fire({
                title:'Error al cargar los datos',
                text:'No se han podido cargar los datos correctamente , revisa el Servicio.',
                icon:'error'
            })
        })

  },[])
  
    return (
    <section className="aficiones">
      <h1 className="titulo-aficiones">Aficiones</h1>
      <ul className="lista-aficiones">
        {
            aficiones.length <= 0 ? (<p className="aficiones-vacia">No se encontraron aficiones , tienes...</p>)
            :(
                aficiones.map((aficion)=>(
                    <li key={aficion.id} className="aficion">
                        <strong className="nombre-aficion">{aficion.nombre}:</strong><p className="descripcion-aficion">{aficion.descripcion}</p>
                        <div className="botones-aficion">
                            <button className="boton-consultar" onClick={()=>{consultarAficion(aficion)}}>Consultar</button>
                            <button className="boton-editar" onClick={()=>editarAficion(aficion)}>Editar</button>
                            <button className="boton-borrar" onClick={()=>borrarAficion(aficion)}>Borrar</button>
                        </div>
                    </li>
                ))
            )
        }
      </ul>
      <button onClick={crearAficion} className="boton-anadir">Añadir Aficion</button>
      
      <Modal isOpen={modales.consultar} onClose={()=>gestionarModal('consultar',false)}>
        <AficionConsultar aficion={aficionSeleccionada}/>
      </Modal>

      <Modal isOpen={modales.crear} onClose={()=>gestionarModal('crear',false)}>
        <AficionesCrear setAficiones={setAficiones} onClose={()=>gestionarModal('crear',false)} />
      </Modal>

      <Modal isOpen={modales.editar} onClose={()=>gestionarModal('editar',false)}>
        <AficionesEditar aficion={aficionSeleccionada} setAficiones={setAficiones} onClose={()=>gestionarModal('editar',false)} />
      </Modal>
    </section>
  );
}
