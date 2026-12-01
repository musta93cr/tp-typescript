class Theatre{
    nom:string;
    capaciteMax:number;
    totalInscrit:number=0;
    recette:number=0;

    constructor(nom:string,capaciteMax:number){
        this.nom=nom
        this.capaciteMax=capaciteMax

    }

    inscrire(nbreInscrit:number,prix:number):void{
        if(nbreInscrit+this.totalInscrit<=this.capaciteMax){
            this.totalInscrit +=nbreInscrit;
                     this.recette +=prix*nbreInscrit;

            
        }
        
        else{
            console.log('erreur')
        }


    }


}

let theatre1= new Theatre('victor hugo',100);
theatre1.inscrire(20,14);
console.log(theatre1.totalInscrit);
console.log(theatre1.recette);
theatre1.inscrire(90,14);
console.log(theatre1.totalInscrit);
console.log(theatre1.recette);
