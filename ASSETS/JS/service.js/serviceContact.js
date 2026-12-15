
const API_URL = "http://localhost:3001/contact";



export async function setContactAPI(contactObj) {

    const reponse = await fetch(API_URL,{

        method: "POST",


        headers : {
            "Content-Type" : "application/json"

        },

        body : JSON.stringify(contactObj)

    })

    if (!reponse.ok) {

        throw new Error("ERROR");
        
        
    }

    return await reponse.json()

}




async function getContact() {

    const reponse = await fetch(API_URL,{

       method : "GET",

       headers : {
        "Content-Type" : "application/json"
       }

    });

    return await reponse.json()
    
}






// export async function setContactAPI(contactObj) {

// try {
//     const reponse = await axios.post(API_URL,contactObj)
//     return reponse.data;

// } catch (error) {
//     throw new Error("error de l'ajoute des contact");
    
    
// }
  

    
// }

// setContactAPI()