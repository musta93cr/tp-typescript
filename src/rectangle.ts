class Rectangle {
    largeur:number;
    longueur:number;
    constructor(largeur:number,longueur:number){
        this.largeur=largeur;
        this.longueur=longueur;

    }
        getSurface():number{
           return this.largeur*this.longueur
        }
        getPerimetre():number{
           return ( this.largeur+this.longueur)*2
        }
}

let perimetre=new Rectangle(4,8);
console.log(perimetre.getPerimetre());

let surface=new Rectangle(4,8);
console.log(perimetre.getSurface());

