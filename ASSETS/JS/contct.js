import { setContactAPI } from "./service.js/serviceContact.js";
import { setContact } from "./service.js/serviceContact.js";

class Contactes {
    constructor(prenom,nom,tel,email,demande,message) {
        this.prenom = prenom;
        this.nom = nom ;
        this.tel = tel ;
        this.email = email;
        this.demande = demande ;
        this.message = message ;


        
    }
}

function setContact() {

    const formContact = document.getElementById("contact");


    if (!formContact) return


    formContact.addEventListener("submit", async function (event) {
        event.preventDefault();


        let prenom = document.getElementById("prenom").value;
        let nom = document.getElementById("nom").value;
        let tel = document.getElementById("telephone").value;
        let email = document.getElementById("email").value;
        let demande = document.getElementById("demande").value;
        let message = document.getElementById("fieldTextarea").value;



        let contact = new Contactes(prenom, nom, tel, email, demande, message);










        // const contacts = JSON.parse(localStorage.getItem("contact")) || [] ;

        // contacts.push(contact);

        // localStorage.setItem("contact", JSON.stringify(contacts));




        try {

            const ajoutContact = await setContact(contact);

            console.log(ajoutContact);


            formContact.reset();
            alert("Votre demande sera traiter dans les meilleur delais")




        } catch (error) {

            alert("echec de la demande");


        }



    });





   
    
}




setContact()