function go_redcross(){
    window.open("https://donate.redcross.org.uk/appeal/disaster-fund", '_blank');
}
function go_rescue(){
    window.open("https://help.rescue-uk.org/donate-pmx?ms=gs_pmax_fy25_gen_unres_ukmk_feb&initialms=gs_pmax_fy25_gen_unres_ukmk_feb&utm_campaign=fy25_gen_unres&utm_content=performancemax&gad_source=1&gad_campaignid=22150306691&gclid=EAIaIQobChMIz6KEneeDkwMVbZBQBh1jDSPcEAAYAiAAEgJInPD_BwE", '_blank');
}
function go_cafod(){
    window.open("https://cafod.org.uk/give/donate-to-emergencies?form=emergencyresponsefund", "_blank");
}

function open_modal(site){
    if(site == "cafod"){
        let modalC = document.getElementsByClassName("modalC");
        modalC[0].style.display = "block";
    }
    else if(site == "redcross"){
        let modalB = document.getElementsByClassName("modalB");
        modalB[0].style.display = "block";
    }
    else if(site == "rescue"){
        let modalA = document.getElementsByClassName("modalA");
        modalA[0].style.display = "block";
    }
}
function close_modal(){
    let modalC = document.getElementsByClassName("modalC");
    modalC[0].style.display = "none";

    let modalA = document.getElementsByClassName("modalA");
    modalA[0].style.display = "none";

    let modalB = document.getElementsByClassName("modalB");
    modalB[0].style.display = "none";
}
window.onclick = function(event) {
    let modalA = document.getElementsByClassName("modalA");
    let modalB = document.getElementsByClassName("modalB");
    let modalC = document.getElementsByClassName("modalC");
    if (event.target == modalA[0] || event.target == modalB[0] || event.target == modalC[0]){
        modalA[0].style.display = "none";
        modalB[0].style.display = "none";
        modalC[0].style.display = "none";
    }
}

function changeCol(){
    const el = document.getElementById("bod");
    if(el.classList.contains("bodColour1")){
        el.classList.replace("bodColour1", "bodColour2");
    } else {el.classList.replace("bodColour2", "bodColour1");}

    const el1 = document.getElementById("res");
    if(el1.classList.contains("Res1")){
        el1.classList.replace("Res1", "Res2");
    } else {el1.classList.replace("Res2", "Res1");}

    const el2 = document.getElementById("cross");
    if(el2.classList.contains("Cross1")){
        el2.classList.replace("Cross1", "Cross2");
    } else {el2.classList.replace("Cross2", "Cross1");}

    const el3 = document.getElementById("caf");
    if(el3.classList.contains("Caf1")){
        el3.classList.replace("Caf1", "Caf2");
    } else {el3.classList.replace("Caf2", "Caf1");}
}