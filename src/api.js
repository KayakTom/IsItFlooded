const flood_warning_api_url = "https://environment.data.gov.uk/flood-monitoring/id/floodAreas/";
// This uses Environment Agency flood and river level data from the real-time data API (Beta)

export async function floodWarningData(){
    return await fetch(flood_warning_api_url)
    .then(response => {return response.json()})
    
}

// HOW TO RUN A NODE SERVER WITH MUTLIPLE FILES
// INCLUDE API AND DATABASE FILES
// DO THROUGH SIMILAR WAY TO USING PACKAGES