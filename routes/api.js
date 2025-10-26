import express from "express";
import * as authController from "../controllers/authController.js";
import * as infoController from "../controllers/infoControlller.js";
import * as profileController from "../controllers/profileController.js";


const api = express.Router();

api.post('/register', authController.register);
api.post('/login', authController.login);
 
api.get('/profile', profileController.profileController);

api.post("/Mading", infoController.createMading);
api.get("/Mading", infoController.listMading);
api.put("/Mading/:id", infoController.updateMading);
api.delete("/Mading/:id", infoController.deleteMading);

export default api;