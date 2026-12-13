import { NavLink } from "react-router-dom";
import FormularioTarea from "./FormularioTarea";
import ListaTareas from "./ListaTareas";
import Contador from "./Contador";

function Home({ tareas, agregarTarea, eliminarTarea , toogleCompletada }) {
  return (
    <>
      <h1>Gestor de Tareas Andres</h1>
      <div className="formTarea">
        <FormularioTarea agregarTarea={agregarTarea} />
      </div>

      <div className="listaTareas">
        <ListaTareas tareas={tareas} eliminarTarea={eliminarTarea} toogleCompletada={toogleCompletada} />
      </div>

      <div className="contadorTareas">
        <Contador tareas={tareas}/>
      </div>
    </>
  );
}

export default Home;
