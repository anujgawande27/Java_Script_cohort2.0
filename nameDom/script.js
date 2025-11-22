let btn = document.querySelector('button')
let main = document.querySelector('main')

btn.addEventListener('mouseover', function() {
    let div = document.createElement('div')

    let c1 = Math.floor(Math.random()*70)

    let l1 = Math.floor(Math.random()*256)
    let l2 = Math.floor(Math.random()*256)
    let l3 = Math.floor(Math.random()*256)
    div.style.width = c1+'px'
    div.style.height = c1+'px'
    div.style.border = `2px solid rgb(${l1},${l2},${l3})`
    div.style.borderRadius = '50%'

    div.style.position = 'absolute'
    let x = Math.random()*90
    let y = Math.random()*90
    div.style.left = x+'%'
    div.style.top = y+'%'

    main.appendChild(div)
})