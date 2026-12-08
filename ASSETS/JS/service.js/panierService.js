
const API_URL = "http://localhost:3001/panier"




// async function getPanierService(panier) {

//     const reponse = await fetch(API_URL, {
//         method: "GET",

//         headers : {"content-type": "application/json"},

       
//     });

//      body: JSON.stringify(panier);

//      if (!reponse.ok) {

//         throw new Error("Erreur d'ajoute");
        
        
//      }
     
//      return await reponse.json();
// }



export async function setPanierService(coursId){


    try {
        const reponse = await axios.post(API_URL,{

            coursid: coursId ,
            quantite:1,

        })

        await reponse.data;


    } catch (error) {

        throw new Error("ERROR 404");
        
        
    }

}

export async function getPanier() {


    try {

        const reponse = await axios.get(API_URL,);

        return reponse.data;
        
    } catch (error) {

        throw new Error("ERROR");
        
        
    }
    
}


export async function getCoursByID(id) {

    const reponse = await axios.get(`http://localhost:3001/cours/${id}`)
    return reponse.data ;
}

 
  



