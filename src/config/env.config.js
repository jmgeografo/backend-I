import "dotenv/config";

const { PORT, NODE_ENV } = process.env;

if (!PORT) {
    throw new Error("Falta configurar la variable PORT");
}

if (!NODE_ENV) {
    throw new Error("Falta configurar la variable NODE_ENV");
}

export const env = {
    port: Number(PORT),
    nodeEnv: NODE_ENV
};