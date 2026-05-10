function changeCol(){
    const el = document.getElementById("bod");
    if(el.classList.contains("bodColour1")){
        el.classList.replace("bodColour1", "bodColour2");
    } else {el.classList.replace("bodColour2", "bodColour1");}

    const el1 = document.getElementById("how");
    if(el1.classList.contains("headbg1")){
        el1.classList.replace("headbg1", "headbg2");
    } else {el1.classList.replace("headbg2", "headbg1");}

    const el2 = document.getElementById("click");
    if(el2.classList.contains("headbg1")){
        el2.classList.replace("headbg1", "headbg2");
    } else {el2.classList.replace("headbg2", "headbg1");}

    const els = document.getElementsByClassName("description");
    for(i = 0; i < els.length; i++){
        if(els[i].classList.contains("desCol1")){
            els[i].classList.replace("desCol1", "desCol2");
        } else {els[i].classList.replace("desCol2", "desCol1");}
    }

}