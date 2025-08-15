let amigos = [];

function validarNome() {
    let nome = document.getElementById("amigo").value.trim();
    if (nome != "") {
        adicionarNome(nome);
    } else {
        alert("Insira um nome válido dentro do campo!");
        limparCampoIndex();
    }
}

function adicionarNome(nome) {
    if (amigos.includes(nome)) {
        alert("Este nome já está dentro da lista.");
        limparCampoIndex();
    } else {
        exibirAmigos(nome, "listaAmigos");
        amigos.push(nome);
        limparCampoIndex();
        console.log(amigos);
    }
}

function exibirAmigos(texto, id) {
    let campo = document.getElementById(id);
    campo.innerHTML += `<li>${texto}</li>`;
}
function limparCampoIndex() {
    document.getElementById("amigo").value = "";
}



