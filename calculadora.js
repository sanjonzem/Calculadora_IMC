 function calcularIMC() { 
        
    // Entrada  de dados 
            let peso = document.getElementById("peso").value;
            let altura = document.getElementById("altura").value;



    // Processamento de dados
            let imc = peso / (altura * altura);


    // Saída de dados

        document.getElementById("resultado").innerText = "Seu IMC é: " + imc.toFixed(2);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    document.getElementById("classificacao").innerText = classificacao;

}