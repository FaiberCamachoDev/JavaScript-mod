let inputName = prompt("Name:")
let inputAge = prompt("Age:")

//convert age to number
let numberAge = Number(inputAge)

//verify if value isn´t a number
if (isNaN(numberAge)){
    console.error("Error: Insert a valid number");
} else {
    //conditionals
    if (numberAge < 18){
        alert(`Hi ${inputName}, you are under-age, keep learning!.`)
    } else {
        alert(`Hi ${inputName}, you are an adult, prepare yourself for great opportunities`)
    }
}
