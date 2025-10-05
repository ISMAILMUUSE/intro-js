// two ways that you can write javaSctipt fucntion 

//1.traditional way

function person () {
    console.log("hello" + " abdirahman");
}

person();

//2.variable function   
let person1 = function() {
    console.log("hello" + " abdirahman");
    }
person1();   


// shorter way to write function is using arrow function
let person3 = () => {   
    console.log("hello" + " abdirahman");
}       
person3();

// you can also write arrow function with one parameter without using parenthesis
let person4 = name => { 
    console.log("hello" + " abdirahman");
}       
person4();

let person2 = name => "hello" + " abdirahman";
console.log(person2());

// you can also write arrow function with one parameter without using parenthesis
let person5 = name => console.log("hello" + " abdirahman");
person5();

// you can also write arrow function with one parameter without using parenthesis
let person6 = (name, age) => console.log("hello" + " abdirahman" + " " + age);
person6("abdirahman", 25);      

// you can also write arrow function with one parameter without using parenthesis
let person7 = (name, age) => {  
    console.log("hello" + " " + name + " " + age);
}   
person7("abdirahman", 25);  


