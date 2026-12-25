const buttons = document.querySelectorAll("#filters button");
buttons.forEach(button => button.onclick = () => {
  buttons.forEach(b => b.classList.toggle("on", b === button));
  document.querySelectorAll("#menu article").forEach(card => {
    card.hidden = button.textContent !== "All" && card.dataset.type !== button.textContent;
  });
});
document.querySelector("form").onsubmit = event => {
  event.preventDefault();
  event.target.reset();
  event.target.querySelector("p").textContent = "Demo form: no booking was sent.";
};
