class Facture{
    consommationKwh!:number;
    coutkwh:number;


    constructor(conso:number,cout:number){
        this.consommationKwh=conso;
        this.coutkwh=cout;
    }
    montFacture(){
        return this.consommationKwh*this.coutkwh
    }
}

let facture1=new Facture(150,10)
.montFacture();

let facture2=new Facture(100,14)
.montFacture();

console.log(facture1);
console.log(facture2)