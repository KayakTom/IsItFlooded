// !! TEMPORARY FILE FOR TEST DB !! REMOVE LATER AND REINTEGRATE WITH SERVER 

const Database = require("better-sqlite3");
const DB = require("../init_db.js");
const API = require("../api.js");

const db = new Database("IIFStationData.db");
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

DB.main(db, API);