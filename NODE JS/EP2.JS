// const fs = require('node:fs/promises');
const fs = require('fs');
// fs.writeFile
// fs.appendFile
// fs.copyFile
// fs.rename
// unlink

//fs.writefile
// fs.writeFile("file.txt","Hello krishna", function(err){
//     if(err){
//         console.log(err);       
//     }else{
//         console.log("file created successfully");
//     }
// })

// fs.appendFile
// fs.appendFile("file.txt"," Kaise ho", function(err){
//     if(err){
//         console.log(err);       
//     }else{
//         console.log("file created successfully");
//     }
// })

// fs.renme
// fs.rename("file.txt","file3.txt", function(err){
//     if(err){
//         console.log(err);
//     }else{
//         console.log("file renamed successfully");
//     }
// })

// fs.copyFile
// fs.copyFile("file3.txt","file4.txt", function(err){
//     if(err){
//         console.log(err);
//     }else{
//         console.log("file copied successfully");
//     }
// })

// fs.unlink
// fs.unlink("file4.txt", function(err){
//     if(err){
//         console.log(err);
//     }else{
//         console.log("file deleted successfully");
//     }
// })

// fs.unlink - this method is used to delete a file. It takes the file name and a callback function as arguments. The callback function is called after the file is deleted. If there is an error while deleting the file, it will be passed as an argument to the callback function. Otherwise, it will be null.
// fs.unlink("file3.txt", function(err){
//     if(err){
//         console.log(err);
//     }else{
//         console.log("file deleted successfully");
//     }
// })

// rmdir - this method is used to delete a directory. It takes the directory name and a callback function as arguments. The callback function is called after the directory is deleted. If there is an error while deleting the directory, it will be passed as an argument to the callback function. Otherwise, it will be null.
// fs.rmdir("mydir", function(err){
//     if(err){
//         console.log(err);
//     }else{
//         console.log("directory deleted successfully");
//     }
// })


const http = require('http');
const server = http.createServer(function(req,res){
    // res.write("Hello krishna");
    res.end("Hello krishna");
});

server.listen(3000,function(){
    console.log("server is running on port 3000");
});