import ServicioRutas from "../../servicios/servicioRutas.js";
import Swal from "sweetalert2";

const RutasBorrar = (ruta, rutas, setRutas) => {

Swal.fire({
    title: "¿Estás seguro?",
    text: `Vas a borrar la ruta "${ruta.nombre}". No podrás revertir esta acción`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#b5533c",
    cancelButtonColor: "#8a8578",
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
  }).then((result) => {
    if (result.isConfirmed) {
        ServicioRutas.deleteRuta(ruta.id)
        .then(() => {
          const nuevasRutas = rutas.filter((r) => r.id !== ruta.id);
          setRutas(nuevasRutas);
          Swal.fire(
            "¡Eliminada!",
            "La ruta ha sido eliminada.",
            "success"
          );
        })
        .catch(() => {
          Swal.fire("ERROR, No se ha borrado la ruta");
        });
    }
  });
};

export default RutasBorrar;
