import http from "./http-axios";

class ServicioAficiones {
  getAll() {
    return http.get("/aficiones");
  }

  getAficion(id) {
    return http.get(`/aficiones/${id}`);
  }

  create(aficion) {
    return http.post("/aficiones", aficion);
  }

  update(id, aficion) {
    console.log(id, aficion);
    return http.put(`/aficiones/${id}`, aficion);
  }

  deleteAficion(id) {
    return http.delete(`/aficiones/${id}`);
  }
}

export default new ServicioAficiones();
