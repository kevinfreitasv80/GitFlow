const setName = document.querySelector("#setName");
const nameEl = document.querySelector("#name");

setName.addEventListener("input", () => {
  nameEl.textContent = setName.value;
});
