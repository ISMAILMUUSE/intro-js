const student = { name: "Amina", age: 21, grade: "B", city: "Hargeisa" };

const { name, ...otherDetails } = student;

console.log(name);         
console.log(otherDetails); 
