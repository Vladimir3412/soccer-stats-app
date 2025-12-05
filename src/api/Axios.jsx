import axios from "axios";


export const api = axios.create({
    baseURL: 'https://football-stats-api.onrender.com',
})
