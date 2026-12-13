import React, { useState } from 'react'
import Swal from 'sweetalert2'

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

    const createAficion=()=>{
        if(validar===false){
            Swal.fire({
                title:'Hay errores en el Formulario',
                text:``
            })
        }
    }

    return (
    <>
        <h4>Crear Aficion</h4>
        <form onSubmit={createAficion} action="">
            <label htmlFor="">Nombre</label>
            <input type="text" />

            <label htmlFor="">Descripcion</label>
            <input type=""/>

            <button type='submit'>Crear</button>

        </form>
    </>
  )
}
