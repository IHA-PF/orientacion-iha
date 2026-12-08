(() => {
  const core = document.querySelector(".core-offers");
  if(core){
    const aliases={guests:"diagnostico",consumers:"diagnostico",travel:"diagnostico",hosts:"proteccion",platforms:"controversias",professionals:"profesionales","price-0":"diagnostico","price-1":"profesionales","price-2":"proteccion"};
    function sync(){const hash=location.hash.slice(1);if(!hash)return;const target=document.getElementById(aliases[hash]||hash);if(target){target.scrollIntoView({block:"center",behavior:"instant"});return;}location.replace("condiciones.html"+location.hash);}
    window.addEventListener("hashchange",sync);if(location.hash)requestAnimationFrame(sync);return;
  }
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
