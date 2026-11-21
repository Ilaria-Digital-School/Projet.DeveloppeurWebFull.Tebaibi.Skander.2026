const API_URL = "http://localhost:3001/cours";




export async function getCours() {
    const reponse = await axios.get(API_URL);
    return reponse.data;
    
}