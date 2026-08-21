const db = require("../db");

async function produtosRoutes(fastify) {

    // RF01 - Cadastrar produto
    fastify.post("/produtos", async (request, reply) => {

        const { nome, descricao, preco, estoque } = request.body;

        const resultado = await db.query(
            `INSERT INTO produtos
            (nome, descricao, preco, estoque)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [nome, descricao, preco, estoque]
        );

        return reply.code(201).send(resultado.rows[0]);
    });

    // RF02 - Listar produtos
    fastify.get("/produtos", async (request, reply) => {

        const resultado = await db.query(
            "SELECT * FROM produtos ORDER BY id"
        );

        return reply.send(resultado.rows);
    });

    // RF03 - Editar produto
    fastify.put("/produtos/:id", async (request, reply) => {

        const { id } = request.params;

        const { nome, descricao, preco, estoque } = request.body;

        const resultado = await db.query(
            `UPDATE produtos
            SET nome = $1,
                descricao = $2,
                preco = $3,
                estoque = $4
            WHERE id = $5
            RETURNING *`,
            [nome, descricao, preco, estoque, id]
        );

        if (resultado.rows.length === 0) {
            return reply.code(404).send({
                message: "Produto não encontrado"
            });
        }

        return reply.send(resultado.rows[0]);
    });

    // RF04 - Excluir produto
    fastify.delete("/produtos/:id", async (request, reply) => {

        const { id } = request.params;

        const resultado = await db.query(
            "DELETE FROM produtos WHERE id = $1 RETURNING *",
            [id]
        );

        if (resultado.rows.length === 0) {
            return reply.code(404).send({
                message: "Produto não encontrado"
            });
        }

        return reply.send({
            message: "Produto excluído com sucesso"
        });
    });

    // RF08 - Consultar produto por ID
    fastify.get("/produtos/:id", async (request, reply) => {

        const { id } = request.params;

        const resultado = await db.query(
            "SELECT * FROM produtos WHERE id = $1",
            [id]
        );

        if (resultado.rows.length === 0) {
            return reply.code(404).send({
                message: "Produto não encontrado"
            });
        }

        return reply.send(resultado.rows[0]);
    });
}

module.exports = produtosRoutes;