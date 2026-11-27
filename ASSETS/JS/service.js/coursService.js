const API_URL = "http://localhost:3001/cours";




// export async function getCours(CoursObj) {

//     const reponse = await fetch(API_URL,{
//         method : "POST",


//         headers:{
//             "content-type": "application/json",
//         },

//         body: JSON.stringify(CoursObj)
//     });

//     if (!reponse.ok) {
//         throw new Error("Erreur la Réservation n'a pas était enregistrer");
        
        
//     } 
//     return await reponse.json();


    
// }

// getCours()




export async function getCours() {

    try {

        const reponse = await axios.get(API_URL);
        return reponse.data;



    } catch (error) {
       console.log("Impossible d'ajouter ce cours", erreur);

        return []


    }

}


