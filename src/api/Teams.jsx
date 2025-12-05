import { api } from "./Axios.jsx";

export const getTeams = async (offset = 0, limit = 5) => {
    const res = await api.get("/api/get_teams", {
        params: { offset, limit }
    });
    return res.data;
}