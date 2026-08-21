const fastify = require("fastify")({
    logger: true
});

const cors = require("@fastify/cors");

const produtosRoutes = require("./routes/produtos");
const pedidosRoutes = require("./routes/pedidos");

fastify.register(cors, {
    origin: "*"
});

fastify.register(produtosRoutes);
fastify.register(pedidosRoutes);

fastify.get("/", async () => {
    return {
        message: "API QuickFood funcionando!"
    };
});

const start = async () => {
    try {
        await fastify.listen({
            port: 3000,
            host: "0.0.0.0"
        });

        console.log("Servidor rodando em http://localhost:3000");
    } catch (error) {
        fastify.log.error(error);
        process.exit(1);
    }
};

start();