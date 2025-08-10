/*
Ao carregar a página:
1-gerar um numero entre 1 e 100 e armazená-lo em uma variável
2-definir o numero máximo de tentativas
3- inicializar o contador de tentativas

Ao clicar no botão chutar:
1- capturar o valor inserido no input
2- validar se o palpite é um número válido entre 1 e 100
3- comparar o palpite com o número secreto e exibir uma mensagem:
"voce acertou " jogo termina
"o numero secreto é maior" jogador continua jogando
"numero secreto é menor" jogador continua tentando
4- diminuir contador de tentativas
5- exibir o numero de tentativas restantes
6- se o jogador atingir o número máximo de tentativas o jogo termina com a mensagem: 
"voce perdeu!! o numero secreto era X"


dicas:
utilizar Math.random() para gerar o número aleatório
usar parseInt( ) para converter o valor do input em numero inteiro
usar estruturas de controle
usar loops while ou for para controlar tentativas do jogador

*/

const gerarNumero = (min, max) => parseInt(Math.floor(Math.random() * 100) + 1);
let tentativas = 8;
let misterioso = gerarNumero();


function analisarChute() {

    const recebeChute = parseInt(document.getElementById("numero").value);

    if (recebeChute <= 100 && recebeChute >= 1) {

        //Numero dentro do padrao correto

        if (tentativas > 0) {
            tentativas--;

            //Recebe a entrada do número do usuário

            if (recebeChute === misterioso) {

                //Acertou o numero misterioso

                document.getElementById("mensagem").textContent = "Você acertou!";
                document.getElementById("resetar").style.display = "inline";
                return;

            }

            else if (recebeChute < misterioso) {

                //Numero informado é menor que o correto

                document.getElementById("mensagem").textContent = "O número correto é maior.";

            }

            else {

                //Numero informado é maior que o correto

                document.getElementById("mensagem").textContent = "O número é menor.";

            }
            document.getElementById("tentativas").textContent = `Tentativas restantes: ${tentativas}`;

            if (tentativas === 0 && recebeChute !== misterioso) {

                document.getElementById("mensagem").textContent = `Você perdeu! O número era ${misterioso}.`;
                document.getElementById("resetar").style.display = "inline"; // mostra botão
                return;

            }

        }


    }

    else {

        //Numero fora do padrão de requisitos

        document.getElementById("mensagem").textContent = "Insira um número entre 1 e 100.";

    }

}

//Função para botão de resetar o jogo

function resetarJogo() {
    //Gera novo numero
    tentativas = 8;
    misterioso = gerarNumero();
    document.getElementById("mensagem").textContent = "";
    document.getElementById("tentativas").textContent = `Tentativas restantes: ${tentativas}`;
    document.getElementById("numero").value = "";
    //Apaga o botao novamente depois do clique
    document.getElementById("resetar").style.display = "none";
}






