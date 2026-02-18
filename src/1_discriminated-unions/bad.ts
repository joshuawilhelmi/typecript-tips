import { fetchData } from "./api.js"

type RetourAPI = {
    type: string
    errorMessage?: string
    data?: {
        name: string,
        age: number
    }
}

const mesDonnees = fetchData<RetourAPI>()

if (mesDonnees.data !== undefined) {
    // --> Pas d'erreur 👎
    mesDonnees.errorMessage
}

if (mesDonnees.errorMessage !== undefined) {
    // --> Pas d'erreur 👎
    mesDonnees.data
}