const botaoNao = document.getElementById("btnNao");

botaoNao.addEventListener("mouseover", virarSim);
botaoNao.addEventListener("mouseout", virarNao);


function virarSim(){
    botaoNao.textContent = "Sim";
}

function virarNao(){
    botaoNao.textContent = "Não";
}

const botaoSim = document.getElementById("btnSim");

botaoSim.addEventListener("click", abrirPagina);
botaoNao.addEventListener("click", abrirPagina);

function abrirPagina() {
    window.location.href = "amor.html";
}