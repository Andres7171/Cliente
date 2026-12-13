import { useEffect, useState } from 'react';
import ServicioInformacion from '../servicios/ServicioInformacion';

function Sobremi() {
  const [aficiones , setAficiones] = useState([]);

  useEffect(()=>{
    ServicioInformacion.getAll()
    .then((response) =>{
      setAficiones(response.data)
    }).catch((error) =>
    console.log(error))
  },[])

   return (
    <>
    <p>
      {
      aficiones.map((aficion) => (
    <li key={aficion.id}>{aficion.nombre}</li>))
      }
      </p>     
    </>
    
  );
}

export default Sobremi;
