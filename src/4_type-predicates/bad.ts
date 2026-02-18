type Personne = { nom: string, age: number }

const someArray = [{
    nom: 'Pierre',
    age: 40
},
{
    forme: 'carré',
    longueur: 10
},
{
    nom: 'Marie',
    age: 20
}]

const personnes = someArray as Personne[]
personnes.forEach(p => console.log(`${p.nom.toUpperCase()} a ${p.age} ans`)) // 💥