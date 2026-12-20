(function () {
  "use strict";

  var WHATSAPP = "556333223826";
  var TRATAMENTOS = {
    facetas: "facetas e lentes de porcelana",
    implantes: "implantes dentários",
    invisalign: "Invisalign",
    reabilitacao: "reabilitação oral",
    hof: "harmonização orofacial",
    clareamento: "clareamento e saúde bucal"
  };

  var form = document.getElementById("agendar");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var campoNome = form.elements["nome"];
    var nome = campoNome.value.replace(/\s+/g, " ").trim().slice(0, 80);
    if (!nome) {
      campoNome.setCustomValidity("Informe seu nome para continuar.");
      campoNome.focus();
      campoNome.setAttribute("aria-invalid", "true");
      campoNome.reportValidity();
      return;
    }
    campoNome.setCustomValidity("");
    campoNome.removeAttribute("aria-invalid");

    var chave = form.elements["tratamento"].value;
    var tratamento = Object.prototype.hasOwnProperty.call(TRATAMENTOS, chave) ? TRATAMENTOS[chave] : "";

    var mensagem = "Olá! Meu nome é " + nome + ". Gostaria de agendar uma avaliação" +
      (tratamento ? " para " + tratamento : "") + ".";

    var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem);
    window.open(url, "_blank", "noopener,noreferrer");
  });
})();
