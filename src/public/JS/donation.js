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