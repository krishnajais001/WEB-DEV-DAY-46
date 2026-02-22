// fundamentals of JavaScipt
// arrays and objects
// function return
// async js coding 

// var arr = [1,2,3,4,"krishna",true,false,{},function(){},];
// var arr = [1,2,3,4];
// foreach map , filter, reduce find indexOf

// forEach method is used to iterate over an array and execute a provided function once for each array element. It does not return a new array, but it allows you to perform side effects on each element of the array.
// arr.forEach(function(val){
//     console.log(val +" hello" ); 
// })

// map method is used to create a new array by applying a provided function to each element of the original array. It returns a new array with the results of calling the provided function on every element in the original array.

// var ans =arr.map(function(val){
//     return val+13;
// })
// console.log(ans);

// filter method is used to create a new array with all elements that pass the test implemented by the provided function. It returns a new array with the elements that satisfy the condition specified in the function.


// let ans2 = arr.filter(function(val){
//     if(val>13){
//         return true;
//     }else{        
//         return false;
//     }
// });
// console.log(ans2);

// let ans = arr.find(function(val){
//     if(val==2){
//         return true;    
//     }else{
//         return false;
//     } 
// })
// console.log(ans);

// fundamentals of JavaScipt
// arrays and objects
// function return
// async js coding

// objects are key value pair data structure in js
// var obj = {
//     name:"krishna",
//     age:23
// }

// Object.freeze(obj); // this will make the object immutable
// obj.name = "krishna kumar";
// for accessing the value of object we can use dot notation or bracket notation
// console.log(obj.name);
// console.log(obj["age"]);
