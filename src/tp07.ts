class Commande {
    article:string;
    nombre:number;
    prixUnitaire:number;

    constructor(art:string,nbr:number,pU:number){
        this.article=art;
        this.nombre=nbr;
        this.prixUnitaire=pU;
    }
     coutTotal():number{
        return this.nombre*this.prixUnitaire
        
     }
}

let commande1=new Commande('clavier',5,20)
.coutTotal();
let commande2 =new Commande('souris',3,10)
.coutTotal()
console.log(commande1);
console.log(commande2)

