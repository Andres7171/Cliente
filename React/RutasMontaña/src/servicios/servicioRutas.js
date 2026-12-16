import http from "./http-axios";

class ServicioRutas {
  getAll() {
    return http.get("/rutas");
  }

  getRuta(id) {
    return http.get(`/rutas/${id}`);
  }

  create(ruta) {
    return http.post("/rutas", ruta);
  }

  update(id, ruta) {
    return http.put(`/rutas/${id}`, ruta);
  }

  deleteRuta(id) {
    return http.delete(`/rutas/${id}`);
  }
}

export default new ServicioRutas();
