let amigos = [];

function adicionarAmigo() {
    let nome = document.getElementById("amigo").value;
    nome = nome.trim();
    if (nome != "") {
        verificarNome();
    } else {
        alert("Insira um nome válido dentro do campo!");
        limparCampo();
    }
}

function limparCampo() {
    nome = document.getElementById("amigo");
    nome.value = "";
}

function verificarNome() {
    nome = document.getElementById("amigo").value;
    if (amigos.includes(nome)) {
        alert("Este nome já está dentro da lista.");
    } else {
        let nomeJS = nome;
        exibirAmigos(nomeJS, "listaAmigos");
        amigos.push(nome);
        limparCampo();
        console.log(amigos);
    }
}

function exibirAmigos(texto, id) {
    let campo = document.getElementById(id);
    campo.innerHTML += `<li>${texto}</li>`;
}

