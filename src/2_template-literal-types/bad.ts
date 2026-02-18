// --> Deux listes similaires à maintenir 👎
type Event = 'click' | 'focus' | 'mouseEnter'
type Handler = 'onClick' | 'onFocus' | 'onMouseEnter'




// --> Trop permissif
type CodeA4Chiffres = string

const code1: CodeA4Chiffres = "0134"

const code2: CodeA4Chiffres = "012" // --> Pas d'erreur 👎

const code3: CodeA4Chiffres = "01234" // --> Pas d'erreur 👎

const code4: CodeA4Chiffres = "ABCD" // --> Pas d'erreur 👎
