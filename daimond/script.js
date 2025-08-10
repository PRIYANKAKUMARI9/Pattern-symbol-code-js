
let n=5;

for(let i=1; i<=n; i++){//i start 1,2,3,4,5

    let space= " ".repeat(n-i)

    let staradd= "*".repeat(2 * i- 1);// always diamon start odd number
    console.log(space+staradd);

}

for(let i=n-1; i>=1; i--){// = to nhi hai to 4 se start hoga, 4,3,2,1
    let space=" ".repeat(n-i)

    let staradd="*".repeat(2*i-1)

    console.log(space + staradd);
    

}





