// Promise from father
function fatherPromise(passedExam) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (passedExam) {
        resolve("Father: I will buy you a car.");
      } else {
        reject("Father: You failed! No car for you.");
      }
    }, 1000);
  });
}

// Promise from mother
function motherPromise(passedExam) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (passedExam) {
        resolve("Mother: I will buy you a phone.");
      } else {
        reject("Mother: Study harder next time! No phone.");
      }
    }, 1000);
  });
}

// Let's simulate the exam result
const passedExam = true; // change to false to test failure

// Using both promises
Promise.all([fatherPromise(passedExam), motherPromise(passedExam)])
  .then(([carMessage, phoneMessage]) => {
    console.log(carMessage);
    console.log(phoneMessage);
  })
  .catch(error => {
    console.error("Result:", error);
  });
