const form = document.querySelector("#contactForm");
const note = document.querySelector("#formNote");

if (form && note) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    note.textContent = "Thanks. ARASS has received this demo message.";
    form.reset();
  });
}
