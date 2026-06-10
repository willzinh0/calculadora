//REFERENCIA PARA O CAMPO DE TELA (DISPLAY)


const tela = document.getElementById("tela")

function adicionarvalor(valor){
    tela.value += valor 
    }
//função limpar tela  

function limpartela(){
    tela.value = ""
}

//nova função ele apaga o ultimo caracteri da tela 

function apagarultimo(){
    tela.value = tela.value.slice(0, -1)
}

//calcular resultado 

function calcularresultado(){
    try{
        tela.value = eval(tela.value)
    }
    catch(erro){
        tela.value = "❌ERRO❌"
    }
}

//evento 
//permite excutar o codigo quando algo acontece
//teclado 


   document.addEventListener("keydown",function(evento){
    const tecla = evento.key 
    if("0123456789/*-+.".includes(tecla)){
        adicionarvalor(tecla)

    }

    if (tecla === "Enter" || tecla === "="){
        calcularresultado()
    }
    if (tecla === "Backspace"){
    apagarultimo()
    }

    if (tecla === "Espace"){
         limpartela()
    }
   })