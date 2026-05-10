let satelliteStyle = {
            "version": 8,
            "sources": {
                "satellite": {
                    "type": "raster",
                    "tiles": [
                        "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2020_3857/default/g/{z}/{y}/{x}.jpg"
                    ],
                    "tileSize": 256
                }
            },
            "layers": [{
                "id": "satellite",
                "type": "raster",
                "source": "satellite"
            }]
        }

let markers = [];

let map = new maplibregl.Map({
      style: `https://tiles.openfreemap.org/styles/bright`, //bright, positron
      center: [-2.5414, 54.0036], 
      zoom: 5,
      pitch: 45,
      bearing: -17.6,
      container: 'map',
      canvasContextAttributes: {antialias: true}
  });

let mapControl = new maplibregl.NavigationControl({
        visualizePitch: true,
        visualizeRoll: true,
        showZoom: true,
        showCompass: true
    });

map.addControl(mapControl);

let lowMarkers = [];
let lowMark = true;
let medMarkers = [];
let medMark = true;
let sevMarkers = [];
let sevMark = true;

// Only one marker truly displayed on map, not all of them
function markerCreation(markerData){
    let markerIcon, popup;
    let severe = 0;

    // Extracts the flood warning data from the dictionary sent from the server for the relevant severity of flood
    for (let i = 0; i < markerData.length; i++){
        switch(markerData[i].severity){
            case 1: 
                severe = 1;
                // Creates the severe marker image element
                const imgSev = document.createElement("Img");
                imgSev.alt = "Low Severity Flood Warning";
                imgSev.src = "Images/Icon severe.png";
                imgSev.width = "50";
                imgSev.height = "75";
                markerIcon = imgSev;

                const popupSev = new maplibregl.Popup({
                    offset: [0, -10]
                })
                .setHTML(`
                    <h5>Flood Warning Information</h5>
                    <p>Warning Severity: Severe</p>
                    <p>Area: ${markerData[i].area}</p>
                    <a href="risk.html">Flood Risk Management Information</a>
                    <p>Last Updated: ${markerData[i].time}</p>
                    `)
                popup = popupSev

                break;
                
            case 2:
                severe = 2;
                // Creates the medium marker image element
                const imgMed = document.createElement("Img");
                imgMed.alt = "Low Severity Flood Warning";
                imgMed.src = "Images/Icon medium.png";
                imgMed.width = "50";
                imgMed.height = "75";
                markerIcon = imgMed;

                const popupMed = new maplibregl.Popup({
                    offset: [0, -10]
                })
                .setHTML(`
                    <h5>Flood Warning Information</h5>
                    <p>Warning Severity: Medium</p>
                    <p>Area: ${markerData[i].area}</p>
                    <a href="risk.html">Flood Risk Management Information</a>
                    <p>Last Updated: ${markerData[i].time}</p>
                    `)
                popup = popupMed

                break;
                
            case 3: 
                severe = 3;
                // Creates the low marker image element
                const imgLow = document.createElement("Img");
                imgLow.alt = "Low Severity Flood Warning";
                imgLow.src = "Images/Icon low.png";
                imgLow.width = "50";
                imgLow.height = "75";
                markerIcon = imgLow;

                const popupLow = new maplibregl.Popup({
                    offset: [0, -10],
                    maxWidth: 500
                })
                .setHTML(`
                    <h3>Flood Warning Information</h3>
                    <p>Warning Severity: Low</p>
                    <p>Area: ${markerData[i].area}</p>
                    <a href="risk.html">Flood Risk Management Information</a>
                    <p>Last Updated: ${markerData[i].time}</p>
                    `)
                popup = popupLow

                break;
        }

        // Sets up the new marker with the required data
        const newMarker = new maplibregl.Marker({
            element: markerIcon,
            offset: [0, -4]
        })
        .setLngLat([markerData[i].longitude, markerData[i].latitude])
        .setPopup(popup)
        .addTo(map);

        if(severe == 1){sevMarkers.push(newMarker)} //high
        else if(severe == 2) {medMarkers.push(newMarker)} //medium
        else if(severe == 3) {lowMarkers.push(newMarker)} //low
    }
}
/* Creates the severe marker image element
const imgSev = document.createElement("Img");
imgSev.alt = "Low Severity Flood Warning";
imgSev.src = "Images/Icon severe.png";
imgSev.width = "50";
imgSev.height = "75";

/*const marker = new maplibregl.Marker({
    element: imgLow,
    offset: [0, -4]*/

/*const el = document.createElement('div');
el.className = 'marker';
el.style.backgroundImage = "url('Images/Icon severe.png')";
el.style.backgroundSize = "cover";
el.style.width = '50px';
el.style.height = '50px';
const marker = new maplibregl.Marker({
    //color: "#FF0000"
    element : el
    })
    .setLngLat([-2.82761929994521, 54.057922455571074])
	.setPopup(popup) // sets a popup on this marker
    .addTo(map);
function flyhere() {
    let lngLat = marker.getLngLat();
    map.flyTo({
        center: [lngLat.lng, lngLat.lat],
        essential: true
    });
}*/

map.on("click", (event) => {
    // Ignore the clicks on existing markers
    if(event.originalEvent.target.closest(".map-marker")){
        return;
    }
});
/*const marker = new maplibregl.Marker({
    element: imgLow,
    offset: [0, -4]*/

/*const el = document.createElement('div');
el.className = 'marker';
el.style.backgroundImage = "url('Images/Icon severe.png')";
el.style.backgroundSize = "cover";
el.style.width = '50px';
el.style.height = '50px';
const marker = new maplibregl.Marker({
    //color: "#FF0000"
    element : el
    })
    .setLngLat([-2.82761929994521, 54.057922455571074])
	.setPopup(popup) // sets a popup on this marker
    .addTo(map);
function flyhere() {
    let lngLat = marker.getLngLat();
    map.flyTo({
        center: [lngLat.lng, lngLat.lat],
        essential: true
    });
}*/

// const marker = new maplibregl.Marker({
//     element: imgLow
//     })
//     .setLngLat([-2.82761929994521, 54.057922455571074])
// 	.setPopup(popup) // sets a popup on this marker
//     .addTo(map);

map.on('load', () => {
    // Insert the layer beneauth any symbol layer.
    const layers = map.getStyle().layers;

    let labelLayerId;
    for (let i = 0; i < layers.length; i++) {
        if (layers[i].type === 'symbol' && layers[i].layout['text-field']) {
            labelLayerId = layers[i].id;
            break;
        }
    }

    map.addSource('openfreemap', {
        url: `https://tiles.openfreemap.org/planet`,
        type: 'vector',
    });

    map.addLayer(
        {
            'id': '3d-buildings',
            'source': 'openfreemap',
            'source-layer': 'building',
            'type': 'fill-extrusion',
            'minzoom': 15,
            'filter': ['!=', ['get', 'hide_3d'], true],
            'paint': {
                'fill-extrusion-color': [
                    'interpolate',
                    ['linear'],
                    ['get', 'render_height'], 0, 'lightgray', 200, 'royalblue', 400, 'lightblue'
                ],
                'fill-extrusion-height': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    15,
                    0,
                    16,
                    ['get', 'render_height']
                ],
                'fill-extrusion-base': ['case',
                ['>=', ['get', 'zoom'], 16],
                ['get', 'render_min_height'], 0
                ]
            }
        },
        labelLayerId
    );
});

function addstufftoMap(){
    // add a clustered GeoJSON source for a sample set of earthquakes
    map.addSource('earthquakes', {
        'type': 'geojson',
        'data':
            'https://maplibre.org/maplibre-gl-js/docs/assets/earthquakes.geojson'
    });
    // Basic circle and symbol layers earthquakes
    map.addLayer({
        'id': 'earthquakes',
        'type': 'circle',
        'source': 'earthquakes',
        'paint': {
            'circle-color': '#ff0000'
        }
    });
}

function openOp(){
    document.getElementById("mapoptions").style.width = "250px";
    document.getElementById("openoptions").style.display = "none"
}
function closeOp(){
    document.getElementById("mapoptions").style.width = "0px";
    document.getElementById("openoptions").style.display = "block"
}
function backToMain(){
    location.href = "main.html"
}

function changePositron(){
    document.getElementById("positron").style.backgroundColor = "blue";
    document.getElementById("positron").style.color = "white";

    document.getElementById("bright").style.backgroundColor = "white";
    document.getElementById("bright").style.color = "black";

    document.getElementById("satellite").style.backgroundColor = "white";
    document.getElementById("satellite").style.color = "black";
    map.setStyle(`https://tiles.openfreemap.org/styles/positron`);

    document.getElementById("openoptions").style.color = "black";
}
function changeBright(){
    document.getElementById("positron").style.backgroundColor = "white";
    document.getElementById("positron").style.color = "black";

    document.getElementById("bright").style.backgroundColor = "blue";
    document.getElementById("bright").style.color = "white";

    document.getElementById("satellite").style.backgroundColor = "white";
    document.getElementById("satellite").style.color = "black";
    map.setStyle(`https://tiles.openfreemap.org/styles/bright`);

    document.getElementById("openoptions").style.color = "black";
}
function changeSat(){
    document.getElementById("positron").style.backgroundColor = "white";
    document.getElementById("positron").style.color = "black";

    document.getElementById("bright").style.backgroundColor = "white";
    document.getElementById("bright").style.color = "black";

    document.getElementById("satellite").style.backgroundColor = "blue";
    document.getElementById("satellite").style.color = "white";
    map.setStyle(satelliteStyle);

    document.getElementById("openoptions").style.color = "white";
}

function toggleMarkers(sev){
    if(sev == 1){ //high
        for(let i = 0; i < sevMarkers.length; i++){
            if(sevMark){ //if the markers are visible
                sevMarkers[i].remove();
            }
            else{
                sevMarkers[i].addTo(map);
            }
        }
        sevMark = !(sevMark);
    } else if(sev == 2){ //medium
        for(let i = 0; i < medMarkers.length; i++){
            if(medMark){ //if the markers are visible
                medMarkers[i].remove();
            }
            else{
                medMarkers[i].addTo(map);
            }
        }
        medMark = !(medMark);
    } else if(sev == 3){ //low
        for(let i = 0; i < lowMarkers.length; i++){
            if(lowMark){ //if the markers are visible
                lowMarkers[i].remove();
            }
            else{
                lowMarkers[i].addTo(map);
            }
        }
        lowMark = !(lowMark);
    }
}

function travelto(){
    document.getElementById("locdropdown").style.display = "none";
    var user_search = document.getElementById("searchdata").value.toUpperCase();
    //needs to check for cities/towns and travel to its coords if valid
    let valid = false;

    for (let i = 0; i < locations.length; i++){
        if(user_search == locations[i][0].toUpperCase()){
            map.flyTo({
                center: [locations[i][1], locations[i][2]],
                zoom: 10,
                essential: true // this animation is considered essential with respect to prefers-reduced-motion
            });
            valid = true;
        }
    }

    if(valid == false){
        alert("Invalid location.");
    }
}

function addDropdowns(){
    var drop = document.getElementById("locdropdown");

    for(let i = 0; i < locations.length; i++){
        var link = document.createElement("a");
        var txt = document.createTextNode(locations[i][0]);
        link.appendChild(txt);

        link.setAttribute("id", i.toString());
        link.addEventListener("click", function(){
            document.getElementById("searchdata").value = this.innerText;
            travelto();
        });

        drop.appendChild(link);
    }
}

function setdropdown(value){
    document.getElementById("locdropdown").style.display = value;
}

function filterDrops(){
    const input = document.getElementById("searchdata");
    const filter = input.value.toUpperCase();

    const div = document.getElementById("locdropdown");
    const a = div.getElementsByTagName("a");

    for(let i = 0; i < a.length; i++){
        txtValue = a[i].textContent || a[i].innerText;
        if (txtValue.toUpperCase().indexOf(filter) > -1){
            a[i].style.display = "";
        } else {
            a[i].style.display = "none";
        }
    }
}

function tutopage(){
    location.href = "tuto.html"
}

function changeCol(){
    const el = document.getElementById("bod");
    if(el.classList.contains("bodColour1")){
        el.classList.replace("bodColour1", "bodColour2");
    } else {el.classList.replace("bodColour2", "bodColour1");}

    const el1 = document.getElementById("how");
    if(el1.classList.contains("headbg1")){
        el1.classList.replace("headbg1", "headbg2");
    } else {el1.classList.replace("headbg2", "headbg1");}

}