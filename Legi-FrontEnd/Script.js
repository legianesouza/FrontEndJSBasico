//exe01
function soma(){
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    console.log(n1);
    console.log(n2);

    let resposta = Number(n1) + Number(n2);
    console.log("O resultado da soma é: " + resposta);
    
    let resultSoma = document.getElementById("resultSoma");
    resultSoma.value = resposta;
}
function subtracao(){
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;
    let resposta = Number(n1) - Number(n2);
    let result = document.getElementById("result");
    result.value = resposta;
}
function multiplicacao(){
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;
    let resposta = Number(n1) * Number(n2);
    let result = document.getElementById("result");
    result.value = resposta;
}
function divisao(){
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;
    let resposta = Number(n1) / Number(n2);
    let result = document.getElementById("result");
    result.value = resposta;
}