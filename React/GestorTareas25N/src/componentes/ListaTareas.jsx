import "./estilos/ListaTareas.css";

function ListaTareas({ tareas, eliminarTarea }) {
  if (tareas.length === 0) {
    return (
      <section className="lista-tareas-contenedor">
        <h2 className="titulo-lista">Tus tareas</h2>
        <p className="lista-vacia">No hay tareas todavía. ¡Añade la primera! 🎯</p>
      </section>
    );
  }

  return (
    <section className="lista-tareas-contenedor">
      <h2 className="titulo-lista">Tus tareas</h2>

      <ul className="lista-tareas">
        {tareas.map((tarea) => (
          <li key={tarea.id} className="tarea-item">
            <span className="tarea-texto">{tarea.texto}</span>
            <button
              type="button"
              className="boton-eliminar"
              onClick={() => eliminarTarea(tarea.id)}
              aria-label={`Eliminar tarea: ${tarea.texto}`}
              title="Eliminar"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ListaTareas;