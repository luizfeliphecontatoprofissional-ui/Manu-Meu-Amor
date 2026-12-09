
const motivos = [
    "Porque meu dia fica melhor quando eu to com você.",
    "Porque você é a minha princesa.",
    "Porque eu gosto de comer com você.",
    "Porque você é minha companhia favorita."
];

let motivoAtual = 0;
const botao = document.getElementById("btnMotivo");
const texto = document.getElementById("textoMotivo");

botao.addEventListener("click", proximoMotivo);

function proximoMotivo() {
    motivoAtual++;
    if (motivoAtual == motivos.length) {
        motivoAtual = 0;
    }
    texto.textContent = motivos[motivoAtual];
}
