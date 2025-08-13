const images = document.querySelectorAll(".image");
const fullImageContainer = document.getElementById("fullImageContainer");
const fullImage = document.getElementById("fullImage");
let currentIndex = 0;

function openImage(index) {
  currentIndex = index;
  fullImage.src = images[index].src;
  fullImageContainer.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeImage() {
  fullImageContainer.classList.remove("active");
  document.body.style.overflow = "auto";
}

function navigateImage(direction) {
  currentIndex = (currentIndex + direction + images.length) % images.length;
  fullImage.src = images[currentIndex].src;
}

images.forEach((image, index) => {
  image.addEventListener("click", () => openImage(index));
});

fullImageContainer.addEventListener("click", closeImage);

document.addEventListener("keydown", (event) => {
  if (fullImageContainer.classList.contains("active")) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      navigateImage(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      navigateImage(-1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeImage();
    }
  }
});

const createBtn = document.getElementById("createBtn");
const destroyBtn = document.getElementById("destroyBtn");
const boxCountInput = document.getElementById("boxCount");
const boxesContainer = document.getElementById("boxes");

function createBoxes(amount) {
  if (!amount || amount < 1 || amount > 100) return;

  boxesContainer.innerHTML = "";

  for (let i = 0; i < amount; i++) {
    const box = document.createElement("div");
    const size = 30 + i * 10;
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = `rgb(${randomColor()}, ${randomColor()}, ${randomColor()})`;
    box.classList.add("box");
    box.textContent = i + 1;
    boxesContainer.appendChild(box);
  }
}

function randomColor() {
  return Math.floor(Math.random() * 256);
}

function destroyBoxes() {
  boxesContainer.innerHTML = "";
}

createBtn.addEventListener("click", () => {
  const amount = parseInt(boxCountInput.value);
  if (amount > 0 && amount <= 100) {
    createBoxes(amount);
  } else {
    alert("Будь ласка, введіть число від 1 до 100");
  }
});

destroyBtn.addEventListener("click", destroyBoxes);

boxCountInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    createBtn.click();
  }
});
