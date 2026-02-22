// EXAMPLE OF SYNCHRONOUS JS CODING
// function sync(){
//     console.log('first');
// }
// sync();
// console.log('second');

// EXAMPLE OF ASYNCHRONOUS JS CODING
// setTimeout(function(){
//     console.log('Third');
// },3000);

// function sync(){
//     console.log('first');
// }
// sync();
// console.log('second');

// let meraPromise = new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log('I am inside Promise');
//         // resolve("Promise resolved");
//         reject(new Error("Promise rejected"));
//     },3000);
// });

// console.log('pehla');

// for(let i=0;i<10;i++){
//     setTimeout(function(){
//         console.log(i);
//     },5000);
// }

// console.log('pehla');


// let wadda1 = new Promise(function(resolve,reject){
//     setTimeout(() => {
//         resolve("SetTimeout 1 Started");
//     },2000);
// });

// wadda1.then(() => {
//    let wadda2 = new Promise(function(resolve,reject){
//         setTimeout(() => {
//             resolve("wadda 2 resolved");
//         },2000);
//     });
//     return wadda2;
// }).then((value) => {
//     console.log(value);
// });
async function utility() {
    let delhiKaMausam = new Promise(function(resolve,reject){
    setTimeout(() => {
        resolve("Delhi me bhut grmi hai");
    },1000);
});

let hyderbadKaMausam = new Promise(function(resolve,reject){
    setTimeout(() => {
        resolve("Hyderabad me cool hai");
    },1000);
});
let dMausam = delhiKaMausam;
let hMausam = hyderbadKaMausam;
return [dMausam,hMausam];
}

console.log(utility());
