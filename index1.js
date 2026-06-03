const fs =require('fs');

const start=Date.now();

const txt1=fs.readFileSync('file1.txt','utf-8');
const txt2=fs.readFileSync('file2.txt','utf-8');
const txt3=fs.readFileSync('file3.txt','utf-8');

const end=Date.now();


console.log('length of file1:',txt1.length);
console.log(' file2 include :',txt2.includes('over'));
console.log('length of file3:',txt3.length);  


console.log('time taken to read files:',end-start,'ms');