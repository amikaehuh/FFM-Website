// Hover animation with JavaScript
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");
  
    cards.forEach(card => {
      card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.1)";
        card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";
      });
  
      card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
        card.style.boxShadow = "0 6px 15px rgba(0,0,0,0.2)";
      });
    });
  });
  
  // Navigation function
  function goToPage(page) {
    window.location.href = page;
  }
  
