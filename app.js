let amigos = [];
let jogoFinalizado = false;

function validarNome() {
    if (jogoFinalizado) {
        alert("O jogo terminou! Clique em Reiniciar para jogar de novo.");
        return;
    }
    let nome = document.getElementById("amigo").value.trim();
    if (nome != "") {
        adicionarNome(nome);
    } else {
        alert("Insira um nome válido dentro do campo!");
        limparCampoIndex();
    }
}

function sortearAmigo() {
    if (jogoFinalizado) {
        alert("O jogo terminou! Clique em Reiniciar para jogar de novo.");
        return;
    } if (amigos.length > 1) {
        numeroSorteado = Math.floor(Math.random() * amigos.length);
        amigoSecreto = amigos[numeroSorteado];
        apagarLista("listaAmigos");
        let resultado = `O amigo secreto sorteado é: ${amigoSecreto}`;
        exibirListas(resultado, "resultado");
        jogoFinalizado = true;
    } else {
        alert("Insira mais de um nome!");
    }
}

function reiniciarJogo() {
    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
    limparCampoIndex();
    amigos = [];
    jogoFinalizado = false;
}

function adicionarNome(nome) {
    if (amigos.includes(nome)) {
        alert("Este nome já está dentro da lista.");
        limparCampoIndex();
    } else {
        exibirListas(nome, "listaAmigos");
        amigos.push(nome);
        limparCampoIndex();
    }
}

function exibirListas(texto, id) {
    let campo = document.getElementById(id);
    campo.innerHTML += `<li>${texto}</li>`;
}

function apagarLista(id) {
    document.getElementById(id).innerHTML = "";
}

function limparCampoIndex() {
    document.getElementById("amigo").value = "";
}



