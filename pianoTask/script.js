let body = document.body

let music = {
    tracks: [
        new Audio('./piano music/28.mp3'),
        new Audio('./piano music/29.mp3'),
        new Audio('./piano music/30.mp3'),
        new Audio('./piano music/31.mp3'),
        new Audio('./piano music/32.mp3'),
        new Audio('./piano music/33.mp3'),
        new Audio('./piano music/34.mp3'),
        new Audio('./piano music/35.mp3'),
        new Audio('./piano music/36.mp3'),
        new Audio('./piano music/37.mp3'),
        new Audio('./piano music/38.mp3'),
        new Audio('./piano music/39.mp3'),
        new Audio('./piano music/40.mp3'),
        new Audio('./piano music/41.mp3'),
        new Audio('./piano music/42.mp3'),
        new Audio('./piano music/43.mp3'),
        new Audio('./piano music/44.mp3'),
        new Audio('./piano music/45.mp3'),
        new Audio('./piano music/46.mp3'),
        new Audio('./piano music/47.mp3'),
        new Audio('./piano music/48.mp3'),
        new Audio('./piano music/49.mp3')
    ]
}
let btn1 = document.querySelector("#btn1")
let btn2 = document.querySelector("#btn2")
let btn3 = document.querySelector("#btn3")
let btn4 = document.querySelector("#btn4")
let btn5 = document.querySelector("#btn5")
let btn6 = document.querySelector("#btn6")
let btn7 = document.querySelector("#btn7")
let btn8 = document.querySelector("#btn8")
let btn9 = document.querySelector("#btn9")
let btn10 = document.querySelector("#btn10")
let btn11 = document.querySelector("#btn11")
let btn12 = document.querySelector("#btn12")
let btn13 = document.querySelector("#btn13")
let btn14 = document.querySelector("#btn14")
let btn15 = document.querySelector("#btn15")
let btn16 = document.querySelector("#btn16")
let btn17 = document.querySelector("#btn17")
let btn18 = document.querySelector("#btn18")
let btn19 = document.querySelector("#btn19")
let btn20 = document.querySelector("#btn20")

body.addEventListener('keydown', function(keys) {
    if(keys.key === 'a') {
        music.tracks[0].play()
        setTimeout(() => {
            btn6.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn6.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'b') {
        music.tracks[1].play()
        setTimeout(() => {
            btn1.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn1.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'c') {
        music.tracks[2].play()
        setTimeout(() => {
            btn2.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn2.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'd') {
        music.tracks[3].play()
        setTimeout(() => {
            btn3.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn3.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'e') {
        music.tracks[4].play()
        setTimeout(() => {
            btn4.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn4.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'f') {
        music.tracks[5].play()
        setTimeout(() => {
            btn5.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn5.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'g') {
        music.tracks[6].play()
        setTimeout(() => {
            btn6.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn6.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'A') {
        music.tracks[7].play()
        setTimeout(() => {
            btn7.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn7.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'B') {
        music.tracks[8].play()
        setTimeout(() => {
            btn8.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn8.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'C') {
        music.tracks[9].play()
        setTimeout(() => {
            btn9.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn9.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'D') {
        music.tracks[10].play()
        setTimeout(() => {
            btn10.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn10.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'E') {
        music.tracks[11].play()
        setTimeout(() => {
            btn11.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn11.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'F') {
        music.tracks[12].play()
        setTimeout(() => {
            btn12.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn12.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'G') {
        music.tracks[13].play()
        setTimeout(() => {
            btn13.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn13.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'h') {
        music.tracks[14].play()
        setTimeout(() => {
            btn14.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn14.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'i') {
        music.tracks[15].play()
        setTimeout(() => {
            btn15.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn15.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'j') {
        music.tracks[16].play()
        setTimeout(() => {
            btn16.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn16.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'k') {
        music.tracks[17].play()
        setTimeout(() => {
            btn17.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn17.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'l') {
        music.tracks[18].play()
        setTimeout(() => {
            btn18.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn18.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'm') {
        music.tracks[19].play()
        setTimeout(() => {
            btn19.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn19.style.scale = '1'
        }, 500);
    }
    if(keys.key === 'n') {
        music.tracks[20].play()
        setTimeout(() => {
            btn20.style.scale = '0.95'
        }, 200);
        setTimeout(() => {
            btn20.style.scale = '1'
        }, 500);
    }
    
})
// let sound1 = new Audio('./piano music/28.mp3')
// let btn = document.querySelector('#btn1')

// btn.addEventListener('click', function() {
//     sound1.play()
// })