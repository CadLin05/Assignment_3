window.onload = () => {
    Math_Prob();
    
};

//declaring global var
let result;

//Random Math Problems
const randomNumber = (min,max) => {
    const minCeil = Math.ceil(min);
    const maxCeil = Math.ceil(max);
    return Math.floor(Math.random() * (maxCeil-minCeil)) + minCeil;
}

const operators = ["x","+","-","/"]
function Problem_Inputs(){
   const x = randomNumber(0,100);
   const y = randomNumber(0,100);
   let z = randomNumber(0,4);
   const b = operators[z];

    return {x,y,b};
    
}

function Math_Logic({x,y,b}){
    if (b == "x"){
       
        return x*y;

    }else if (b == "+"){
        
        return x+y;

    }else if (b == "-"){
        
        return x-y;

    }else if(b == "/"){

        if(x < y){
            return y / x;
        }else{
            return x / y;
        }
    }
}





//generating math problem
function Math_Prob(){
    const problem = Problem_Inputs();
    const problem_view = `${problem.x} ${problem.b} ${problem.y}`
    result = Math_Logic(problem);

    console.log(problem);
    console.log(problem_view);
    console.log(result);

    //Problem appearing in div
    const mth_prob_box = document.getElementById("mth_prob_box");
    mth_prob_box.textContent = problem_view;
};



//test validity
user_input = document.getElementById("user_input");


function validity(){

    const user_input = document.getElementById("user_input");
    const mth_prob_box = document.getElementById("mth_prob_box");

    let answer = parseInt(user_input.value);
    let count = parseInt(document.getElementById("ammo_count").textContent);
    
    if (answer === result){
        count +=1;
        document.getElementById("ammo_count").textContent = count;
        
        Math_Prob();
    }else{
        mth_prob_box.textContent = "wrong"
        setTimeout(()=>{
            Math_Prob();
        }, 1000);
        //problem_view = mth_prob_box.textContent;
    }
    user_input.value = "";
};


// new problem generation and validity test 
const submit = document.getElementById("submit_btn")

submit.addEventListener("click", validity);


//Dragging and Dropping| CPU Spawning/RNG

//Drag and Drop + Clone

const ammo = document.getElementById("og_ammo");
const top_plyr = document.getElementById("game_rect_top");
const bottom_plyr = document.getElementById("game_rect_bottom");

let dragItem = null;

const onDragStart = (ev) =>{
    dragItem = ev.target;
}

const doNotDrop = (ev) =>{
    ev.preventDefault();
}

const drop_clone = (ev) =>{
    ev.preventDefault();

    const count = parseInt(document.getElementById("ammo_count").textContent);
    
    const dropTarget = ev.target.closest(".ammo_path");



    //heavy internet usage from here on out
    

    //ammo check + target check
    if (dropTarget && count > 0 && dragItem){
        const newAmmo = dragItem.cloneNode(true);
        newAmmo.classList.add("ammo");
        newAmmo.draggable = false;

        newAmmo.style.position = "absolute";
        newAmmo.style.top = "50%";
        newAmmo.style.transform = "translateY(-50%)";
        newAmmo.style.left = "0px";

        dropTarget.appendChild(newAmmo);
        ammo_os_p.push(newAmmo);
        document.getElementById("ammo_count").textContent = count - 1;

        //appending the clone
        /*if(ev.target == top_plyr || ev.target == bottom_plyr){
            ev.target.appendChild(newAmmo);
            document.getElementById("ammo_count").textContent = count - 1;
        };*/
    };

};

ammo.addEventListener("dragstart", (ev) => onDragStart(ev));
top_plyr.addEventListener("drop", (ev) => drop_clone(ev));
top_plyr.addEventListener("dragover",(ev) => doNotDrop(ev));
bottom_plyr.addEventListener("drop", (ev) => drop_clone(ev));
bottom_plyr.addEventListener("dragover",(ev) => doNotDrop(ev));


//on screen ammo 
const ammo_os_p = []; //player
const ammo_os_c = []; //cpu

//CPU Ammo Generation

setInterval(() =>{
    const cpuAmmo = document.createElement("div");
    cpuAmmo.classList.add("ammo");
    cpuAmmo.style.position = "absolute";
    cpuAmmo.style.top = "50%";
    cpuAmmo.style.transform = "translateY(-50%)";

    //rng ratio
    const rand_choice = Math.random();
    let path;
    if (rand_choice >= 0.6 ){
        path = document.querySelector("#game_rect_bottom .ammo_container")
    
    }else{
        path = document.querySelector("#game_rect_top .ammo_container");
    };
    //appending
    path.appendChild(cpuAmmo);
    //cpu ammo aligning
    cpuAmmo.style.left = path.offsetWidth - cpuAmmo.offsetWidth + "px"; //gives me width and adds px after
    
   
    ammo_os_c.push(cpuAmmo);
}, 3000);


//movement

const speed = 1;

function movement(){
    ammo_os_p.forEach((ammo,i) => {
        ammo.style.left = (parseFloat(ammo.style.left)+ speed)+"px"; //returns the transformation to the right 
    });
    ammo_os_c.forEach((ammo,i)=>{
        ammo.style.left = (parseFloat(ammo.style.left) - speed) + "px";
    });

    removalCheck();
    wall_check();
}

//calls movement function every 20 ms
setInterval(movement, 50);

//collision dection 



    //removal
/*function removalCheck(ammo_os_p,ammo_os_c){
    ammo_os_p.forEach((p, pi)=>{
        ammo_os_c.forEach((c,ci)=>{
           const pLeft = parseFloat(p.style.left);
           const cLeft = parseFloat(c.style.left);
           const pWidth = p.offsetWidth;
           const cWidth = c.offsetWidth;

           if (pLeft + pWidth >= cLeft && cLeft + cWidth >= pLeft){
                p.remove();
                c.remove();
                ammo_os_p.splice(pi,1);
                ammo_os_c.splice(pi,1);
           };
        });
    });


};*/

//definitely had to search up this 
function removalCheck() {
    for (let i = ammo_os_p.length - 1; i >= 0; i--) {
        const p = ammo_os_p[i];
        const pLeft = parseFloat(p.style.left) || 0;
        const pRight = pLeft + p.offsetWidth;

        for (let j = ammo_os_c.length - 1; j >= 0; j--) {
            const c = ammo_os_c[j];
            const cLeft = parseFloat(c.style.left) || 0;
            const cRight = cLeft + c.offsetWidth;

            
            if (pRight >= cLeft && cRight >= pLeft) {
                p.remove();
                c.remove();
                ammo_os_p.splice(i, 1);
                ammo_os_c.splice(j, 1);
                break; 
            }
        }
    }
}



//win/lose

function wall_check(){
    const leftEnd = document.querySelector(".left-end").offsetLeft;
    const rightEnd = document.querySelector(".right-end").offsetLeft;

    //player ammo array
    for (let i = 0; i < ammo_os_p.length; i++){
        const p = ammo_os_p[i];
        const pLeft = parseFloat(p.style.left);
        const pRight = pLeft + p.offsetWidth;
        if(pRight >= rightEnd){
            alert("You Win");
            location.reload();
        }
    }
    //Cpu ammo array
    for (let i = 0; i < ammo_os_c.length; i++) {
        const c = ammo_os_c[i];
        const cLeft = parseFloat(c.style.left);

        if (cLeft <= leftEnd) {
            alert("You Lose!");
            location.reload();
        }
    }

}







