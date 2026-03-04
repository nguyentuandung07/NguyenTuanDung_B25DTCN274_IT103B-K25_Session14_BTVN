//Các cách để lấy ra phần tử trong DOM

const heading1Element = document.getElementById("heading-1");

const pragraphElement = document.getElementsByTagName("p");

const heading2Element = document.getElementsByClassName("heading-2");

const heading3Element = document.querySelector(".heading-3");

const allHeading3Element = document.querySelectorAll(".heading-3");
console.log();

// console.log(document.getElementsByName("gender"));

const allCheckboxGender = document.querySelectorAll("input[name='gender']");
allCheckboxGender.forEach((s) => console.log(s));
