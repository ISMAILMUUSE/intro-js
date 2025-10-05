class Person {
  constructor(name) {
    this.name = name;
  }

  introduce() {
    console.log(`Hi, I'm ${this.name}.`);
  }
}

class Teacher extends Person {
  constructor(name, subject) {
    super(name); // call parent constructor
    this.subject = subject;
  }

  teach() {
    console.log(`${this.name} is teaching ${this.subject}.`);
  }
}

const teacher1 = new Teacher("Fatima", "Math");
teacher1.introduce(); // Hi, I'm Fatima.
teacher1.teach();     // Fatima is teaching Math.
