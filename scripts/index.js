let name, email, phone, addres, birth, message, origin;

document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();
    name = document.getElementById("name").value;
    email = document.getElementById("email").value;
    phone = document.getElementById("phone").value;
    addres = document.getElementById("addres").value;
    birth = document.getElementById("birthDate").value;
    message = document.getElementById("message").value;
    origin = document.getElementById("origin").value;
    alert("Dados salvos! Clique em 'Mostrar' para exibir.");
});
  
document.querySelector("button[type='show']").addEventListener("click", function (){
    let resultado = document.getElementById("resultado");
    if (name) {
        resultado.style.display = "block";
       
        resultado.innerHTML = `
            <h3>Dados recebidos:</h3> 
            <p><strong>Nome: </strong>${name}</p> 
            <p><strong>Email: </strong>${email}</p> 
            <p><strong>Telefone: </strong>${phone}</p> 
            <p><strong>Endereço: </strong>${addres}</p> 
            <p><strong>Data de Nascimento: </strong>${birth}</p> 
            <p><strong>Onde nos conheceu: </strong>${origin}</p> 
            <p><strong>Mensagem: </strong>${message}</p>
        `;
      

    } else {
        alert("Por favor, envie o formulário primeiro!");
    }
});