class Departement {
    code :string='';
    nom:string ='';

    constructor(code:string,nom:string){
        this.code = code;
        this.nom = nom;
    }
    afficher():void{
        console.log(this.code + ' - '+this.nom.toUpperCase())

    }
        modifierCode(nouveauCode:string):void{
            this.code=nouveauCode;
            
        }
        getCode(): string {
        return this.code;

        }
        
        modifierNom(nouveauNom: string): void {
        this.nom = nouveauNom;
        }
        
        getNom(): string {
        return this.nom;
        }


}
class Ville{
    nom:string='';
    population:number=0;
    departement:  Departement;
    constructor(nom: string, population: number, departement: Departement) {
        this.nom=nom;
        this.departement=departement;
        this.population=population;

    }

}
    let departement34 = new Departement('34', 'Hérault');

let montpellier = new Ville('Montpellier', 300000, departement34);
departement34.afficher();
departement34.modifierCode('30');;
departement34.modifierNom('Gard');

console.log(departement34.getCode());
console.log(departement34.getNom());

console.log(montpellier);
console.log(montpellier.departement.nom);




    


