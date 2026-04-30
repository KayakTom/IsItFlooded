
function createWarningRepository(db) {

    const insertStatement = db.prepare(`
        INSERT OR REPLACE INTO warning
        (flood_area_id, severity)
        VALUES (?, ?);
    `);

    function insert(warning) {
        insertStatement.run(
            warning.flood_area_id,
            warning.severity
        );
    };

    const insertManyTransaction = db.transaction((warnings) => {
        for (const warning of warnings) {
            insert(warning);
        }
    });

    function insertMany(warnings) {
        insertManyTransaction(warnings);
    }

    // usage to get all warnings would be something like: warnings = warningRepository.getAll() and then you can do whatever you want with the warnings array
    function getAll() {
        return db.prepare(`
            SELECT * FROM warning
        `).all();
    }

    return {
        insert,
        insertMany,
        getAll
    };
}

module.exports = { createWarningRepository };