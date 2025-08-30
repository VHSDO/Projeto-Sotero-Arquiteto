document.addEventListener("DOMContentLoaded", () => {
  const conteudo = document.getElementById("conteudo");
  const btnLer = document.getElementById("btn-ler");
  const btnFicha = document.getElementById("btn-ficha");
  const btnCompartilhar = document.getElementById("btn-compartilhar");

  let mostrarMais = false;

  btnLer.addEventListener("click", () => {
    mostrarMais = !mostrarMais;
    conteudo.classList.toggle("open", mostrarMais);
    btnLer.innerHTML = `<strong>${mostrarMais ? "LER MENOS" : "LER MAIS"}</strong>`;
  });

  btnFicha.addEventListener("click", () => {
    document.getElementById("fichatecnica").scrollIntoView({ behavior: "smooth" });
  });
});
