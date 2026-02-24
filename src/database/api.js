'use strict';

const stationsURL = "https://environment.data.gov.uk/flood-monitoring/id/stations/";

export async function stationData() {
    return await fetch(stationsURL)
    .then(response => {return response.json()})
};