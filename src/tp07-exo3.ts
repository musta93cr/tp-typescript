
class CalculMoyenne {
    moyenne:number[];

constructor(){
    this.moyenne=[];
}
ajout(nbr:number):void{
    this.moyenne.push(nbr);
}
moyenneTableau():number{
    let somme =0;
for (let i = 0; i < this.moyenne.length; i++) {
 somme +=   this.moyenne[i]
}
return somme/this.moyenne.length
}
}

let calcul = new CalculMoyenne();


calcul.ajout(10);
calcul.ajout(15);
calcul.ajout(20);

console.log(calcul.moyenneTableau())