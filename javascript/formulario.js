
function exibirDados(event) {
    event.preventDefault();
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let DtNascimento = document.getElementById("data").value;
    let partes= DtNascimento.split("-");
    let data = new Date(partes[0], partes[1]-1, partes[2]);
    let dataFomatada= data.toLocaleDateString("pt-BR");
    let motivo = document.getElementById("motivo").value;
    let mensagem = document.getElementById("mensagem").value;

    document.getElementById("Dados").innerText = "Dados Informados";
    document.getElementById("resultadoNome").innerText = "Nome: " + nome;
    document.getElementById("resultadoEmail").innerText = "E-mail: " + email;
    document.getElementById("resultadoTelefone").innerText = "Telefone: " + telefone;
    document.getElementById("resultadoData").innerText = "Data de Nascimento: " + dataFomatada;
    document.getElementById("resultadoMotivo").innerText = "Motivo: " + motivo ;
    document.getElementById("resultadoMensagem").innerText = "Mensagem: " + mensagem;
    document.getElementById("Enviar").innerText = "Enviar";
}

function limparResultado(event) {
    event.preventDefault();
    document.getElementById("Dados").innerText = "";
    document.getElementById("resultadoNome").innerText = "";
    document.getElementById("resultadoEmail").innerText = "";
    document.getElementById("resultadoTelefone").innerText = "";
    document.getElementById("resultadoData").innerText = "";
    document.getElementById("resultadoMotivo").innerText = "";
    document.getElementById("resultadoMensagem").innerText = "";
    document.getElementById("Enviar").innerText = "";
}
function Enviar() {
    alert("Formulário enviado com sucesso!");
}