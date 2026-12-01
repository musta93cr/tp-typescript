class Lampe{
    allumee:boolean=false;

    allumer(){
        this.allumee=true;
    }

    eteindre(){
        this.allumee=false
    }

    estallumee():boolean{
        return this.allumee;
    }
}

let lampe1=new Lampe();
console.log(lampe1);
lampe1.allumer();
console.log(lampe1.estallumee());