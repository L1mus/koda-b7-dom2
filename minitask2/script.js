const menuHumberger = document.querySelector(".menu-hamburger");
const btnHumberger = document.querySelector(".btn-hamburger");

btnHumberger.addEventListener("click", () => {
  console.log("saya di klik");
  const isPressed = btnHumberger.getAttribute("aria-pressed") === "true";
  const state = !isPressed;
  console.log(state);
  btnHumberger.setAttribute("aria-pressed", state);

  if (state) {
    menuHumberger.classList.remove("hidden");
  } else {
    menuHumberger.classList.add("hidden");
  }
});
