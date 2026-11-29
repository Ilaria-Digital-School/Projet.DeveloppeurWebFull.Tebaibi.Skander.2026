import { getCours } from "./service.js/coursService.js";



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
                    <button type="button" class = "btnBreakCours">reservation</button>
             


        `;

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

          
           const btnlocalStorage = new localStorage.setItem("userBoutton", JSON.stringify(btn.innerHTML=` 
             <button type="button" class = "btnBreakCours">reservation</button>`));

            console.log(btnlocalStorage);
            




          

        })
    })
        
    } ;







  

