class Departement {
    code :string='';
    nom:string ='';

    constructor(code:string,nom:string){
        this.code = code;
        this.nom = nom;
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

console.log(montpellier);
console.log(montpellier.departement.nom);
