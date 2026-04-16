'use strict';

// RUNDOWN OF HOW THE DATABASE WORKS:
// -    schema initilisation (if not already existing.)
// -    load in raw json data from the APIs
// -    process & sanitise the raw data so it is ready to be inserted into the database
// -    then insert into database using respective database table repositiories
// -    then can read, do whatever you want with the database as it is saved
//          along the line I'll add SQL-safe convenience functions for the database for getting latest reading by station, getting stations by river etc.

const BASE_URL = 'https://environment.data.gov.uk/flood-monitoring';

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
    const currentDate = new Date().toISOString();
    const since = lastSync ?? currentDate;

    const response = await fetch (`${BASE_URL}/data/readings?latest&parameter=level&_limit=1000000`);
    if (!response.ok) {
        console.error(`Failed to fetch reading data: ${response.statusText}`);
        return;
    }
    const readingData = await response.json();

    const readings = prepareReadingData(readingData);
    readingRepo.insertMany(readings);

    syncRepo.updateLastSync(currentDate);
    console.log(`Sync complete. Last sync time updated to ${currentDate}.`);
}

function prepareReadingData(readingData) {
    const readings = readingData.items.map(item => ({
        station_reference: cleanString(item.stationReference),
        date_time: new Date(item.dateTime).toISOString(),
        value: parseFloat(item.value)
    }));

    return readings;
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

module.exports = { main };