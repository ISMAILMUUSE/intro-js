let country = "uganda";
console.log(country.toUpperCase()); 
console.log(country.toLowerCase());  
console.log(country.charAt(0)); 



//REPLACE
let greeting = "Good morning";
let newGreeting = greeting.replace("morning", "evening");
console.log(newGreeting);  // Good evening


let firstName =  "ismail"
let lastName = " muuse"



let fullName = `my name is   ${ firstName}${lastName} !`
console.log(fullName)

//index
let surName = "sharmarke"

console.log(surName.indexOf("m"))
console.log(surName.charAt(3))

//concat but no one use this 
let myCity = "kampala"
let distract = "lubaga road"
console.log(myCity.concat(" ") .concat(distract))

//use this
let myCity = "kampala"
let distract = "lubaga road"
console.log(myCity + "" + distract)







