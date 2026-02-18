type Email = string;
type Phone = string;

function validateEmail(email: string): Email {
    // Validate and return
    return email
}

function validatePhone(phone: string): Phone {
    // Validate and return
    return phone
}

const email: Email = validateEmail('contact@mon-entreprise.fr')
const phone: Phone = validatePhone('0102030405')

function register(email: Email, phone: Phone) {
    // Do register
}


register(email, phone) // --> OK
register(phone, email) // --> OK 🙁