const student = {
  name: "Ali",
  age: 18,
  grade: "A",
  address: {
    city: "Mogadishu",
    country: "Somalia"
  }
};

// Destructuring the object
const { name, age, grade, address: { city } } = student;

console.log(name);  
console.log(age);   
console.log(grade);
console.log(city); 
