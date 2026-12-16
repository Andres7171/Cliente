import React, { useState } from 'react'
import Swal from 'sweetalert2'
import '../styles/FormularioRuta.css'
import servicioRutas from '../../servicios/servicioRutas'

export default function RutasCrear({setRutas,onClose}) {

    const [errores,setErrores]=useState({})

    const [form,setForm]=useState({
        nombre:'',
        ubicacion:'',
        dificultad:'',
        altura:'',
        duracion:'',
        imagen:'',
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
            nuevosErrores.nombre='El nombre del pico es obligatorio'
        }
        if(!form.ubicacion.trim()){
            nuevosErrores.ubicacion='La ubicación es obligatoria'
        }
        if(form.dificultad===''){
            nuevosErrores.dificultad='Elige una dificultad'
        }
        if(form.altura==='' || Number(form.altura)<1 || Number(form.altura)>8849){
            nuevosErrores.altura='La altura debe estar entre 1 y 8849 metros'
        }
        if(form.duracion==='' || Number(form.duracion)<=0 || Number(form.duracion)>48){
            nuevosErrores.duracion='La duración debe ser mayor que 0 y como mucho 48 horas'
        }
        if(!form.imagen.trim().startsWith('http')){
            nuevosErrores.imagen='La imagen debe ser una URL que empiece por http'
        }
        if(form.descripcion.length<1 || form.descripcion.length >300){
            nuevosErrores.descripcion='La descripción debe tener entre 1 y 300 caracteres'
        }

        setErrores(nuevosErrores)
        return Object.keys(nuevosErrores).length===0;

    }

    const createRuta=(e)=>{
        e.preventDefault()

        if(validar()){
            const nuevaRuta={
                nombre:form.nombre.trim(),
                ubicacion:form.ubicacion.trim(),
                dificultad:form.dificultad,
                altura:Number(form.altura),
                duracion:Number(form.duracion),
                imagen:form.imagen.trim(),
                descripcion:form.descripcion
            }

            servicioRutas.create(nuevaRuta)
                .then(response=>{
                    Swal.fire({
                        title:'Creada',
                        text:`Ruta "${nuevaRuta.nombre}" creada correctamente`,
                        icon:'success'
                    })
                    setForm({
                        nombre:'',
                        ubicacion:'',
                        dificultad:'',
                        altura:'',
                        duracion:'',
                        imagen:'',
                        descripcion:'',
                    })
                    nuevaRuta.id=response.data.id
                    setRutas((prevRutas)=>[...prevRutas,nuevaRuta])
                    onClose()
                })
                .catch(error=>{
                    Swal.fire('Error al crear la ruta')
                })
        }
    }

    return (
    <>
        <h4 className="titulo-form-ruta">Crear Ruta</h4>
        <form onSubmit={createRuta} action="" className="form-ruta">
            <label htmlFor="nombre" className="label-ruta">Nombre del pico</label>
            <input id="nombre" className="input-ruta" name='nombre' value={form.nombre} onChange={handleChange} type="text" placeholder="Ej: Aneto" />
            {errores.nombre && <p className="error-ruta">{errores.nombre}</p>}

            <label htmlFor="ubicacion" className="label-ruta">Ubicación</label>
            <input id="ubicacion" className="input-ruta" name='ubicacion' value={form.ubicacion} onChange={handleChange} type="text" placeholder="Ej: Pirineo aragonés, Huesca" />
            {errores.ubicacion && <p className="error-ruta">{errores.ubicacion}</p>}

            <label htmlFor="dificultad" className="label-ruta">Dificultad</label>
            <select id="dificultad" className="input-ruta" name='dificultad' value={form.dificultad} onChange={handleChange}>
                <option value="">-- Elige una dificultad --</option>
                <option value="Fácil">Fácil</option>
                <option value="Media">Media</option>
                <option value="Difícil">Difícil</option>
                <option value="Muy difícil">Muy difícil</option>
            </select>
            {errores.dificultad && <p className="error-ruta">{errores.dificultad}</p>}

            <div className="fila-ruta">
                <div className="campo-ruta">
                    <label htmlFor="altura" className="label-ruta">Altura (m)</label>
                    <input id="altura" className="input-ruta" name='altura' value={form.altura} onChange={handleChange} type="number" placeholder="Ej: 3404" />
                    {errores.altura && <p className="error-ruta">{errores.altura}</p>}
                </div>

                <div className="campo-ruta">
                    <label htmlFor="duracion" className="label-ruta">Duración (h)</label>
                    <input id="duracion" className="input-ruta" name='duracion' value={form.duracion} onChange={handleChange} type="number" step="0.5" placeholder="Ej: 8" />
                    {errores.duracion && <p className="error-ruta">{errores.duracion}</p>}
                </div>
            </div>

            <label htmlFor="imagen" className="label-ruta">Imagen (URL)</label>
            <input id="imagen" className="input-ruta" name='imagen' value={form.imagen} onChange={handleChange} type="text" placeholder="https://..." />
            {errores.imagen && <p className="error-ruta">{errores.imagen}</p>}

            <label htmlFor="descripcion" className="label-ruta">Descripción (punto de partida, desnivel, distancia...)</label>
            <textarea id="descripcion" className="input-ruta" name='descripcion' value={form.descripcion} onChange={handleChange} rows="4" />
            {errores.descripcion && <p className="error-ruta">{errores.descripcion}</p>}

            <button type='submit' className="boton-guardar">Crear</button>

        </form>
    </>
  )
}
