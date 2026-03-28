const express = require("express");
const router = express.Router();
const carController = require ("../controllers/carController");
 

//GET
router.get("/cars", carController.listCar);

//GET BY ID 
router.get("/cars/:id", carController.getCar);

//POST
router.post("/cars", carController.createCar);

//PUT
router.put("/cars/:id", carController.updateCar);

//DELETE
router.delete("/cars/:id", carController.deleteCar);

module.exports = router;