let btn = document.querySelector('button');
let h2 = document.querySelector('h2')
let load = document.querySelector('.innerbox')

let grow = 0;
btn.addEventListener('click', function() {
    
    let num = setInterval(function() {
        grow++
        h2.innerHTML = grow+'%'
        load.style.width = grow+'%'
    },50)

    setTimeout(function() {
        clearInterval(num)
    },5000)
})