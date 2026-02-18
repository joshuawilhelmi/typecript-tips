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

function isPersonne(x: unknown): x is Personne {
    return !!(typeof x === 'object' && x && Object.hasOwn(x, 'nom') && Object.hasOwn(x, 'age'))
}

const personnes = someArray.filter(isPersonne)

personnes.forEach(p => console.log(`${p.nom.toUpperCase()} a ${p.age} ans`))