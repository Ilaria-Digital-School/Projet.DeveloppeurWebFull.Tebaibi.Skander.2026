import { getAllProduitReservation } from "./service.js/reservationProduitService.js";


class Reservation {
    constructor(nom,img,prix,) {
        this.nom = nom ;
        this.img = img ;
        this.prix = prix ;
        
    }
}



function ajouteCours(event) {

    const recuperaisCours = document.querySelectorAll(".coursAffiche");
     console.log(recuperaisCours);
     if (!recuperaisCours)return ;  
        
     

     recuperaisCours.addEventListener("submit", function(){

      event.preventDefault();


      let nom = "";
      let img = "";
      let prix = "";






      
      







    })
    
}

ajouteCours()
