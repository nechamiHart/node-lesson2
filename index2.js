const fs =require('fs');

fs.readFile('file1.txt','utf-8',(err,txt1)=>{
    if(err){
        console.log("error!!!")
    }
    else{
        console.log('length of file1:',txt1.length);}
})

fs.readFile('file2.txt','utf-8',(err,txt2)=>{
      if(err){
        console.log("error!!!")
    }
    else{
    console.log(' file2 include :',txt2.includes('over'));
    }
})

fs.readFile('file3.txt','utf-8',(err,txt3)=>{
      if(err){
        console.log("error!!!")
    }
    else{
    console.log('length of file3:',txt3.length);
    }
})

fs.readFile('file4.txt','utf-8',(err,txt4)=>{
    if(err){
        console.log("error!!!")
    } else {
        console.log('length of file4:', txt4.length);
    }

})



    