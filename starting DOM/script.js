// // dom ke 4 main pillers
// // Selection
// // changing HTML
// // change CSS
// // event listener

// var h1 = document.querySelector('h1');

// h1.addEventListener('dblclick', function () {
//     h1.innerHTML = 'hello'
//     h1.style.backgroundColor = 'red'
// })

let main = document.querySelector('main')
let h3 = document.querySelector('h3')
let btnInc = document.querySelector("#btn1")
let btnDec = document.querySelector('#btn2')
let a = 0;
btnInc.addEventListener('click',function() {
    a++;
    h3.innerHTML = a;
    if(a>0) main.style.backgroundColor = 'green';
})

btnDec.addEventListener('click',function() {
    a--;
    h3.innerHTML = a;
    if(a<0) main.style.backgroundColor = 'red';
})
