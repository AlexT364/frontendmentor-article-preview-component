const card = document.getElementById("articleCard");
const shareButton = document.getElementById("shareButton");

shareButton.addEventListener("click", function (event) {
  // Предотвращаем всплытие события
  event.stopPropagation();
  card.classList.toggle("active");
});

// Закрывать по клику вне компонента
document.addEventListener("click", function (event) {
  if (!card.contains(event.target)) {
    card.classList.remove("active");
  }
});
