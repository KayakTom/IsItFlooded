const england_flood_warning_api_url = "https://environment.data.gov.uk/flood-monitoring/id/floods/?min-severity=3";
const england_flood_area_api_url = "https://environment.data.gov.uk/flood-monitoring/id/floodAreas/?_limit=1000000";
const england_flood_stations_url = "https://environment.data.gov.uk/flood-monitoring/id/stations/";
// This uses Environment Agency flood and river level data from the real-time data API (Beta)

const wales_flood_warning_api_url = "https://api.naturalresources.wales/floodwarnings/v3/all?key=4396b19c38b647fda3a55626ccc8658e"

// Accesses the england flood warning data API endpoint
export async function englandFloodWarningData(){
    return await fetch(england_flood_warning_api_url)
    .then(response => {return response.json()})
}

// Accesses the england flood area data API endpoint 
export async function floodAreaData(){
    return await fetch(england_flood_area_api_url)
    .then(response => {return response.json()})
}

// Accesses the wales flood warning data API endpoint
export async function walesFloodWarningData(apiKey){
    return await fetch(wales_flood_warning_api_url,
        {
            method: "GET",
            headers:{
                // Uses an environment variable to protect the API key
                "Ocp-Apim-Subscription-Key": apiKey,
                "Accept": "wales_warning_data.json"
            }
        }
    )
    .then(response => {return response.json()})
}

// Access the england flood station data API endpoint
export async function stationData() {
    return await fetch(england_flood_stations_url)
    .then(response => {return response.json()})
};