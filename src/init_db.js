'use strict';

const { createSchema, dropDatabases }  = require('./database/schema');
const { loadStations }  = require('./database/load_stations');
const { loadMeasures }  = require('./database/load_measures');
const { loadAreas }     = require('./database/load_areas');
const { loadWarnings }  = require('./database/load_warnings');
const { loadWalesFloodWarnings }  = require('./database/load_wales_warnings');

const { createWarningRepository } = require('./database/repositories/warning');
const { createAreaRepository } = require('./database/repositories/area');

async function main(db, api) {
    console.log("Dropping preexisting tables...");
    dropDatabases(db);
    console.log("Creating new tables...");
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

    console.log("Loading Wales Area and Warning data...");
    const walesFloodWarningData = await api.walesFloodWarningData();
    await loadWalesFloodWarnings(db, walesFloodWarningData);
}

module.exports = { main };