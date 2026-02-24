const flood_warning_api_url = "https://environment.data.gov.uk/flood-monitoring/id/floodAreas/";
const stationsURL = "https://environment.data.gov.uk/flood-monitoring/id/stations/";
// This uses Environment Agency flood and river level data from the real-time data API (Beta)

export async function floodWarningData(){
    return await fetch(flood_warning_api_url)
    .then(response => {return response.json()})
}

export async function stationData() {
    return await fetch(stationsURL)
    .then(response => {return response.json()})
};