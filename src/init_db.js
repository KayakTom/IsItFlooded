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
    createSchema(db);

    const stationRepo = createStationRepository(db);
    const readingRepo = createReadingRepository(db);
    const syncRepo = createSyncRepository(db);

    const stationData = await api.stationData();

    // get all the stations and add them to the database if they don't already exist.
    const stations = stationData.items.map(item => ({
        reference: cleanString(item.stationReference),
        label: cleanString(item.label),
        river_name: cleanString(item.riverName),
        latitude: parseFloat(item.lat),
        longitude: parseFloat(item.long)
    }));

    stationRepo.insertMany(stations);

    // get the last sync time and then get all the readings since that time for each station and add them to the database.
    const lastSync = await syncRepo.getLastSync();

    if (lastSync) {
        for (const station of stations) {

            const response = await fetch(`${BASE_URL}/id/stations/${station.reference}/readings?since=${lastSync}&parameter=level`);

            if (!response.ok) {
                console.error(`Failed to fetch readings for station ${station.reference}: ${response.statusText}`);
                continue;
            }

            const data = await response.json();

            const readings = data.items.map(item => ({
                station_reference: cleanString(station.reference),
                timestamp: new Date(item.dateTime),
                value: parseFloat(item.value)
            }));

            readingRepo.insertMany(readings);
        }
    }
    
    const date = new Date();
    syncRepo.updateLastSync(date.toISOString());
    
    console.log(`Sync complete. Last sync time updated to ${date.toISOString()}.`);
}

module.exports = { main };