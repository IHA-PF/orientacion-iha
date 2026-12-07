(() => {
  const choices = [...document.querySelectorAll("[data-price-choice]")];
  const panels = [...document.querySelectorAll("[data-price-panel]")];
  function select(index) {
    choices.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
  }
  choices.forEach((button, i) => button.addEventListener("click", () => select(i)));
  const fromHash = () => select(({ "#hosts": 2, "#platforms": 1, "#consumers": 0, "#professionals": 1, "#guests": 0 })[location.hash] ?? 0);
  fromHash();
  window.addEventListener("hashchange", fromHash);
})();
