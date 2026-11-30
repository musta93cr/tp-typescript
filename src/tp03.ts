type Apprenant = {
    nom:string
    age: number
    moyenne: number
}

let tab: Apprenant []= [{nom:"alice", age:22,moyenne:15 },
     {nom:"Bob", age:17,moyenne:9},
 {nom:"Charlie", age:25,moyenne:12},
 {nom:"Diana", age:19,moyenne:18},
 {nom:"Eric", age:16,moyenne:14}]

 let tabAdmis: Apprenant[]=tab.filter(a=>a.moyenne>=10);
 let tabnomsAdmis:  string []=tab.filter(a=>a.moyenne>=10).map(n=>n.nom)

 for(let i=0;i<tabAdmis.length;i++)
   console.log(tabAdmis[i].nom)

 for(let i=0;i<tabnomsAdmis.length;i++)
   console.log(tabnomsAdmis[i])

    
 