import React, { useState } from 'react'
import Swal from 'sweetalert2'
import '../styles/FormularioAficion.css'
import servicioAficiones from '../../servicios/servicioAficiones'

export default function AficionesCrear({aficiones,setAficiones,onClose}) {
  
    const [errores,setErrores]=useState({})
    
    const [form,setForm]=useState({
        nombre:'',
        descripcion:'',
    })

    const handleChange=(evento)=>{
        const {name,value,type,checked}=evento.target
         setForm({
            ...form,
            [name]: type==='checkbox' ? checked : value
         })

    }
    
    const validar=()=>{
        const nuevosErrores={}
        if(!form.nombre.trim()){
            nuevosErrores.nombre='El nombre es obligatorio' 
        }
        if(form.descripcion.length<1 || form.descripcion.length >100){
            nuevosErrores.descripcion='La descripcion debe ser entre 1 y 100 caracteres' 
        }

        setErrores(nuevosErrores)
        return Object.keys(nuevosErrores).length===0;

    }

    const createAficion=(e)=>{
        e.preventDefault()

        if(validar()){
            const nuevaAficion={
                nombre:form.nombre,
                descripcion:form.descripcion
            }

            servicioAficiones.create(nuevaAficion)
                .then(response=>{
                    Swal.fire({
                        title:'Creada',
                        text:'Aficion creada correctamente'
                    })
                    setForm({
                        nombre:'',
                        descripcion:''
                    })
                    nuevaAficion.id=response.data.id
                    setAficiones((prevAficiones)=>[...prevAficiones,nuevaAficion])
                    onClose()
                })
                .catch(error=>{
                    Swal.fire('Error al crear afición')
                })
        }
    }

    return (
    <>
        <h4 className="titulo-form-aficion">Crear Aficion</h4>
        <form onSubmit={createAficion} action="" className="form-aficion">
            <label htmlFor="" className="label-aficion">Nombre</label>
            <input className="input-aficion" name='nombre' value={form.nombre} onChange={handleChange} type="text" />
            {errores.nombre && <p className="error-aficion">{errores.nombre}</p>}

            <label htmlFor="" className="label-aficion">Descripcion</label>
            <input className="input-aficion" name='descripcion' value={form.descripcion} onChange={handleChange} type=""/>
            {errores.descripcion && <p className="error-aficion">{errores.descripcion}</p>}

            <button type='submit' className="boton-guardar">Crear</button>

        </form>
    </>
  )
}
