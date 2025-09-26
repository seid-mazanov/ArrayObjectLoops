// Armstrong ədədləri
for (let num = 1; num <= 1000; num++) {
    let str = num.toString();
    let sum = 0;
    for (let i = 0; i < str.length; i++) {
        sum += Math.pow(parseInt(str[i]), 3);
    }
    if (sum === num) {
        console.log("Armstrong:", num);
    }
}

// 1-10 vurma cədvəli
for (let i = 1; i <= 10; i++) {
    let row = "";
    for (let j = 1; j <= 10; j++) {
        row += (i * j) + "\t";
    }
    console.log(row);
}

// Array əməliyyatları
let arr = [203, 19, 2, 13, 196, 86, 35, 77];
console.log("Ən böyük ədəd:", Math.max(...arr));

let num = Number(prompt("Bir ədəd daxil et:"));
if (arr.includes(num)) {
    console.log(num + " array-də VAR");
} else {
    console.log(num + " array-də YOXDUR");
}