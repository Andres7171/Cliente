import http from "./http-axios.js"

class ServicioInformacion {

     getAll(){
        return http.get("");
     }

}
export default new ServicioInformacion();