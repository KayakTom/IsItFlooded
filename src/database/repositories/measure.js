
function createMeasureRepository(db) {

    const insertStatement = db.prepare(`
        INSERT OR REPLACE INTO measure
        (station_reference, parameter, unit_name, latest_reading, last_updated_timestamp)
        VALUES (?, ?, ?, ?, ?);
    `);

    function insert(measure) {
        insertStatement.run(
            measure.station_reference,
            measure.parameter,
            measure.unit_name,
            measure.latest_reading,
            measure.last_updated_timestamp
        );
    }

    const insertManyTransaction = db.transaction((measures) => {
        for (const measure of measures) {
            insert(measure);
        }
    });

    function insertMany(measures) {
        insertManyTransaction(measures);
    }

    function getByReference(reference) {
        return db.prepare(`
            SELECT * FROM measure WHERE station_reference = ?
        `).get(reference);
    }

    function getAll() {
        return db.prepare(`
            SELECT * FROM measure
        `).all();
    }

    return {
        insert,
        insertMany,
        getByReference,
        getAll
    };
}

module.exports = { createMeasureRepository };