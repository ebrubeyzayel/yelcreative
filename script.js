const form = document.querySelector(".contact-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Form baglantisi daha sonra eklenecek. Simdilik taslak hazir.");
  });
}
