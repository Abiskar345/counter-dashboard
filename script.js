// // Starting

const count = document.getElementById("count");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");
const incrementBtn = document.getElementById("increment");
const sign = document.getElementById("sign");
const parity = document.getElementById("parity");

let countVar = 0;

function updateStatus() {
  if (countVar > 0) {
    sign.textContent = "Positve";
  } else if (countVar < 0) {
    sign.textContent = "Negative";
  } else {
    sign.textContent = "Zero";
  }

  parity.textContent = countVar % 2 === 0 ? "Even" : "Odd";
}

decrementBtn.addEventListener("click", () => {
  countVar--;
  count.textContent = countVar;
  updateStatus();
});

incrementBtn.addEventListener("click", () => {
  countVar++;
  count.textContent = countVar;
  updateStatus();
});

resetBtn.addEventListener("click", () => {
  countVar = 0;
  count.textContent = countVar;
  updateStatus();
});

//End

// ⚠️ NOTE:
// This code was originally written by me.
// Minor logic corrections were applied later with guidance from ChatGPT
// for learning and improvement purposes

// const count = document.getElementById("count");
// const button1 = document.getElementById("decrement");
// const button2 = document.getElementById("reset");
// const button3 = document.getElementById("increment");
// const sign = document.getElementById("sign");
// const parity = document.getElementById("parity");
// let countVar = 0;
// button1.addEventListener("click", () => {
//   count.textContent = --countVar;
//   sign.textContent = "Negative";
//   parity.textContent = countVar % 2 === 0 ? "Even" : "Odd";
// });
// button3.addEventListener("click", () => {
//   count.textContent = ++countVar;
//   sign.textContent = "Positive";
//   parity.textContent = countVar % 2 === 0 ? "Even" : "Odd";
// });
// button2.addEventListener("click", () => {
//   count.textContent = countVar = 0;
//   sign.textContent = "Zero";
//   parity.textContent = "Even";
// });
