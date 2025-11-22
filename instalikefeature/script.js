let img = document.querySelector('img')
let love = document.querySelector('i')
img.addEventListener('dblclick', function() {
    love.style.opacity = '1'

    setTimeout(function() {
        love.style.opacity = '1'
        love.style.transform = 'translate(-50%, -50%) scale(1) rotate(0deg)'
    },800)
    setTimeout(function() {
        love.style.transform = 'translate(-50%, -300%) scale(1) rotate(60deg)'
    },1400)
    setTimeout(function() {
        love.style.opacity = '0'
    }, 1500);
    setTimeout(function() {
        love.style.transform = 'translate(-50%, -50%) scale(0) rotate(0deg)'
    },1600)
})