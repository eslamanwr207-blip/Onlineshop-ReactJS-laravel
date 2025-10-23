import axios from "axios";

const instance = axios.create({
    baseURL: "http://online--shop.42web.io",
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
    }
});

export default instance;
