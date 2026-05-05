'use strict';

const { createSchema }  = require('./database/schema');
const { loadStations }  = require('./database/load_stations');
const { loadMeasures }  = require('./database/load_measures');
const { loadAreas }     = require('./database/load_areas');
const { loadWarnings }  = require('./database/load_warnings');

const { createWarningRepository } = require('./database/repositories/warning');
const { createAreaRepository } = require('./database/repositories/area');

async function main(db, api) {
    console.log("Initialising database...");
    createSchema(db);

    console.log("Loading station and measure data...");
    const stationData = await api.stationData();
    const validStations = loadStations(db, stationData);
    const measureData = await api.measureData();
    await loadMeasures(db, measureData, validStations);

    console.log("Loading UK Area and Warning data...");
    const areaData = await api.floodAreaData();
    const validAreas = loadAreas(db, areaData);
    const warningData = await api.englandFloodWarningData();
    await loadWarnings(db, warningData, validAreas);

    console.log("Retrieving all warnings from the database...");
    const warnings = await createWarningRepository(db).getAll();
    console.log(warnings[0]);

}

module.exports = { main };