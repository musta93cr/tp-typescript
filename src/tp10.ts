abstract class Operation{
    private date !:string;
    private montant !:number;

    constructor(date:string,montant:number){
        this.date=date;
        this.montant=montant;

    }
    getDate():string{
        return this.date
    }
    getMontant():number{
        return this.montant
    }
    abstract getType():string;
}

class Credit extends Operation{
        constructor(date:string,montant:number){
            super(date,montant)
        }
            getType():string{
                return 'CREDIT'
            }


}

class Debit extends Operation{
        constructor(date:string,montant:number){
            super(date,montant)
        }
            getType():string{
                return 'DEBIT'
            }


}

let operations:Operation[]=[];
operations.push(new Credit("01/12/26",500));
operations.push(new Credit("01/11/26",800));
operations.push(new Debit("01/07/26",200));
operations.push(new Debit("01/09/26",700));

for(let i =0;i<operations.length;i++){
    console.log(operations[i].getDate())
    console.log(operations[i].getMontant())
    console.log(operations[i].getType());
}

let somme =0;
for(let i=0;i<operations.length;i++){
    if(operations[i].getType()==='CREDIT'){
        somme +=operations[i].getMontant()
    }
    else if(operations[i].getType()==='DEBIT'){
        somme -=operations[i].getMontant()

    }
    else{
        console.log('opération inconnue')
    }
}
console.log(somme);