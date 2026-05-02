document.addEventListener("DOMContentLoaded", function () {

  const colorBox = document.getElementById("color-box");
  const button = document.getElementById("change-color-btn");

  // FUNCTION TO GENERATE RANDOM COLOR
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
  }

  // BUTTON CLICK EVENT
  button.addEventListener("click", function () {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
  });

});