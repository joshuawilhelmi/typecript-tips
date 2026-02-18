type Brand<K, T> = K & { __brand: T };
type Email = Brand<string, 'Email'>;
type Phone = Brand<string, 'Phone'>;

function validateEmail(email: string): Email {
    // Validate and return
    return email as Email
}

function validatePhone(phone: string): Phone {
    // Validate and return
    return phone as Phone
}

const email: Email = validateEmail('contact@mon-entreprise.fr')
const phone: Phone = validatePhone('0102030405')

function register(email: Email, phone: Phone) {
    // Do register
}

register(email, phone) // --> OK

// @ts-expect-error L'odre doit être respecté
register(phone, email) // --> KO 👍