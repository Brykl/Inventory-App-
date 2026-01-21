import api from "./api";


async function login(username: string, password: string) {
    const response = await api.post('/auth/login', { username, password });
    return response.data;
}

export default {
    login
}
