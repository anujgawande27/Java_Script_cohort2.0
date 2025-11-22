let add = document.querySelector('#add');
let frnd = document.querySelector('h3');

add.addEventListener('click', function() {
    frnd.innerHTML = 'Friends'
    add.style.backgroundColor = 'green'
})

let remove = document.querySelector('#remove')

remove.addEventListener('click', function() {
    frnd.innerHTML = 'Stranger'
    add.style.backgroundColor = 'rgb(22, 22, 106)'
})