/*=========================================================
                GERAR PRODUTOS
=========================================================*/

const produtosGrid = document.getElementById("produtosGrid");

function carregarProdutos() {

    if (!produtosGrid) return;

    produtosGrid.innerHTML = "";

    produtos.forEach(produto => {

        produtosGrid.innerHTML += criarCard(produto);

    });

}

function criarCard(produto) {

    return `
    
    <article class="card-produto">

        ${produto.destaque ? `<span class="tag">${produto.destaque}</span>` : ""}

        <button class="favorito" data-id="${produto.id}">
            <i class="fa-regular fa-heart"></i>
        </button>

        <img src="${produto.imagem}" alt="${produto.nome}">

        <div class="info-produto">

            <span class="categoria">
                ${produto.categoria}
            </span>

            <h3>${produto.nome}</h3>

            <div class="avaliacao">

                ★★★★★

                <span>(${produto.avaliacoes})</span>

            </div>

            <div class="precos">                ${produto.precoAntigo
                    ? `<del>R$ ${produto.precoAntigo.toFixed(2).replace(".", ",")}</del>`
                    : ""}

                <strong>
                    R$ ${produto.preco.toFixed(2).replace(".", ",")}
                </strong>

            </div>

            <div class="acoes-produto">

                <button
                    class="btn-carrinho"
                    data-id="${produto.id}">

                    <i class="fa-solid fa-cart-shopping"></i>

                </button>

                <a href="#" class="btn-comprar">

                    Comprar Agora

                </a>

            </div>

        </div>

    </article>

    `;

}

/*=========================================================
            INICIAR PRODUTOS
=========================================================*/

carregarProdutos();

/*=========================================================
        EVENTOS DOS BOTÕES
=========================================================*/

document.addEventListener("click", (e) => {

    if (e.target.closest(".btn-carrinho")) {

        const id = Number(
            e.target.closest(".btn-carrinho").dataset.id
        );

        const produto = produtos.find(p => p.id === id);

        adicionarProduto(produto);

    }

});