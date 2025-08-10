let row=6;//outer loop
let col=3;//inner loop
let pattern="";

for (let i=0; i<row; i++){
    for(let i=0; i<col; i++){
        pattern=pattern + "*"
    }
    pattern =pattern + "\n";
}

console.log(pattern);
