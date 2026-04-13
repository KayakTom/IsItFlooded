
function createSyncRepository(db) {

    const insertStatement = db.prepare(`
        INSERT OR IGNORE INTO sync_state
        (key, value)
        VALUES (?, ?);
    `);

    function updateLastSync(date) {
        insertStatement.run("last_sync", date);
    };

    function getLastSync() {
        const row = db.prepare(`
            SELECT value FROM sync_state
            WHERE key = 'last_sync';
        `).get();
        return row ? row.value : null;
    }

    return {
        updateLastSync,
        getLastSync
    };
}

module.exports = { createSyncRepository };