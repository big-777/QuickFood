const db = require("../db");

async function pedidosRoutes(fastify) {

    // RF05 - Criar pedido
    fastify.post("/pedidos", async (request, reply) => {

        const { cliente, produto_id, quantidade } = request.body;

        const resultado = await db.query(
            `INSERT INTO pedidos
            (cliente, produto_id, quantidade)
            VALUES ($1, $2, $3)
            RETURNING *`,
            [cliente, produto_id, quantidade]
        );

        return reply.code(201).send(resultado.rows[0]);
    });

    // RF06 - Listar pedidos
    fastify.get("/pedidos", async (request, reply) => {

        const resultado = await db.query(
            `SELECT
                pedidos.id,
                pedidos.cliente,
                produtos.nome AS produto,
                pedidos.quantidade,
                pedidos.status,
                pedidos.data
            FROM pedidos
            INNER JOIN produtos
            ON pedidos.produto_id = produtos.id
            ORDER BY pedidos.id`
        );

        return reply.send(resultado.rows);
    });

    // RF07 - Alterar status do pedido
    fastify.patch("/pedidos/:id/status", async (request, reply) => {

        const { id } = request.params;
        const { status } = request.body;

        const resultado = await db.query(
            `UPDATE pedidos
            SET status = $1
            WHERE id = $2
            RETURNING *`,
            [status, id]
        );

        if (resultado.rows.length === 0) {
            return reply.code(404).send({
                message: "Pedido não encontrado"
            });
        }

        return reply.send(resultado.rows[0]);
    });
}

module.exports = pedidosRoutes;