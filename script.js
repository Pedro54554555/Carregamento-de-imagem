// Seleciona elementos principais
const box = document.getElementById("box");
const buttons = document.querySelectorAll(".controls button");
const speedRange = document.getElementById("speedRange");
const speedValue = document.getElementById("speedValue");

// Remove todas as classes de animação
function clearAnimations() {
  box.classList.remove("pulse", "rotate", "jump", "color");
}

// Muda a animação de acordo com o botão
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const animation = btn.getAttribute("data-animation");

    clearAnimations();

    if (animation !== "none") {
      box.classList.add(animation);
    }
  });
});

// Controla a velocidade (altera a variável CSS --speed)
speedRange.addEventListener("input", () => {
  const value = parseFloat(speedRange.value); // 0.5 a 3
  speedValue.textContent = value.toFixed(1) + "x";

  // quanto maior o valor, menor a duração
  const duration = 1 / value; // base: 1s
  box.style.setProperty("--speed", `${duration}s`);
});
