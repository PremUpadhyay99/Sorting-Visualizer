let array = [];

function generateArray() {
  array = Array.from({ length: 20 }, () => Math.floor(Math.random() * 100) + 10);
  displayBars();
}

function displayBars() {
  const barsContainer = document.getElementById("bars");
  barsContainer.innerHTML = "";
  array.forEach(value => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value * 3}px`;
    barsContainer.appendChild(bar);
  });
}

async function bubbleSort() {
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        displayBars();
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
  }
}

generateArray();
