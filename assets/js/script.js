const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    const nome = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (nome === "" || email === "") {
        e.preventDefault();
        alert("Por favor, preencha todos os campos antes de enviar.");
    }
});