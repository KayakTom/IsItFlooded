const { createAreaRepository } = require("./repositories/area");
const { cleanString } = require("./utils/string_cleaner");

function loadAreas(db, areaData) {
    const areaRepo = createAreaRepository(db);

    const areas = prepareAreaData(areaData);
    const validAreaIds = new Set(areas.map(area => area.fwd_code));

    areaRepo.insertMany(areas);
    console.log(`Inserted ${areas.length} areas into the database.`);
    return validAreaIds;
}

function prepareAreaData(areaData) {
    const areas = [];
    const errors = [];

    for (const item of areaData.items) {
        try {
            const lat = parseFloat(item.lat);
            const long = parseFloat(item.long);
            
            if (isNaN(lat) || isNaN(long)) {
                throw new Error(`Invalid coordinates: lat=${item.lat}, long=${item.long}`);
            }

            areas.push({
                fwd_code: cleanString(item.fwdCode),
                area_name: cleanString(item.county),
                latitude: parseFloat(item.lat),
                longitude: parseFloat(item.long)
            });
        } catch (error) {
            errors.push({ item, error: error.message });
        }
    }

    if (errors.length > 0) {
        console.warn(`Warning: ${errors.length} area entries were skipped due to errors.`);
    }

    return areas;
}

module.exports = { loadAreas };
