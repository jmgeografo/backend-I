Nombre del proyecto: Primer administrador de servicios para el sistema de turnos y reservas

Descripción general: Se crea un proyecto básico con Node.js, dotenv, estructurado con ESM o modules, que implementa la clase ServiceManager para administrar los servicios de turnos y reservas de un estudio jurídico.

Instrucciones de instalación y ejecución:

Como requisito se debe tener instalado Node.js y npm, luego clonar el repositorio y acceder a la carpeta del proyecto. Ejecutar npm install e inicializar con npm init -y, escribiendo "type": "module" en el archivo package.json

Iniciar el proyecto mediante npm start

El recurso services.json contiene 5 servicios jurídicos ofrecidos en el proyecto. 

Ejemplos prácticos del ServiceManager:

La clase ServiceManager permite 5 operaciones:

1. Obtener todos los servicios con .getServices();
2. Obtener un servicio por id con .getServiceById();
3. Agregar un servicio con .addService();
4. Actualizar un servicio con .updateService();
5. Eliminar un servicio con .deleteService();


