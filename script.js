const holes = document.querySelectorAll('.hole');
const scoreBoard = document.getElementById('score');
const startBtn = document.getElementById('startBtn');

let lastHole;
let timeUp = false;
let score = 0;


function randomHole(holes){
    const idx = Math.floor(Math.random()*holes.length);
    const hole = holes[idx];
    if(hole === lastHole){
        return randomHole(holes);
    }
    lastHole = hole;
    return hole;
}


function peep(){
    const time = Math.random() * 1000 + 500; // 0.5s to 1.5s
    const hole = randomHole(holes);
    const mole = document.createElement('div');
    mole.classList.add('mole');
    hole.appendChild(mole);

    setTimeout(()=>{
        hole.removeChild(mole);
        if(!timeUp) peep();
    }, time);
}


function startGame(){
    score = 0;
    scoreBoard.textContent = score;
    timeUp = false;
    peep();
    setTimeout(()=> timeUp = true, 20000); 
}


holes.forEach(hole => {
    hole.addEventListener('click', e=>{
        if(e.target.classList.contains('mole')){
            score++;
            scoreBoard.textContent = score;
            e.target.remove();
        }
    });
});

startBtn.addEventListener('click', startGame);
