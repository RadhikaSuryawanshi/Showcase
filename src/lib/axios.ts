import axios from "axios";

export const apiUrl = axios.create({
    baseURL : process.env.NEXT_PUBLIC_BACKEND_URL,
})
