import axios from "axios"

const http = axios.create(
    {
        baseURL:"http://localhost:3000/aficiones",
        headers: {
            "Content-Type" : "application/json"
        },
    }
);
export default http;