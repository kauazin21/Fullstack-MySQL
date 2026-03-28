const { authPlugins } = require('mysql2');
const db = require('../config/mysql');
const   Car = require('../models/carModels');

//Listar

async function getAllCars() {
    const[rows] = await db.query('SELECT * FROM carros');

    return rows.map(
        row => new Car(row.id,row.modelo,row.marca,row.ano)
    );
    
};


//Buscar por id

async function getCarById(id) {
    const[rows] = await db.query(
        'SELECT *FROM carros WHERE id = ?',
        [id]
    )
    if(!rows[0])
        return null

    const row = rows[0]

    return new Car(row.id, row.modelo, row.marca, row.ano);
    
};
//Criar
async function createCar(carParam) {
    const [result] = await db.query(
        'INSERT INTO carros (modelo, marca, ano) VALUES (?, ?, ?)',
        [carParam.modelo, carParam.marca, carParam.ano]
    );
    return new Car(result.insertId, carParam.modelo, carParam.marca, carParam.ano);
}

//Atualizar
async function updateCar(id, carParam) {
    const [result] = await db.query(
        'UPDATE carros SET modelo = ?, marca = ?, ano = ? WHERE id = ?',
        [carParam.modelo, carParam.marca, carParam.ano, id]
    );
    return result.affectedRows > 0;
}

//Deletar
async function deleteCar(id) {
    const [result] = await db.query(
        'DELETE FROM carros WHERE id = ?',
        [id]
    );
    return result.affectedRows > 0;
}

module.exports = {getAllCars, getCarById, createCar, updateCar, deleteCar};