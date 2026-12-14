
import { ajouterInscriptionAPI } from "./service.js/utilisateurService.js";

class connexion {
    constructor(email,mdp,nom,prenom,date,tel,ville,enfant,adulte,ado) {
        this.email = email;
        this.mdp = mdp ;
        this.nom = nom ; 
        this.prenom = prenom ;
        this.date = date ;
        this.tel = tel ;
        this.ville = ville ;
        this.enfant = enfant ;
        this.adulte = adulte ;
        this.ado = ado ;
        
    }




}



const prenomRegex = /^[a-zA-Z\s-] {2,20} $/

const nomRegex = /^[a-zA-Z\-s] {2,20}$/

const mdpRegex = /^(?=.*[a-z0-9\-s])(?=.*\d)[a-z-A-Z0-9]{8,}$/

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const telRegex = /^(\+33|0)[1-9]\d{8}$/




function ajouterInscription(){
    const formInscription = document.getElementById("inscription2");
    console.log(formInscription);
    if (!formInscription)return



   

formInscription.addEventListener("submit", async function (event) {

    event.preventDefault()

    
    let email = document.getElementById("email").value.trim() 
    let mdp = document.getElementById("mdp").value
    let nom = document.getElementById("nom").value.trim()
    let prenom = document.getElementById("prenom").value.trim()
    let date = document.getElementById("date").value
    let tel = document.getElementById("tel").value
    let ville = document.getElementById("ville").value.trim()
    let enfant = document.getElementById("cours1").value
    let adulte = document.getElementById("cours2").value
    let ado = document.getElementById("cours3").value




       if (!emailRegex.test(email)){
        alert("email invalide")
        return ; 
        
    }
       


     if (!nomRegex.test(nom)){
        alert("nom invalide")
        
    }else 
        return ;


     if (!prenomRegex.test(prenom)){
        alert("prenom invalide")
       
    }else
         return ; 



     if (!mdpRegex.test(mdp)){
        alert("password invalide")
       
    }else
         return ; 


    
     if (!telRegex.test(tel)){
        alert("numero de telephone invalide")
      
    }else 

        return ;
 



  



    let utilisateur = new connexion(email,mdp,nom,prenom,date,tel,ville,enfant,adulte,ado);
    console.log(utilisateur);

    // const utilisateurs = JSON.parse(localStorage.getItem("users")) || [];

    // utilisateurs.push(utilisateur)
    // console.log(utilisateurs);

    // localStorage.setItem("users",JSON.stringify(utilisateurs));
    // formInscription.reset();


    
try {
     const nouveauxinscrit = await ajouterInscriptionAPI(utilisateur);
        console.log( nouveauxinscrit);


        formInscription.reset();
        alert("Inscription effectuer ")
       
    
} catch (error) {

    console.log(error);
    alert("Une erreur c'est produit recommencer")
    
      
    
}


    
    
    
})

}
ajouterInscription()



function connexionUtilisateurs(){

    const connect = document.getElementById("connected");
    if(!connect)return;



    connect.addEventListener("submit", function (event) {

        event.preventDefault();



        let email = document.getElementById("email").value.trim()
        let mdp = document.getElementById("password").value


        if(email === emailRegex){

        }


        let utilisateurConnect = JSON.parse(localStorage.getItem("users")) || [];



    for (let i = 0; i < utilisateurConnect.length; i++) {
        if (utilisateurConnect[i].email === email && utilisateurConnect[i].mdp === mdp) {
            window.location.href = "../index.html"
            return alert("mot de passe correct");
            
        }
        
        
    }
    alert("mot de passe ou email incorrect");




        
    })
    





}

connexionUtilisateurs()