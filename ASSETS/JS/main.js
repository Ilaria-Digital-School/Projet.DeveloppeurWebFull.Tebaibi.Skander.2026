
import { getCours } from "./service.js/coursService.js";
import { setPanierService , getPanier, getCoursByID } from "./service.js/panierService.js";




const btnScroll = document.querySelector(".scroll-to-top")
console.log(btnScroll);

if (btnScroll) {
    btnScroll.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })
        
    }

    )
    
}



async function affichageCours() {
    const cour = document.getElementById("cours");

    if (!cour) return;

    try {
        const listeCours = await getCours();




        listeCours.forEach((cours) => {

            const allCours = document.createElement("article")


            allCours.classList.add("cours")

            allCours.innerHTML = `
             
                    <h3>${cours.nom}</h3>
                    <img src="${cours.img}" alt="${cours.nom}">
                    <h4>${cours.prix}</h4>
                    <button type="button" class = "btnBreakCours">reservation au panier</button>
             


        `;



            const btn = allCours.querySelector("button")

            console.log(btn);
            

            btn.addEventListener("click", async function (event) {

                try {

                    await setPanierService(cours.id)

                    event.preventDefault()

                    alert("reservation du cours fait ")



                } catch (error) {

                    alert("ERROR lors de la reservation");
                    



                }


            
           });





            cour.appendChild(allCours);




        });


    } catch (error) {
        console.log("ERROR",error);
        

    }


}


affichageCours()





const btnPage = document.querySelectorAll(".btnIncrit");


if (btnPage) {
    btnPage.forEach((btn)=>{
        btn.addEventListener("click", function(){
            window.location.href="../PAGE/inscription.html";

        })
    })
        
    } ;



 async function afficherPanier() {


    const panier = document.getElementById("panierCours")

    console.log(panier)
    

    if (!panier) return ;



    try {

      const paniers =  await getPanier();


         paniers.forEach(async (el)=>{


       
            const cours = await getCoursByID(el.coursid);
            const tr = document.createElement("tr");

            tr.innerHTML=`

                        <td>${el.quantite}</td>
                        <td><img src="${cours.img}"></td>
                        <td>${cours.prix}</td>
                        <td>${parseFloat(cours.prix) * el.quantite}$</td>

            
            `

            panier.appendChild(tr);
        })




        
    } catch (error) {
        console.error("Erreur lors de l'affichage du panier :", error);
    }
        
    
    
    
}
afficherPanier()


  

