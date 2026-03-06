let matrizA=null;
let matrizB=null;

function criarMatriz(tipo){
    let rows=document.getElementById("rows"+tipo).value;
    let cols=document.getElementById("cols"+tipo).value;
    let html="";
    for(let i=0;i<rows;i++){
        for(let j=0;j<cols;j++){
            html+=`<input id="${tipo}${i}${j}" type="number" style="width:50px" value="0">`;
        }
        html+="<br>";
    }
    document.getElementById("inputs"+tipo).innerHTML=html;
}

function pegarMatriz(tipo){
    let rows=parseInt(document.getElementById("rows"+tipo).value);
    let cols=parseInt(document.getElementById("cols"+tipo).value);
    let elements=[];
    for(let i=0;i<rows;i++){
        elements[i]=[];
        for(let j=0;j<cols;j++){
            let val = parseFloat(document.getElementById(`${tipo}${i}${j}`).value);
            elements[i][j] = isNaN(val) ? 0 : val;
        }
    }
    return new Matrix(rows,cols,elements);
}

function mostrar(m){
    let txt="";
    for(let i=0;i<m.rows;i++){
        txt+=m.elements[i].map(n=>Number(n.toFixed(3))).join("\t")+"\n";
    }
    document.getElementById("resultado").textContent=txt;
}

function mostrarErro(erro){
    document.getElementById("resultado").textContent="Erro: " + erro.message;
}

function transposta(tipo){
    try {
        if(tipo==="A"){ matrizA=pegarMatriz("A"); mostrar(LinearAlgebra.transpose(matrizA)); }
        else{ matrizB=pegarMatriz("B"); mostrar(LinearAlgebra.transpose(matrizB)); }
    } catch(e) { mostrarErro(e); }
}

function soma(){
    try { matrizA=pegarMatriz("A"); matrizB=pegarMatriz("B"); mostrar(LinearAlgebra.sum(matrizA,matrizB)); } 
    catch(e) { mostrarErro(e); }
}

function multiplicar(){
    try { matrizA=pegarMatriz("A"); matrizB=pegarMatriz("B"); mostrar(LinearAlgebra.times(matrizA,matrizB)); } 
    catch(e) { mostrarErro(e); }
}

function dot(){
    try { matrizA=pegarMatriz("A"); matrizB=pegarMatriz("B"); mostrar(LinearAlgebra.dot(matrizA,matrizB)); } 
    catch(e) { mostrarErro(e); }
}

function gauss(tipo){
    try {
        if(tipo==="A"){ matrizA=pegarMatriz("A"); mostrar(LinearAlgebra.gauss(matrizA)); }
        else{ matrizB=pegarMatriz("B"); mostrar(LinearAlgebra.gauss(matrizB)); }
    } catch(e) { mostrarErro(e); }
}

function solve(tipo){
    try {
        if(tipo==="A"){ matrizA=pegarMatriz("A"); mostrar(LinearAlgebra.solve(matrizA)); }
        else{ matrizB=pegarMatriz("B"); mostrar(LinearAlgebra.solve(matrizB)); }
    } catch(e) { mostrarErro(e); }
}