class Matrix {
    constructor(rows, cols, elements){
        if(rows <= 0 || cols <= 0) throw new Error("Linhas e colunas devem ser maiores que 0");
        if(elements.length !== rows) throw new Error("Número de linhas do array inválido");
        this.rows = rows;
        this.cols = cols;
        this.elements = elements;
    }
    get(i, j){
        if(i < 0 || i >= this.rows || j < 0 || j >= this.cols) throw new Error("Índice fora da matriz");
        return this.elements[i][j];
    }
    set(i, j, value){
        if(i < 0 || i >= this.rows || j < 0 || j >= this.cols) throw new Error("Índice fora da matriz");
        this.elements[i][j] = value;
    }
}