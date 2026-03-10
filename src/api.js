const flood_warning_api_url = "https://environment.data.gov.uk/flood-monitoring/id/floods/?min-severity=3";
const flood_area_api_url = "https://environment.data.gov.uk/flood-monitoring/id/floodAreas/?_limit=1000000";
const flood_stations_url = "https://environment.data.gov.uk/flood-monitoring/id/stations/";
// This uses Environment Agency flood and river level data from the real-time data API (Beta)

export async function floodWarningData(){
    return await fetch(flood_warning_api_url)
    .then(response => {return response.json()})
}

export async function floodAreaData(){
    return await fetch(flood_area_api_url)
    .then(response => {return response.json()})
}

export async function stationData() {
    return await fetch(flood_stations_url)
    .then(response => {return response.json()})
};