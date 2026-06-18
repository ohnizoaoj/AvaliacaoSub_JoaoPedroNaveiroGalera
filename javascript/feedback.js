function mostrarDados() {
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let origem = document.getElementById("origem").value;
    let mensagem = document.getElementById("mensagem").value;
    let novidades = document.getElementById("novidades").checked ? "Sim" : "Não";

    // Validação simples para garantir que os campos obrigatórios tenham conteúdo antes de exibir
    if (nome.trim() === "" || email.trim() === "") {
        alert("Por favor, preencha os campos obrigatórios (Nome e Email) antes de exibir os dados.");
        return;
    }

    // Oculta o texto inicial informativo
    document.getElementById("status-dados").style.display = "none";

    // Insere o resumo das informações preenchidas
    document.getElementById("conteudo-dados").innerHTML = `
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Onde nos conheceu:</strong> ${origem || "Não informado"}</p>
        <p><strong>Mensagem:</strong> ${mensagem || "Não informada"}</p>
        <p><strong>Receber novidades:</strong> ${novidades}</p>
    `;

    // Exibe a área que contém os dados resumidos e o botão "Enviar Feedback"
    document.getElementById("container-envio").style.display = "block";
    
    // Oculta o botão limpar temporariamente para focar na ação de envio
    document.getElementById("btnLimpar").style.display = "none";
}

function limparDados() {
    // Limpa os campos do formulário
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("origem").value = "";
    document.getElementById("mensagem").value = "";
    document.getElementById("novidades").checked = false;

    // Reseta a seção de saída para o estado inicial
    document.getElementById("status-dados").style.display = "block";
    document.getElementById("container-envio").style.display = "none";
    document.getElementById("conteudo-dados").innerHTML = "";
    document.getElementById("btnLimpar").style.display = "block";
}

function enviarFormulario() {
    // Simula o envio bem-sucedido dos dados
    alert("Feedback enviado com sucesso! Obrigado pela sua participação.");
    
    // Limpa o formulário e reseta a tela após o envio
    limparDados();
}