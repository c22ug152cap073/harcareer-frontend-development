import axios from "axios";

const api = axios.create({
    baseURL: "https://z12.7d8.mytemp.website/hercareer_lms/",
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;