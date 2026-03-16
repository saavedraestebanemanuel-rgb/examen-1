const express = require("express");
const db = require("./db.js");
const app = express();

app.get("/",(req,res)=>{
    const datos = db.prepare("SELECT * FROM productos;").all();
    res.send(datos)
});

app.get("/:id",(req,res)=>{
    const id = req.params.id;
    const datos = db.prepare("SELECT * FROM productos WHERE id = ?").get(id);
    if(!datos){
        return res.send("No existe ese producto.")
    }
    res.send(datos);
});

app.listen(3000,()=>{
    console.log("Servidor escuchando en el puerto 3000");
})