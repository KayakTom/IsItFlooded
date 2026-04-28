'use strict';

// RUNDOWN OF HOW THE DATABASE WORKS:
// -    schema initilisation (if not already existing.)
// -    load in raw json data from the APIs
// -    process & sanitise the raw data so it is ready to be inserted into the database
// -    then insert into database using respective database table repositiories
// -    then can read, do whatever you want with the database as it is saved
//          along the line I'll add SQL-safe convenience functions for the database for getting latest reading by station, getting stations by river etc.

const BASE_URL = 'https://environment.data.gov.uk/flood-monitoring'; // should move this to api.js 
const CONCURRENCY = 1; // number of concurrent fetches to api

const { createSchema } = require("./database/schema");
const { createStationRepository } = require("./database/repositories/station");
const { createReadingRepository } = require("./database/repositories/reading");
const { createSyncRepository } = require("./database/repositories/sync");
const { cleanString } = require("./database/services/string_cleaner");

async function main(db, api) {
    await createSchema(db);

    const stationRepo = createStationRepository(db);
    const readingRepo = createReadingRepository(db);
    const syncRepo = createSyncRepository(db);
    
    const stationData = await api.stationData();
    const stations = prepareStationData(stationData);
    stationRepo.insertMany(stations);

    const lastSync = await syncRepo.getLastSync();
    const testDate = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(); // set 24 hours before if lastSync is null (first time running the script)
    const since = lastSync ?? testDate;

    console.log(`Last sync time: ${since}. Fetching readings since this time...`);
    // concurrently fetch readings for stations in batches
    let total = 0;
    for (let i = 0; i < stations.length; i += CONCURRENCY) {
        const chunk = stations.slice(i, i + CONCURRENCY);
        await Promise.all(chunk.map(station => syncStation(station, since, readingRepo)));
        await new Promise(resolve => setTimeout(resolve, 120)); // delay between batches to avoid getting rate limited
    }

    const currentDate = new Date().toISOString();
    syncRepo.updateLastSync(currentDate);
    console.log(`Sync complete. Last sync time updated to ${currentDate}`);
}

function prepareStationData(stationData) {
    const stations = stationData.items.map(item => ({
        reference: cleanString(item.stationReference),
        label: cleanString(item.label),
        river_name: cleanString(item.riverName),
        latitude: parseFloat(item.lat),
        longitude: parseFloat(item.long)
    }));

    return stations;
}

function prepareReadingData(readingData, stationReference) {
    const readings = readingData.items.map(item => ({
        station_reference: cleanString(stationReference),
        timestamp: new Date(item.dateTime).toISOString(),
        value: item.value !== undefined ? parseFloat(item.value) : null
    }));

    return readings;
}

// Getting past data, rate limited to 500 fetches a minute, takes forever
async function syncStation(station, lastSync, readingRepo) {
    try {
        // create dedicated part in api for this bit
        const response = await fetch(`${BASE_URL}/id/stations/${station.reference}/readings?since=${lastSync}&parameter=level`);

        if (!response.ok) {
            console.error(`Failed to fetch readings for station ${station.reference}: ${response.statusText}`);
            return;
        }

        const readingData = await response.json();
        const readings = prepareReadingData(readingData, station.reference);
        readingRepo.insertMany(readings);

    } catch (error) {
        console.error(`Error syncing station ${station.reference}: ${error.message}`);
    }
}

module.exports = { main };