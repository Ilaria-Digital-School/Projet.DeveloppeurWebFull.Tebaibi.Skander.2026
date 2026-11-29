const API_URL = "http://localhost:3001/contact";



export async function setContactAPI(contactObj) {

try {
    const reponse = await axios.post(API_URL,contactObj)
    return reponse.data;

} catch (error) {
    throw new Error("error de l'ajoute des contact");
    
    
}
  

    
}