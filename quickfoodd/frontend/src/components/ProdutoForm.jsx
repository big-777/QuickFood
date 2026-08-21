import { useState } from "react";
import api from "../services/api";

function ProdutoForm({ atualizarProdutos }) {

    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [preco, setPreco] = useState("");
    const [estoque, setEstoque] = useState("");

    async function cadastrarProduto(event) {

        event.preventDefault();

        try {

            await api.post("/produtos", {
                nome: nome,
                descricao: descricao,
                preco: Number(preco),
                estoque: Number(estoque)
            });

            alert("Produto cadastrado com sucesso!");

            setNome("");
            setDescricao("");
            setPreco("");
            setEstoque("");

            atualizarProdutos();

        } catch (erro) {

            console.error(erro);

            alert("Erro ao cadastrar produto.");

        }
    }

    return (
        <form onSubmit={cadastrarProduto}>

            <h2>Cadastrar produto</h2>

            <input
                type="text"
                placeholder="Nome do produto"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Descrição"
                value={descricao}
                onChange={(event) => setDescricao(event.target.value)}
                required
            />

            <input
                type="number"
                step="0.01"
                placeholder="Preço"
                value={preco}
                onChange={(event) => setPreco(event.target.value)}
                required
            />

            <input
                type="number"
                placeholder="Estoque"
                value={estoque}
                onChange={(event) => setEstoque(event.target.value)}
                required
            />

            <button type="submit">
                Cadastrar produto
            </button>

        </form>
    );
}

export default ProdutoForm;