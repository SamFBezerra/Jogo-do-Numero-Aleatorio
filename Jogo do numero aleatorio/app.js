let numeroLimite = 10;
let listaDeNumerosSorteados = [];
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1); 
    let quantidadeDeElementos = listaDeNumerosSorteados.length;

    if (quantidadeDeElementos == numeroLimite) {
        listaDeNumerosSorteados = []; // Reseta a lista se todos os números já foram sorteados
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio(); // Chama a função recursivamente se o número já foi sorteado
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido); // Adiciona o número sorteado à lista
        return numeroEscolhido; // Retorna o número se ele não foi sorteado
}
}
let numeroAleatorio = gerarNumeroAleatorio(); 
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female',{rate: 1.2});
}

function iniciarJogo() {
exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Descubra o número secreto entre 1 e 10');
}
iniciarJogo();
function verificarChute() {
    let chute = parseInt(document.querySelector('input').value);

    if (chute <= 0 || null || chute > 10) {
        exibirTextoNaTela('h1', 'Valor inválido');
        exibirTextoNaTela('p', 'O número secreto está entre 1 e 10. Coloque um número válido.');
        limparCampo()
        return;
    }

    if (chute === numeroAleatorio) {
        let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = 'Você descobriu o número secreto em ' + tentativas + ' ' + palavraTentativas + '!, O número era ' + numeroAleatorio + '.';
        exibirTextoNaTela('h1', 'Parabéns, você acertou!');
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute < numeroAleatorio) {
            exibirTextoNaTela('h1', 'Tente novamente');
            exibirTextoNaTela('p', 'O número secreto é maior que ' + chute);
        } else {
            exibirTextoNaTela('h1', 'Tente novamente');
            exibirTextoNaTela('p', 'O número secreto é menor que ' + chute);
        }
        tentativas++;
        limparCampo()
    }
}
function limparCampo() {
    document.querySelector('input').value = '';
    document.querySelector('input').focus();
}
function reiniciarJogo() {
    numeroAleatorio = gerarNumeroAleatorio();
    tentativas = 1;
    iniciarJogo();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    limparCampo();
}