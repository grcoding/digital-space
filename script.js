// Função para direcionar ao WhatsApp com mensagem personalizada
function enviarMensagem(nomeDoPlano) {
    // Insira seu número de telefone com DDD (apenas números)
    const numeroTelefone = "5511999999999"; 
    
    // Mensagem elegante pré-definida
    const mensagem = `Olá! Visitei a Landing Page da Digital Space e gostaria de agendar uma consulta estratégica para conhecer mais sobre o Pacote ${nomeDoPlano}.`;
    
    // Codifica o texto para formato de URL
    const mensagemFormatada = encodeURIComponent(mensagem);
    
    // Cria o link final do WhatsApp
    const urlWhatsApp = `https://wa.me/${5562981435855}?text=${mensagemFormatada}`;
    
    // Abre o link em uma nova aba
    window.open(urlWhatsApp, '_blank');
}

// Opcional: Efeito simples de mudar o fundo do Header ao rolar a página
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.02)";
        header.style.backgroundColor = "rgba(253, 246, 246, 0.98)";
    } else {
        header.style.boxShadow = "none";
        header.style.backgroundColor = "rgba(253, 246, 246, 0.9)";
    }
});