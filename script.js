// Função para adicionar uma animação rápida de clique nos cards dos pilares
function animarCard(elemento) {
    // Adiciona um efeito de escala suave e altera o fundo temporariamente
    elemento.style.transform = "scale(0.95)";
    elemento.style.backgroundColor = "#e8f5e9";
    
    // Retorna ao estado original após 200 milissegundos
    setTimeout(function() {
        elemento.style.transform = "translateY(-5px)"; // mantém o efeito de hover do CSS
        elemento.style.backgroundColor = "#ffffff";
    }, 200);
}

// Mensagem amigável no console do navegador para confirmar que o script carregou
console.log("Site AgroForte carregado com sucesso! 🌱");
