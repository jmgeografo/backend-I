/*
getServices(): entrega todos los servicios
getServiceById(id): busca un servicio por su identificador
addService(serviceData): agrega un nuevo servicio generando su id automáticamente
updateService(id, updatedData): modifica un servicio existente
deleteService(id): elimina un servicio existente  */

import { readFile, writeFile } from "node:fs/promises";

const REQUIRED_FIELDS = [
    "name",
    "description",
    "duration",
    "price",
    "category",
    "available"
]

export default class ServiceManager {
    constructor(databasePath) {
        this.databasePath = databasePath;
    }

    async getServices() {
        const data = await readFile(this.databasePath, "utf-8");
        return JSON.parse(data);
    }

    async getServiceById(idService) {
        const services = await this.getServices();
    
        const service = services.find(
        (service) => service.id === Number(idService)
        );
    
        return service || null;
    }

    async addService(serviceData) {
        for (const field of REQUIRED_FIELDS) {
            if (serviceData[field] === undefined || serviceData[field] === null) {
                throw new Error(`Falta llenar el campo ${field}`);
            }
        }
        
        const services = await this.getServices();

        const id = services.length > 0
        ? Math.max(...services.map(service => service.id)) + 1
        : 1;

        const newService = { ...serviceData, id };

        services.push(newService);

        await this.#save(services);

        return {
            payload: newService,
            status: "Ok"
        };
    }

    async #save(services) {
        await writeFile(
            this.databasePath,
            JSON.stringify(services, null, 2)
            );
    }

    async updateService(idService, updatedServiceData) {
        const services = await this.getServices();
    
        const index = services.findIndex(
            service => service.id === Number(idService)
        );
    
        if (index === -1) {
            return {
            payload: null,
            status: "NotOk"
        };
        }
    
        const { id, ...dataToUpdate } = updatedServiceData;
    
        services[index] = {
        ...services[index],
        ...dataToUpdate
        };
    
        await this.#save(services);
    
        return {
        payload: services[index],
        status: "Ok"
        };
    }

    async deleteService(idService) {
        const services = await this.getServices();
        const id = Number(idService);
    
        const filteredServices = services.filter(
        service => service.id !== id
        );
    
        if (services.length === filteredServices.length) {
        return {
            payload: idService,
            status: "notOk",
            message: "notFoundedService"
        };
        }
    
        await this.#save(filteredServices);
    
        return {
            payload: idService,
            status: "Ok"
        };
    }

}


