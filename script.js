//Create a webpage with a 16*16 grid of square divs
//1.Create a large container to store the divs
//2.Append each div as chldren of this container
//3.Create a 16*16 layout
//4.How would you get two divs next to each other?
//5.Get 16 divs next to each other

//when the mouse enters a div in the grid have a color change take place
//add an eventlistener for mouseenter to each div in the grid
//write a function that causes a color change
//can do this by adding a new class to it in css or changing inline javascript

//Add a button that triggers an prompt when pressed
//The prompt will then ask the user for the number of sqaures per side for the grid
//At this stage the existing grid should a) be removed and b) be replaced by a new grid in the same total space as before
//Write a function that deletes the existing grid.Takes what the user has entered as a parameter and then divides the space by the number of squares




function boxMaker(){
    let boxNumber=prompt ("Please enter how many boxes you want per side (Max 100)")
    const currentb=document.querySelector(".boxes")
    const size=1600/boxNumber
    currentb.innerHTML=""
    for(let i=0;i<(boxNumber*boxNumber);i++){
    const div=document.createElement("div");
    div.classList.add("newboxes")
    boxes.appendChild(div)
    };
    const newboxes=document.querySelectorAll(".newboxes")
    newboxes.forEach(newboxes=>newboxes.style.height=size + "px") 
    newboxes.forEach(newboxes=>newboxes.style.width=size + "px") 
    newboxes.forEach(newboxes=>newboxes.addEventListener("mouseover", (e) => changecolor(e.target)))
 };

const btn=document.querySelector("button");
btn.addEventListener("click", ()=> boxMaker() )

const boxes=document.querySelector(".boxes");

for(let i=0;i<256;i++){
const div=document.createElement("div");
div.classList.add("play")
boxes.appendChild(div)
}

const play=document.querySelectorAll(".play")

play.forEach(play=>play.addEventListener("mouseover", (e) => changecolor(e.target)))

function changecolor(target){
r= getRandomInt(256)
g= getRandomInt(256)
b= getRandomInt(256)
let rgb=`rgb(${r},${g},${b})`
target.style.backgroundColor=rgb
};

function getRandomInt(max){
    return Math.floor(Math.random()*max)
}

