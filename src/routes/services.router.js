import { Router } from "express";
import ServiceManager from "../managers/ServiceManager.js";

const router = Router();

const serviceManager = new ServiceManager("./src/data/services.json")

router.get("/", async (req, res) => {
    try {
        const services = await serviceManager.getServices();

        let filteredServices = services;

        if (req.query.category) {
        filteredServices = filteredServices.filter(
            service => service.category === req.query.category
        );
        }

        if (req.query.available !== undefined) {
        filteredServices = filteredServices.filter(
            service => String(service.available) === req.query.available
        );
        }
        
        res.json({
        payload: filteredServices,
        status: "Ok",
        });
    } catch (error) {
        res.status(500).json({
        status: "NotOk",
        message: "Error al obtener los servicios",
        });
    }
    });

router.get("/:sid", async (req, res) => {
    try {
        const service = await serviceManager.getServiceById(req.params.sid);
    
        if (!service) {
            return res.status(404).json({
                status: "NotOk",
                message: "Servicio no encontrado",
                });
        }
    
        res.json({
            payload: service,
            status: "Ok",
            });
        } catch (error) {
            res.status(500).json({
                status: "NotOk",
                message: "Error al obtener el servicio",
            });
        }
    });

    router.post("/", async (req, res) => {
        try {
            const service = req.body;
    
        
            if (
                !service.name ||
                !service.description ||
                service.duration === undefined ||
                service.price === undefined ||
                !service.category ||
                service.available === undefined
            ) {
            return res.status(400).json({
                status: "NotOk",
                message: "Faltan campos obligatorios",
                });
        }
    
            const result = await serviceManager.addService(service);
    
            res.status(201).json(result);
        } catch (error) {
            res.status(500).json({
                status: "NotOk",
                message: "Error al crear el servicio",
            });
            }
    });

    router.put("/:sid", async (req, res) => {
        try {
            const result = await serviceManager.updateService(req.params.sid, req.body);
    
            if (result.status === "NotOk") {
            return res.status(404).json(result);
            }
    
            res.json(result);
        } catch (error) {
            res.status(500).json({
            status: "NotOk",
            message: "Error al actualizar el servicio",
            });
        }
    });
    
    router.delete("/:sid", async (req, res) => {
        try {
            const result = await serviceManager.deleteService(req.params.sid);

            if (result.status === "NotOk") {
            return res.status(404).json(result);
        }

            res.json(result);
        } catch (error) {
            res.status(500).json({
                status: "NotOk",
                message: "Error al eliminar el servicio",
            });
        }
    });

export default router;