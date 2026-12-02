import { env } from "./config/env.config.js";
import ServiceManager from "./managers/ServiceManager.js";

const manager = new ServiceManager("./src/data/services.json");

console.log("Administrador de servicios iniciado");
console.log("Puerto:", env.port);
console.log("Entorno:", env.nodeEnv);

const services = await manager.getServices();

console.log("Servicios disponibles:", services);