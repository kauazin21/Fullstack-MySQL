const carRepository = require("../repositories/carRepository")

//listar
async function listCar(req, res) {
    const cars = await carRepository.getAllCars();
    res.json(cars);

}

//Buscar por id

async function getCar(req, res) {
    const car = await carRepository.getCarById(req.params.id);
    if (!car) {
        return res.status(404).json({ erro: "carro não encontrado" })

    }
    res.json(car);

}

//POST
async function createCar(req, res) {
    try {
        const car = await carRepository.createCar(req.body);
        res.status(201).json(car);
    } catch (err) {
        res.status(500).json({ error: "Erro ao criar carro", details: err.message });
    }
}

//PUT
async function updateCar(req, res) {
    try {
        const success = await carRepository.updateCar(req.params.id, req.body);
        if (!success) {
            return res.status(404).json({ error: "Carro não encontrado" });
        }
        res.json({ message: "Carro atualizado com sucesso" });
    } catch (err) {
        res.status(500).json({ error: "Erro ao atualizar carro", details: err.message });
    }
}

//DELETE
async function deleteCar(req, res) {
    try {
        const success = await carRepository.deleteCar(req.params.id);
        if (!success) {
            return res.status(404).json({ error: "Carro não encontrado" });
        }
        res.json({ message: "Carro deletado com sucesso" });
    } catch (err) {
        res.status(500).json({ error: "Erro ao deletar carro", details: err.message });
    }
}


module.exports = { listCar, getCar, createCar, updateCar, deleteCar };