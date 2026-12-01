class CompteBancaire{
    private numero:string;
    private solde:number;
    constructor(num:string,solde:number){
        this.numero=num;
        this.solde=solde;
    }

    getNumero(): string{
        return this.numero
    }
    getSolde():number{
        return this.solde
    }
    setNumero(nvNumero:string):void{
        this.numero=nvNumero
    }
    setSolde(nvSolde:number):void{
        this.solde=nvSolde
    }

}

let compteBancaire1= new CompteBancaire('1234',1000)
console.log(compteBancaire1);
compteBancaire1.setNumero('5738')
compteBancaire1.setSolde(1500)
console.log(compteBancaire1.getNumero());
console.log(compteBancaire1.getSolde())