var randomNumber1 = Math.floor(Math.random() * 6) + 1; // 1-6

var randomDiceImage = "dice/" + randomNumber1 + ".png"; // dice1.png - dice6.png

var randonImageSource = "images/" + randomDiceImage; // images/dice1.png = images/dice6.png

var image1 = document.querySelectorAll("img")[0];

image1.setAttribute("scr", randonImageSource);

var randonNumber2 = Math.floor(Math.random() * 6) + 1;

var randonImageSource2 = "images/dice" + randonNumber2 + ".png";

document.querySelectorAll("img")[1].setAttribute("src", randonImageSource2);

if (randomNumber1 > randonNumber2) {
  document.querySelector("h1").innerHTML = "Player 1 Wins!";
} else if (randonNumber2 > randomNumber1) {
  document.querySelector("h1").innerHTML = "Player 2 Wins!";
} else {
  document.querySelector("h1").innerHTML = "Draw!";
}
