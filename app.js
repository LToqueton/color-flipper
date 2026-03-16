const colors = ["green", "red", "rgba(133,122,200)", "#f15025", "#428df5", "grey", "#f83d84"];

const btn = document.getElementById("btn");

const color = document.querySelector(".color");

btn.addEventListener("click", function () {
  //
  const randomNumber = getRandomNumber();
  console.log(getRandomNumber());
  
  document.body.style.backgroundColor = colors[randomNumber];
  color.textContent = colors[randomNumber];
});

getRandomNumber = () => {
  return Math.floor(Math.random() * colors.length);
}