const inputField = document.querySelector("input");
const btnEyeOff = document.querySelector(".btn-icon-eye-off");
const btnEyeOn = document.querySelector(".btn-icon-eye-on");

btnEyeOff.addEventListener("click", () => {
  console.log("aku di klik");

  btnEyeOff.classList.toggle("hidden");
  btnEyeOn.classList.toggle("hidden");
});

btnEyeOn.addEventListener("click", () => {
  console.log("aku di klik");
  btnEyeOff.classList.toggle("hidden");
  btnEyeOn.classList.toggle("hidden");
});
