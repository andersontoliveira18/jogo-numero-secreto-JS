let listaDeNumerosSorteados = []; // Lista para armazenar os números já sorteados.
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio(); // Chama a função para gerar o número secreto.
let tentativas = 1; // Variável para contar as tentativas. 
// Função para exibir na tela sem precisar criar varios 'let'.
function exibirTextoNaTela (tag, texto) {  
    let campo = document.querySelector (tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate : 1.15});
}

function exibirMensagemInicial () {
    exibirTextoNaTela('h1', 'Jogo do número secreto.');
    exibirTextoNaTela('p', 'Descubra o número secreto entre 1 e 10!');
}

exibirMensagemInicial();

//Função para o botão chute.
function verificarChute () {
    let chute = document.querySelector('input').value;
    // como colocar para aparecer na tela
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        let  mensagemTentativas = `Você acertou o número secreto em ${tentativas} ${palavraTentativas}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', ' O número secreto é menor!');
        } else {
            exibirTextoNaTela('p', ' O número secreto é maior!');
        }
        tentativas++;
        limparCampo();
    }
}

// Função para gerar número aleatório.
function gerarNumeroAleatorio () { 
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    // Verifica se todos os números já foram sorteados
    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = []; // Reseta a lista se todos os números foram sorteados
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {    
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log('Número sorteado: ' + numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo () {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 1;
    limparCampo();
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}