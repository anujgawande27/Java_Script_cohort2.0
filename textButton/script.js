let arr = ['Sheryians is best', 'lets learn', 'Keep precticing', 'lets go', 'you can do it.', 'i have an trust on you', 'sarthak bhaiya is best teacher.', 'harsh bhaiya is great teacher.','learning MERN','JS is love']

let btn = document.querySelector('button')
let main = document.querySelector('main')
btn.addEventListener('click',function() {
    let h2 = document.createElement('h2')
    let num = Math.floor(Math.random()*arr.length)
    h2.innerHTML = arr[num]

    let x = Math.random()*85
    let y = Math.random()*85
    let rot = Math.random()*360
    let sl = Math.floor(Math.random()*3)

    console.log(sl)

    h2.style.position = 'absolute'
    h2.style.left = x+'%'
    h2.style.top = y+'%'
    h2.style.rotate = rot+'deg'
    h2.style.scale = sl

    main.appendChild(h2)
})