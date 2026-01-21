import axios from 'axios';

const baseURL = 'https://localhost:7075/api/';

export default {
    dCandidate(url = baseURL + 'dcandidate') {
        return {
            fetchAll: () => axios.get(url),
            fetchById: id => axios.get(`${url}/${id}`),
            create: newRecord => axios.post(url, newRecord),
            update: (id, updatedRecord) => axios.put(`${url}/${id}`, updatedRecord),
            delete: id => axios.delete(`${url}/${id}`)
        }
    }
}
