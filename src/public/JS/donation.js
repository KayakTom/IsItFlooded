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
    let modal = document.getElementsByClassName("modal");
    if(site == "cafod"){
        modal[0].style.display = "block";
        let frame = document.getElementById("changeable");
        frame.src = "https://cafod.org.uk/give/donate-to-emergencies?form=emergencyresponsefund";
    }
    else if(site == "redcross"){
        modal[0].style.display = "block";
        let frame = document.getElementById("changeable");
        frame.src = "https://donate.redcross.org.uk/appeal/disaster-fund";
    }
    else if(site == "rescue"){
        modal[0].style.display = "block";
        let frame = document.getElementById("changeable");
        frame.src = "https://help.rescue-uk.org/donate-pmx?ms=gs_pmax_fy25_gen_unres_ukmk_feb&initialms=gs_pmax_fy25_gen_unres_ukmk_feb&utm_campaign=fy25_gen_unres&utm_content=performancemax&gad_source=1&gad_campaignid=22150306691&gclid=EAIaIQobChMIz6KEneeDkwMVbZBQBh1jDSPcEAAYAiAAEgJInPD_BwE";
    }
}
function close_modal(){
    let modal = document.getElementsByClassName("modal");
    modal[0].style.display = "none";
}
window.onclick = function(event) {
    let modal = document.getElementsByClassName("modal");
    if (event.target == modal[0]){
        modal[0].style.display = "none";
    }
}