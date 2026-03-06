class LinearAlgebra {
    static transpose(a){
        if(a instanceof Matrix){
            let result=[];
            for(let i=0;i<a.cols;i++){
                result[i]=[];
                for(let j=0;j<a.rows;j++){result[i][j]=a.get(j,i);}
            }
            return new Matrix(a.cols,a.rows,result);
        }
        if(a instanceof Vector){
            let result=[];
            for(let i=0;i<a.dim;i++){result.push([a.get(i)]);}
            return new Matrix(a.dim,1,result);
        }
        throw new Error("Tipo inválido");
    }

    static sum(a,b){
        if(a instanceof Matrix && b instanceof Matrix){
            if(a.rows!==b.rows||a.cols!==b.cols) throw new Error("Matrizes incompatíveis");
            let result=[];
            for(let i=0;i<a.rows;i++){
                result[i]=[];
                for(let j=0;j<a.cols;j++){result[i][j]=a.get(i,j)+b.get(i,j);}
            }
            return new Matrix(a.rows,a.cols,result);
        }
        if(a instanceof Vector && b instanceof Vector){
            if(a.dim !== b.dim) throw new Error("Vetores incompatíveis");
            let result = [];
            for(let i=0; i<a.dim; i++){ result.push(a.get(i) + b.get(i)); }
            return new Vector(a.dim, result);
        }
        throw new Error("Tipos incompatíveis");
    }

    static times(a,b){
        if(a instanceof Matrix && b instanceof Matrix){
            if(a.rows!==b.rows||a.cols!==b.cols) throw new Error("Matrizes incompatíveis");
            let result=[];
            for(let i=0;i<a.rows;i++){
                result[i]=[];
                for(let j=0;j<a.cols;j++){result[i][j]=a.get(i,j)*b.get(i,j);}
            }
            return new Matrix(a.rows,a.cols,result);
        }
        if(typeof a==="number" && b instanceof Matrix){
            let result=[];
            for(let i=0;i<b.rows;i++){
                result[i]=[];
                for(let j=0;j<b.cols;j++){result[i][j]=a*b.get(i,j);}
            }
            return new Matrix(b.rows,b.cols,result);
        }
        if(a instanceof Vector && b instanceof Vector){
            if(a.dim !== b.dim) throw new Error("Vetores incompatíveis");
            let result = [];
            for(let i=0; i<a.dim; i++){ result.push(a.get(i) * b.get(i)); }
            return new Vector(a.dim, result);
        }
        if(typeof a === "number" && b instanceof Vector){
            let result = [];
            for(let i=0; i<b.dim; i++){ result.push(a * b.get(i)); }
            return new Vector(b.dim, result);
        }
        throw new Error("Tipos incompatíveis");
    }

    static dot(a,b){
        if(a.cols!==b.rows) throw new Error("Multiplicação inválida");
        let result=[];
        for(let i=0;i<a.rows;i++){
            result[i]=[];
            for(let j=0;j<b.cols;j++){
                let sum=0;
                for(let k=0;k<a.cols;k++){sum+=a.get(i,k)*b.get(k,j);}
                result[i][j]=sum;
            }
        }
        return new Matrix(a.rows,b.cols,result);
    }

    static gauss(a){
        let m=JSON.parse(JSON.stringify(a.elements));
        let rows=a.rows;
        let cols=a.cols;
        for(let i=0;i<rows;i++){
            // Pivotamento parcial para evitar divisão por zero
            if(m[i][i] === 0){
                let swapRow = -1;
                for(let j=i+1; j<rows; j++){
                    if(m[j][i] !== 0){ swapRow = j; break; }
                }
                if(swapRow !== -1){
                    let temp = m[i]; m[i] = m[swapRow]; m[swapRow] = temp;
                } else { continue; }
            }
            
            let pivot=m[i][i];
            // Normaliza a linha do pivô
            for(let j=i;j<cols;j++){m[i][j]/=pivot;}
            
            // Zera apenas os elementos ABAIXO do pivô (Eliminação Gaussiana)
            for(let j=i+1;j<rows;j++){
                let factor=m[j][i];
                for(let k=i;k<cols;k++){m[j][k]-=factor*m[i][k];}
            }
        }
        return new Matrix(rows,cols,m);
    }

    static solve(a){
        let m=JSON.parse(JSON.stringify(a.elements));
        let rows=a.rows;
        let cols=a.cols;
        for(let i=0;i<rows;i++){
            // Pivotamento parcial para evitar divisão por zero
            if(m[i][i] === 0){
                let swapRow = -1;
                for(let j=i+1; j<rows; j++){
                    if(m[j][i] !== 0){ swapRow = j; break; }
                }
                if(swapRow !== -1){
                    let temp = m[i]; m[i] = m[swapRow]; m[swapRow] = temp;
                } else { continue; }
            }

            let pivot=m[i][i];
            // Normaliza a linha do pivô
            for(let j=i;j<cols;j++){m[i][j]/=pivot;}
            
            // Zera os elementos ABAIXO e ACIMA do pivô (Gauss-Jordan)
            for(let j=0;j<rows;j++){
                if(j!==i){
                    let factor=m[j][i];
                    for(let k=i;k<cols;k++){m[j][k]-=factor*m[i][k];}
                }
            }
        }
        return new Matrix(rows,cols,m);
    }
}