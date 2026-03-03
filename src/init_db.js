'use strict';

const { createSchema } = require("./database/schema");
const { createStationRepository } = require("./database/station_repository");
const { cleanString } = require("./database/services/string_cleaner");

async function main(db, api) {
    console.log(`Initialising schema...`);
    createSchema(db);
    console.log(`DONE`);

    const stationRepo = createStationRepository(db);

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
    
    console.log(`Loading processed station data to database...`);
    stationRepo.insertMany(stations);
    console.log(`DONE`);

    console.log(stationRepo.getByReference("1491TH"));
}

module.exports = { main };