// grade.js - სტუდენტის შეფასების პროგრამა
const score = 100;
let grade;

if (score >= 90) {
    grade = "A";
    console.log("A - შესანიშნავი");
}
else if (score >= 80) {
    grade = "B";
    console.log("B - ძალიან კარგი");
}
else if (score >= 70) {
    grade = "C";
    console.log("C - კარგი");
}
else if (score >= 60) {
    grade = "D";
    console.log("D - დამაკმაყოფილებელი");
}
else {
    grade = "F";
    console.log("F - ვერ ჩააბარა");
}

const status = score >= 51 ? "passed" : "not passed";
console.log(status);

switch (grade) {
    case "A":
        console.log("უმაღლესი შედეგი!");
        break;
    case "B":
        console.log("კარგი ნამუშევარია!");
        break;
    case "C":
        console.log("ნორმალური შედეგია.");
        break;
    case "D":
        console.log("მეტი მეცადინეობა გჭირდება.");
        break;
    case "F":
        console.log("გამოცდა ვერ ჩააბარე.");
        break;
    default:
        console.log("არასწორი შეფასება.");
        break;
}
