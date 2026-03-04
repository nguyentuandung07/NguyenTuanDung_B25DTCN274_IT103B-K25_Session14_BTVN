const handleClick = () => {
  console.log("Clicked");
};

const btnElement = document.querySelector("#btn");
const inputElement = document.querySelector("#input");
// btnElement.onclick = () => {
//   console.log("Click");
// };

//Recommand
btnElement.addEventListener("click", () => {
  console.log("Click");
});

inputElement.addEventListener("input", (s) => {
  console.log(s.target.value);
});
