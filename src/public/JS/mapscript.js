let markers = [];

let map = new maplibregl.Map({
      style: `https://tiles.openfreemap.org/styles/bright`, //bright, positron
      center: [-2.54204416515, 54.0021959912], 
      zoom: 5.5,
      pitch: 45,
      bearing: -17.6,
      container: 'map',
      canvasContextAttributes: {antialias: true}
  });

// create the popup
const popup = new maplibregl.Popup({offset: 40}).setText(
    'Example for site information. Could possibly add hyperlinks here for other pages.'
);

// Only one marker truly displayed on map, not all of them
function markerCreation(markerData){
    markers = [];
    let markerIcon;

    for (let i = 0; i < markerData.length; i++){
        console.log(i);
        console.log(markerData[i].severity);
        switch(markerData[i].severity){
            case 1: 
                // Creates the severe marker image element
                const imgSev = document.createElement("Img");
                imgSev.alt = "Low Severity Flood Warning";
                imgSev.src = "Images/Icon severe.png";
                imgSev.width = "50";
                imgSev.height = "75";
                markerIcon = imgSev;
                break;
                
            case 2: 
                // Creates the medium marker image element
                const imgMed = document.createElement("Img");
                imgMed.alt = "Low Severity Flood Warning";
                imgMed.src = "Images/Icon medium.png";
                imgMed.width = "50";
                imgMed.height = "75";
                markerIcon = imgMed;
                break;

            case 3: 
                // Creates the low marker image element
                const imgLow = document.createElement("Img");
                imgLow.alt = "Low Severity Flood Warning";
                imgLow.src = "Images/Icon low.png";
                imgLow.width = "50";
                imgLow.height = "75";
                markerIcon = imgLow;
                break;
        }
        const newMarker = new maplibregl.Marker({
            element: markerIcon,
            offset: [0, -4]
        })
        .setLngLat([markerData[i].longitude, markerData[i].latitude])
        .setPopup(popup)
        .addTo(map);

        markers.push(newMarker);
    }
}

// const marker = new maplibregl.Marker({
//     element: imgLow
//     })
//     .setLngLat([-2.82761929994521, 54.057922455571074])
// 	.setPopup(popup) // sets a popup on this marker
//     .addTo(map);

// Look into this as not working...
// function flyhere() {
//     let lngLat = marker.getLngLat();
//     map.flyTo({
//         center: [lngLat.lng, lngLat.lat],
//         essential: true
//     });
// }

// marker.on('click', flyhere);

// The 'building' layer in the streets vector source contains building-height
// data from OpenStreetMap.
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

function openOp(){
    document.getElementById("mapoptions").style.width = "250px";
}
function closeOp(){
    document.getElementById("mapoptions").style.width = "0px";
}
function backToMain(){
    location.href = "main.html"
}

function changePositron(){
    document.getElementById("positron").style.backgroundColor = "blue";
    document.getElementById("positron").style.color = "white";
    document.getElementById("bright").style.backgroundColor = "white";
    document.getElementById("bright").style.color = "black";
    map.setStyle(`https://tiles.openfreemap.org/styles/positron`)
}
function changeBright(){
    document.getElementById("positron").style.backgroundColor = "white";
    document.getElementById("positron").style.color = "black";
    document.getElementById("bright").style.backgroundColor = "blue";
    document.getElementById("bright").style.color = "white";
    map.setStyle(`https://tiles.openfreemap.org/styles/bright`)
}