const HTTP_METHODS = ['POST', 'GET', 'PATCH', 'PUT', 'DELETE', 'HEAD', 'OPTIONS'] as const

function isMethod(method: string): boolean {
    return (HTTP_METHODS as unknown as string[]).includes(method)
}

type HttpMethod = typeof HTTP_METHODS[number]

function fetch(method: HttpMethod, url: string) {
    // ...
}

fetch('GET', 'https://www.some-site.fr')

/* @ts-expect-error Le verbe UPDATE n'existe pas */
fetch('UPDATE', 'https://www.some-site.fr')