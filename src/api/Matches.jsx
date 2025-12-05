import { api } from "./Axios.jsx";


export const getMatches = async(teamName, offset = 1, limit = 20) => {
    const res = await api.get(`/api/${teamName}/matches`, {
        params: {offset, limit}
    });
    return res.data;
}