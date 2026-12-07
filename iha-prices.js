(() => {
  const choices = [...document.querySelectorAll("[data-price-choice]")];
  const panels = [...document.querySelectorAll("[data-price-panel]")];
  function select(index) {
    choices.forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.priceChoice) === index)));
    panels.forEach(panel => { panel.hidden = Number(panel.dataset.pricePanel) !== index; });
  }
  choices.forEach(button => button.addEventListener("click", () => select(Number(button.dataset.priceChoice))));
  const fromHash = () => select(({ "#hosts": 2, "#platforms": 2, "#consumers": 0, "#professionals": 1, "#guests": 0, "#travel": 0 })[location.hash] ?? 0);
  fromHash();
  window.addEventListener("hashchange", fromHash);
})();
