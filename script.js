let score = 0;

const potato = document.getElementById('potato');
const scoreDisplay = document.getElementById('score');

potato.addEventListener('click', () => {
  score++;
  scoreDisplay.textContent = score;

  // Optional: Funny console log
  console.log("You clicked the potato! 🥔 Total:", score);
});
