let btn = document.querySelector('button')
let main = document.querySelector('main')
btn.addEventListener('click', function() {
    
    let div = document.createElement('div')

    div.style.width = '100px'
    div.style.height = '100px'

    let c1 = Math.floor(Math.random()*256)
    let c2 = Math.floor(Math.random()*256)
    let c3 = Math.floor(Math.random()*256)

    div.style.backgroundColor = `rgb(${c1},${c2},${c3})`

    let x = Math.random()*100
    let y = Math.random()*100

    div.style.position = 'absolute'
    div.style.left = x+'%'
    div.style.top = y+'%'
    
    let rot = Math.floor(Math.random()*360)
    div.style.rotate = rot+'deg'
    div.style.borderRadius = '10px'
    main.appendChild(div)
})