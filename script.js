// ===============================
//  ColorGuess DX - Derek Edition
//  Jogo de adivinhação de cores
// ===============================

// Array de cores nomeadas do HTML
const cores = [
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
  "orange",
  "pink",
  "brown",
  "gray",
  "cyan",
];

let corSecreta = "";
let tentativasMax = 3;
let tentativasRestantes = tentativasMax;
const corFundoInicial = "#111827"; // fundo base do body

// Pega os elementos do DOM
const body = document.body;
const inputPalpite = document.getElementById("palpite");
const btnAdivinhar = document.getElementById("btnAdivinhar");
const btnJogarNovamente = document.getElementById("btnJogarNovamente");
const spanTentativas = document.getElementById("tentativas-valor");
const mensagem = document.getElementById("mensagem");
const listaCoresEl = document.getElementById("listaCores");

// Mostra a lista de cores pro jogador não chutar "verde limão neon kkk"
listaCoresEl.textContent = cores.join(" | ");

// Sorteia uma cor aleatória do array
function sortearCor() {
  const indice = Math.floor(Math.random() * cores.length);
  corSecreta = cores[indice];
  // debug no console (profissional mode)
  console.log("Cor secreta do Derek:", corSecreta);
}

// Atualiza as tentativas restantes no HTML
function atualizarTentativas() {
  spanTentativas.textContent = tentativasRestantes;
}

// Exibe mensagem na tela com estilo (sucesso, erro, info)
function exibirMensagem(texto, tipo = "info") {
  mensagem.textContent = texto;
  mensagem.className = "mensagem " + tipo;
}

// Trava o jogo quando termina (acertou ou acabou as tentativas)
function encerrarJogo() {
  btnAdivinhar.disabled = true;
  inputPalpite.disabled = true;
  btnJogarNovamente.classList.remove("hidden");
}

// Reinicia o jogo: nova cor, reseta tentativas, reseta estilo
function reiniciarJogo() {
  tentativasRestantes = tentativasMax;
  atualizarTentativas();
  sortearCor();
  exibirMensagem("Novo jogo na área. Bora ver se agora acerta. 🎯", "info");
  body.style.backgroundColor = corFundoInicial;
  inputPalpite.value = "";
  inputPalpite.disabled = false;
  inputPalpite.focus();
  btnAdivinhar.disabled = false;
  btnJogarNovamente.classList.add("hidden");
}

// Lógica de tentativa de adivinhação
function tentarAdivinhar() {
  let palpite = inputPalpite.value.trim().toLowerCase();

  if (!palpite) {
    exibirMensagem("Digita alguma coisa aí antes de chutar, pô. 😒", "erro");
    return;
  }

  // Garantir que o jogador use cores válidas
  if (!cores.includes(palpite)) {
    exibirMensagem(
      "Cor inválida. Usa só as que estão na lista ali embaixo, meu nobre. 😉",
      "erro"
    );
    inputPalpite.value = "";
    inputPalpite.focus();
    return;
  }

  // Acertou a cor
  if (palpite === corSecreta) {
    body.style.backgroundColor = corSecreta;
    exibirMensagem("ACERTOU, MISERÁVI! 🎉🟢", "sucesso");
    encerrarJogo();
  } else {
    // Errou a cor
    tentativasRestantes--;
    atualizarTentativas();

    if (tentativasRestantes > 0) {
      exibirMensagem(
        `Errou! Ainda tem ${tentativasRestantes} tentativa(s). Respira e tenta de novo. 🔁`,
        "erro"
      );
      inputPalpite.value = "";
      inputPalpite.focus();
    } else {
      exibirMensagem(
        `GG, acabou! A cor correta era: ${corSecreta.toUpperCase()}. 💀`,
        "erro"
      );
      encerrarJogo();
    }
  }
}

// Eventos
btnAdivinhar.addEventListener("click", tentarAdivinhar);

btnJogarNovamente.addEventListener("click", reiniciarJogo);

// Permite apertar Enter no input pra tentar adivinhar
inputPalpite.addEventListener("keyup", (event) => {
  if (event.key === "Enter" && !btnAdivinhar.disabled) {
    tentarAdivinhar();
  }
});

// Start do game quando a página carrega
window.addEventListener("DOMContentLoaded", () => {
  atualizarTentativas();
  sortearCor();
  exibirMensagem(
    "Tenta adivinhar a cor secreta. Se passar vergonha, ninguém viu. 😁",
    "info"
  );
});
