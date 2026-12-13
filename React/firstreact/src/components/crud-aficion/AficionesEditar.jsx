import React, { useState } from 'react'
import servicioAficiones from '../../servicios/servicioAficiones'
import Swal from 'sweetalert2'
import '../styles/FormularioAficion.css'

export default function AficionesEditar({aficion,setAficiones,onClose}) {
  
    const [errores,setErrores]=useState({})
    const [form,setForm]=useState({
        nombre:aficion.nombre,
        descripcion:aficion.descripcion
    })

    const handleChange=(evento)=>{
        const {name,value,type,checked}=evento.target
        setForm({
            ...form,
            [name]:type==='checkbox'?checked:value
        })
    }

    const validar=()=>{
        const nuevosErrores={}

        if(!form.nombre.trim()){
            nuevosErrores.nombre='El nombre no puede quedar en blanco'
        }

        if(form.descripcion.length===0 || form.descripcion.length >100){
            nuevosErrores.descripcion='La descripcion debe tener de 0-100 caracteres'
        }

        setErrores(nuevosErrores)

        return Object.keys(nuevosErrores).length===0
    }

  const updateAficion=(e)=>{
    e.preventDefault()

    if(validar()){
        const aficionEditada={
            nombre:form.nombre,
            descripcion:form.descripcion
        }

        servicioAficiones.update(aficion.id,aficionEditada)
            .then(response=>{
                Swal.fire('Aficion editada correctamente')
                servicioAficiones.getAll()
                .then(response=>{
                    setAficiones(response.data)
                    onClose()
                })
                
                .catch(error=>{
                    Swal.fire('Error al cargar aficiones tras la edicion')
                })
            }).catch(error=>{
                Swal.fire('Error al crear la aficion')
            })
        
        
            
    }

  }
  
  
    return (
    <>
        <h4 className="titulo-form-aficion">Editar Aficion</h4>
        <form onSubmit={updateAficion} action="" className="form-aficion">
            <label htmlFor="" className="label-aficion">Nombre</label>
            <input className="input-aficion" name='nombre' value={form.nombre} onChange={handleChange} type="text" />
            {errores.nombre && <p className="error-aficion">{errores.nombre}</p>}

            <label htmlFor="" className="label-aficion">Descripcion</label>
            <input className="input-aficion" name='descripcion' value={form.descripcion} onChange={handleChange} type="text" />
            {errores.descripcion && <p className="error-aficion">{errores.descripcion}</p>}

            <button type='submit' className="boton-guardar">Editar</button>
        </form>
    </>
  )
}
