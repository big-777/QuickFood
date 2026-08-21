import ProdutoForm from "./components/ProdutoForm";
import { useEffect, useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {

    const [produtos, setProdutos] = useState([]);

    async function carregarProdutos() {
        try {
            const resposta = await api.get("/produtos");
            setProdutos(resposta.data);
        } catch (erro) {
            console.error("Erro ao carregar produtos:", erro);
        }
    }

    useEffect(() => {
        carregarProdutos();
    }, []);

    return (
        <div className="container">

            <h1> QuickFood</h1>

            <ProdutoForm atualizarProdutos={carregarProdutos} />
            
            <h2>Produtos</h2>

            <div className="produtos">

                {produtos.map((produto) => (

                    <div className="produto" key={produto.id}>

                        <h3>{produto.nome}</h3>

                        <p>{produto.descricao}</p>

                        <strong>
                            R$ {produto.preco}
                        </strong>

                        <p>
                            Estoque: {produto.estoque}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default App;