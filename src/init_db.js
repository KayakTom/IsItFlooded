'use strict';

// RUNDOWN OF HOW THE DATABASE WORKS:
// -    schema initilisation (if not already existing.)
// -    load in raw json data from the APIs
// -    process & sanitise the raw data so it is ready to be inserted into the database
// -    then insert into database using respective database table repositiories
// -    then can read, do whatever you want with the database as it is saved
//          along the line I'll add SQL-safe convenience functions for getting latest reading by station, getting stations by river etc.

const { createSchema } = require("./database/schema");
const { createStationRepository } = require("./database/station_repository");
const { cleanString } = require("./database/services/string_cleaner");

async function main(db, api) {
    console.log(`Initialising schema...`);
    createSchema(db);
    console.log(`DONE`);

    console.log(`Loading station data from API...`);
    const data = await api.stationData();
    console.log(`DONE`);

    const stations = data.items.map(item => ({
        reference: cleanString(item.stationReference),
        label: cleanString(item.label),
        river_name: cleanString(item.river_name),
        latitude: parseFloat(item.lat),
        longitude: parseFloat(item.long)
    }));

    const stationRepo = createStationRepository(db);
    
    console.log(`Loading processed station data to database...`);
    stationRepo.insertMany(stations);
    console.log(`DONE`);

    console.log(stationRepo.getByReference("1491TH"));
}

module.exports = { main };