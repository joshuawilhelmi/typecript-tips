// --> Une liste à maintenir 👍
type Event = 'click' | 'focus' | 'mouseEnter'
type Handler = `on${Capitalize<Event>}`

'onFocus' satisfies Handler // 👍

/* @ts-expect-error */
'onMouseEntered' satisfies Handler // Erreur 👍


type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'
type CodeA4Chiffres = `${Digit}${Digit}${Digit}${Digit}`

const code1: CodeA4Chiffres = "0134" // 👍

/* @ts-expect-error */
const code2: CodeA4Chiffres = "012" // Erreur 👍

/* @ts-expect-error */
const code3: CodeA4Chiffres = "01234" // Erreur 👍

/* @ts-expect-error */
const code4: CodeA4Chiffres = "ABCD" // Erreur 👍

