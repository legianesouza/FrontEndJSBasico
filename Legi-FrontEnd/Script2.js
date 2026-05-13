console.log("JS 2 externo ok!");

function calculaMedia(){
    let soma = 0
    let media = 0
    let valores = document.getElementById("valores").value;
    console.log(valores);
    let array_numeros = valores.split("/");
    console.log(array_numeros.length;i++)
    let qtdeNum = array_numeros.length;
    for (let i = 0; i< array_numeros.length;i++){
        soma = soma + array_numeros[i];
    
    }
    console.log(soma);
    media = soma/qtdeNum;
    console.log(media);

    let p = document.getElementById("media");
    p.innerText = "A média é :" + media;
}

//exe03
function verifica(){
    alert('ola');
}