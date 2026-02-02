let products = {
    product1 : {
        id:1,
        name: "keyboard",
        price: 230
    },
    product2 : {
        id:2,
        name: "laptop",
        price: 1500
    },
    product3 : {
        id:3,
        name: "mouse",
        price: 300
    }
};
// set use
const numberSet = new Set([1, 2, 3, 3, 4, 5, 5]);
//initial log
console.log(numberSet);

//add number to set
console.log(numberSet.add(6))
//verify number on set
console.log("#3 is on set?:", numberSet.has(3))
//delete a number
numberSet.delete(1)
console.log(numberSet)
//loop set
console.log("looping set:");
for (let number of numberSet){
    console.log(number)
}
//map creation
const categorias = new Map();

categorias.set("technology", "laptop");
categorias.set("accessories", "mouse");
categorias.set("perifericos", "keyboard");

//iteration

// loop an object with for ... in
console.log("products (object):")
for (let key in products) {
    console.log(key, products[key]);
}

//loop set with for...of
console.log("set of numbers:");
for (let value of numberSet){
    console.log(value);
}
//loop Map with forEach
console.log("Map of categories:");
categorias.forEach((value, key) => {
    console.log(`Category: ${key}, Product: ${value}`);
});


//validations

function validateProduct(product){
    if (
        typeof product.id !== "number" ||
        typeof product.name !== "string" ||
        typeof product.price !== "number" 
    ){
        return false;
    }
    return true;
}

//test - validations
console.log("validation of products:");
for (let key in products){
    const isValid = validateProduct(products[key]);
    console.log(`${key} is valid?`, isValid);
}
console.log(products);
console.log(numberSet);
console.log(categorias);