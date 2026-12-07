(() => {
  const choices = [...document.querySelectorAll("[data-price-choice]")];
  const panels = [...document.querySelectorAll("[data-price-panel]")];
  function select(index) {
    choices.forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.priceChoice) === index)));
    panels.forEach(panel => { panel.hidden = Number(panel.dataset.pricePanel) !== index; });
  }
  const canonical={0:"#guests",1:"#professionals",2:"#hosts"};
  choices.forEach(button => button.addEventListener("click", () => {
    const index=Number(button.dataset.priceChoice);
    select(index);
    // Keep URL and selected profile synchronized without scrolling to the legacy detailed catalogue.
    if(canonical[index] && location.hash!==canonical[index]) history.replaceState(history.state,"",canonical[index]);
  }));
  const fromHash = () => select(({ "#hosts": 2, "#platforms": 2, "#consumers": 0, "#professionals": 1, "#guests": 0, "#travel": 0 })[location.hash] ?? 0);
  fromHash();
  window.addEventListener("hashchange", fromHash);
})();
