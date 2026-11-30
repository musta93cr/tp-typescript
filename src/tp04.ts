class Departement {
    code :string='';
    nom:string ='';

}
class Ville{
    nom:string='';
    population:number=0;
    departement:  Departement=new Departement();

}

let departement34: Departement = new Departement();
departement34.code= '34';
departement34.nom= 'Hérault';

let montpellier: Ville = new Ville();
montpellier.nom= 'montpellier';
montpellier.population= 300000;
montpellier.departement= departement34;

console.log(montpellier);

