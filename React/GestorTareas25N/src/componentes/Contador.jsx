import "./estilos/Contador.css";

function Contador({ tareas }) {
  const total = tareas.length;
  const completadas = tareas.filter((t) => t.completada).length;
  const pendientes = total - completadas;

  const mensaje =
    total === 0
      ? "Aún no tienes tareas. ¡Empieza ahora! ✨"
      : pendientes === 0
      ? "¡Todo listo! No te queda nada pendiente 🎉"
      : `Te ${pendientes === 1 ? "queda" : "quedan"} ${pendientes} tarea${
          pendientes === 1 ? "" : "s"
        } por hacer`;

  return (
    <section className="contador">
      <p className="contador__mensaje">{mensaje}</p>

      <div className="contador__stats">
        <div className="contador__stat">
          <span className="contador__numero">{total}</span>
          <span className="contador__etiqueta">Total</span>
        </div>

        <div className="contador__stat contador__stat--pendiente">
          <span className="contador__numero">{pendientes}</span>
          <span className="contador__etiqueta">Pendientes</span>
        </div>

        <div className="contador__stat contador__stat--completada">
          <span className="contador__numero">{completadas}</span>
          <span className="contador__etiqueta">Completadas</span>
        </div>
      </div>
    </section>
  );
}

export default Contador;