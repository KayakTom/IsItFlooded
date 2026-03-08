'use strict';

// RUNDOWN OF HOW THE DATABASE WORKS:
// -    schema initilisation (if not already existing.)
// -    load in raw json data from the APIs
// -    process & sanitise the raw data so it is ready to be inserted into the database
// -    then insert into database using respective database table repositiories
// -    then can read, do whatever you want with the database as it is saved
//          along the line I'll add SQL-safe convenience functions for the database for getting latest reading by station, getting stations by river etc.

const { createSchema } = require("./database/schema");
const { createStationRepository } = require("./database/repositories/station");
const { createReadingRepository } = require("./database/repositories/reading");
const { cleanString } = require("./database/services/string_cleaner");

async function main(db, api) {
    createSchema(db);

    const stationData = await api.stationData();

    const stations = stationData.items.map(item => ({
        reference: cleanString(item.stationReference),
        label: cleanString(item.label),
        river_name: cleanString(item.riverName),
        latitude: parseFloat(item.lat),
        longitude: parseFloat(item.long)
    }));

    const stationRepo = createStationRepository(db);
    
    stationRepo.insertMany(stations);

    console.log(stationRepo.getAll())
}

module.exports = { main };