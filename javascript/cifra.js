let notaGerada = "";

function gerarNota(){
    let notas = ["A", "B", "C", "D", "E", "F", "G"];
    let indice = Math.floor(Math.random() * notas.length);
    notaGerada = notas[indice];
    document.getElementById("aleatorio").innerText = notaGerada;
    document.getElementById("resultado").innerText = "";
    document.getElementById("resposta").value = "";
}
function verificarResposta(){
    let resposta = document.getElementById("resposta").value.trim().toLowerCase();
    let correta = "";

    switch(notaGerada){
        case "C":
            correta = "do";
            break;
        case "D":
            correta = "re";
            break;
        case "E":
            correta = "mi";
            break;
        case "F":
            correta = "fa";
            break;
        case "G":
            correta = "sol";
            break;
        case "A":
            correta = "la";
            break;
        case "B":
            correta = "si";
            break;
    }
    let resultado = document.getElementById("resultado");
    if(resposta === correta){
        resultado.innerText ="Parabéns! Resposta correta.";
    }else{
        resultado.innerText ="Resposta incorreta. A resposta correta é: "+ correta;
    }
}