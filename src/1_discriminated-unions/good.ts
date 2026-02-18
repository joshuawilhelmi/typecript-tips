import { fetchData } from "./api.js"

type RetourAPI = {
    type: 'success'
    data: {
        name: string,
        age: number
    }
} | {
    type: 'error',
    errorMessage: string
}

const mesDonnees = fetchData<RetourAPI>()

switch (mesDonnees.type) {
    case 'success':
        // @ts-expect-error errorMessage n'existe pas en cas de succès !
        mesDonnees.errorMessage
        break;
    case 'error':
        // @ts-expect-error data n'existe pas en cas d'erreur !
        mesDonnees.data
        break;
    default:
        mesDonnees satisfies never
}

switch (mesDonnees.type) {
    case 'success':
        // Faire quelque chose en cas de succès
        break;
    default:
        /* @ts-expect-error : le cas error n'est pas traité */
        mesDonnees satisfies never
}