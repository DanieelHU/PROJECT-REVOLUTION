import axios from "axios";

export const app = axios.create({
    baseURL: "http://localhost:3000",
     timeout: 15_000,
    headers: {
        "Content-Type": "application/json"
    }
})

/* export const postData = async (prod: FormData) => {
    const res = await app.post("", prod);
    return res.data;
} */