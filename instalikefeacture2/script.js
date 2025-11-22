let love = document.querySelector('i')
let btn = document.querySelector('.img')

btn.addEventListener('dblclick', function() {
    love.style.opacity = '1'

    setTimeout(function() {
        love.style.transform = 'translate(-50%, -60%) scale(1) rotate(10deg)'
    },1000)
    setTimeout(function() {
        love.style.transform = 'translate(-50%, -200%) scale(1) rotate(50deg)'
    },1200)
    setTimeout(function() {
        love.style.opacity = '0'
    },1300)
    setTimeout(function() {
        love.style.transform = 'translate(-50%, -50%) scale(0) rotate(0deg)'
    },1500)
})