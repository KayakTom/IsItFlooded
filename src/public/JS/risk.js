function beforeFlood(){
    window.open("https://nationalfloodforum.org.uk/?page_id=3349", "_blank")
}
function duringFlood(){
    window.open("https://nationalfloodforum.org.uk/?page_id=3353", "_blank")
    
}
function afterFlood(){
    window.open("https://naturalresources.wales/flooding/what-to-do-after-a-flood?lang=en", "_blank")
}

window.addEventListener('load', function() { 
    let auth = document.getElementById("authority");
    let adv = document.getElementById("advisor");
    auth.style.display = "none";
    adv.style.display = "none";
  }, false);

function popup(event, choice){
    let el = document.getElementById(choice);
    el.style.display = "block";
    el.style.left = event.clientX;
    el.style.top = event.clientY;
}
function popout(choice){
    let el = document.getElementById(choice);
    el.style.display = "none";
}

function changeCol(){
    const els = document.getElementsByClassName("bg");
    for(i = 0; i < els.length; i++){
        if(els[i].classList.contains("box1")){
            els[i].classList.replace("box1", "box2");
        } else {els[i].classList.replace("box2", "box1");}
    }

}