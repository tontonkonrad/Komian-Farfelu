document.addEventListener("DOMContentLoaded", () => {
  const drawBtn = document.getElementById("draw-btn");
  const cardIcon = document.getElementById("card-icon");

  drawBtn.addEventListener("click", () => {
    fetch("data/cards.json")
      .then(response => response.json())
      .then(cards => {
        const card = cards[Math.floor(Math.random() * cards.length)];
        cardIcon.src = card.icon;
        cardIcon.alt = card.symbol;
      })
      .catch(error => {
        console.error("Erreur de chargement :", error);
      });
  });
});
