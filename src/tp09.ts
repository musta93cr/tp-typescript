class CompteBancaire{
    private numero:string;
    private solde:number;
    constructor(num:string,solde:number){
        this.numero=num;
        this.solde=solde;
    }
}

class CompteTaux extends CompteBancaire{
    private tauxDeRemuneration !:number;
    constructor(num:string,solde:number,taux:number){
        super(num,solde)
            this.tauxDeRemuneration=taux;
        }


}

let compte1 = new CompteTaux('abc1234',123585,3)
let compte2=new CompteTaux('dcf124454',124553,4)

let compte3= new CompteBancaire('afcd1244',12444)
let compte4=new CompteBancaire('azrd1234',133444)

console.log(compte1);
console.log(compte2);
console.log(compte3);
console.log(compte4);