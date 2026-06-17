const lantern = document.getElementById("lantern");

let angle = 0;
let isRunning = true;

function rotateLantern(){

if(isRunning){
angle += 0.5;

lantern.style.transform =
`rotateX(-10deg) rotateY(${angle}deg)`;
}

requestAnimationFrame(rotateLantern);

}

rotateLantern();

const faces = document.querySelectorAll(".face");

faces.forEach(face => {

face.addEventListener("mouseenter", () => {
isRunning = false;
});

face.addEventListener("mouseleave", () => {
isRunning = true;
});

});