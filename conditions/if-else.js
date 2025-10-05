function getStudentLevel(age) {
  if (age === 6) {
    console.log("You are in Primary One (P1)");
  } else if (age === 7) {
    console.log("You are in Primary Two (P2)");
  } else if (age === 8) {
    console.log("You are in Primary Three (P3)");
  } else if (age === 9) {
    console.log("You are in Primary Four (P4)");
  } else if (age === 10) {
    console.log("You are in Primary Five (P5)");
  } else if (age === 11) {
    console.log("You are in Primary Six (P6)");
  } else if (age === 12) {
    console.log("You are in Primary Seven (P7)");
  } else if (age === 13) {
    console.log("You are in Senior One (S1)");
  } else if (age === 14) {
    console.log("You are in Senior Two (S2)");
  } else if (age === 15) {
    console.log("You are in Senior Three (S3)");
  } else if (age === 16) {
    console.log("You are in Senior Four (S4)");
  } else if (age === 17) {
    console.log("You are in Senior Five (S5)");
  } else if (age === 18) {
    console.log("You are in Senior Six (S6)");
  } else if (age >= 19) {
    console.log("You are in College or University");
  } else {
    console.log("Too young for formal education");
  }
}


// Test the function with some ages
getStudentLevel(6);   // P1
getStudentLevel(13);  // S1
getStudentLevel(19);  // College
getStudentLevel(4);   // Too young



let today = "sunday"
if (today === "monday"){
    console.log("we have a class today ")
}
else{
    console.log( "we have no class today")
}
