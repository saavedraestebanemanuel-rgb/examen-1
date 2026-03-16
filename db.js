const Database = require("better-sqlite3");
const db = new Database("./negocio.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS productos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT,
        stock INTEGET,
        precio REAL
    );    
`)

const insert = db.prepare("INSERT INTO productos (nombre, stock, precio) VALUES (?, ?, ?);");
const count = db.prepare("SELECT COUNT(*) as total FROM productos;").get();

if(count.total === 0){
    insert.run("TV Smart", 100, 19999.99);
    insert.run("Microhondas",250,15999.99);
    insert.run("Heladera",50,149999.99);
}

module.exports = db;