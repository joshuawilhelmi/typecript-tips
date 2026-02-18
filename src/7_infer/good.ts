// Exemple 1 : Produits
type UnpackArray<T> = T extends (infer Item)[] ? Item : T;

const products = [
    { id: 'produit1', prix: 200, tags: ['tech', 'sale'] },
    { id: 'produit2', prix: 50, tags: ['home'] }
];

type ProductList = typeof products;
type Product = UnpackArray<ProductList>;



// Exemple 2 - Récupérer le type d'une promesse
type UnwrapPromise<T> = T extends Promise<infer R> ? R : T;

function fetchUser() {
    return Promise.resolve({ id: 1, name: "Alice", isAdmin: true });
}

type FetchReturnType = ReturnType<typeof fetchUser>;
type User = UnwrapPromise<FetchReturnType>;
