// Seleciona o botão
const btn = document.getElementById("btn-coracao");

// Função para criar corações
function criarCoracao() {
  const coracao = document.createElement("div");
  coracao.classList.add("heart");
  coracao.innerText = "❤️";
  
  // Define posição aleatória no eixo X
  coracao.style.left = Math.random() * 100 + "vw";
  // Tamanhos diferentes
  coracao.style.fontSize = Math.random() * 20 + 15 + "px";
  // Duração da animação aleatória
  coracao.style.animationDuration = Math.random() * 3 + 3 + "s";

  document.body.appendChild(coracao);

  // Remove depois de um tempo
  setTimeout(() => {
    coracao.remove();
  }, 5000);
}

// Evento de clique
btn.addEventListener("click", () => {
  // Cria vários corações de uma vez
  for (let i = 0; i < 10; i++) {
    setTimeout(criarCoracao, i * 200);
  }
});

// Cria corações automáticos de tempo em tempo
setInterval(criarCoracao, 1500);
