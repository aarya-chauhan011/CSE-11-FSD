const a=[1,2,3,4,5,6,7,8,9];
const even=a.filter((a)=>a%2==0);
console.log("a=",a);
console.log("even=",even)
const square=even.map((even)=>even*even);
console.log("square=",square)
const sum=square.reduce((a,b)=>a+b);
console.log("sum=",sum);