const nextBtn = document.querySelector('.next-btn');
const video = document.querySelector('.hero-video');

const trailerBtn = document.querySelector('.trailer-btn'); 


const movielist = [
    'hero-1.mp4',
    'hero-2.mp4',
    'hero-3.mp4',
];

let index = 0;
trailerBtn.addEventListener('click', function(){

    index += 1;
    video.src = movielist[index];

    if(index === 3){
        index = 0;
    };

 video.src = movielist[index];

 video.muted = false;
 video.play();
});

function startExperience() {
    video.muted = false;
    video.play();
}