import { api } from "./Axios.jsx";


export const getPlayers = async (teamName) => {
    const res = await api.get(`/api/${teamName}`);
    return res.data.players;
}