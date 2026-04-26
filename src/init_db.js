'use strict';

const { createSchema } = require('./database/schema');
const { loadStations } = require('./database/load_stations');
const { loadMeasures } = require('./database/load_measures');

async function main(db, api) {
    console.log("~~ Initialising database... ~~");
    createSchema(db);

    console.log("~~ Loading station and measure data... ~~");
    const stationData = await api.stationData();
    const validStations = loadStations(db, stationData);
    const measureData = await api.measureData();
    loadMeasures(db, measureData, validStations);

}

module.exports = { main };