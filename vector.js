class Vector {
    constructor(dim, elements){
        if(dim <= 0) throw new Error("Dimensão inválida");
        if(elements.length !== dim) throw new Error("Tamanho do vetor inválido");
        this.dim = dim;
        this.elements = elements;
    }
    get(i){
        if(i < 0 || i >= this.dim) throw new Error("Índice fora do vetor");
        return this.elements[i];
    }
    set(i, value){
        if(i < 0 || i >= this.dim) throw new Error("Índice fora do vetor");
        this.elements[i] = value;
    }
}