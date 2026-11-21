const API_URL = "http://localhost:3001/produit"


export async function getAllProduitReservation() {
    const reponse = await axios.get(API_URL);
    return reponse.data

    
}

