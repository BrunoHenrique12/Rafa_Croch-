/*=========================================================
                CARRINHO DE COMPRAS
=========================================================*/

//=======================
// PRODUTOS DO CARRINHO
//=======================

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

//=======================
// ELEMENTOS
//=======================

const botoesCarrinho = document.querySelectorAll(".btn-carrinho");

const contadorCarrinho = document.getElementById("contadorCarrinho");

const itensCarrinho = document.querySelector(".itens-carrinho");

const totalCarrinho = document.getElementById("totalCarrinho");

//=======================
// ADICIONAR PRODUTO
//=======================

botoesCarrinho.forEach((botao, indice)=>{

    botao.addEventListener("click",()=>{

        const card = botao.closest(".card-produto");

        const nome = card.querySelector("h3").textContent;

        const precoTexto = card.querySelector(".precos strong")
        .textContent
        .replace("R$","")
        .replace(".","")
        .replace(",", ".");

        const preco = Number(precoTexto);

        const imagem = card.querySelector("img").src;

        adicionarProduto({

            id:indice,

            nome,

            preco,

            imagem,

            quantidade:1

        });

    });

});

//=======================
// FUNÇÃO ADICIONAR
//=======================

function adicionarProduto(produto){

    const existe = carrinho.find(item=>item.id===produto.id);

    if(existe){

        existe.quantidade++;

    }else{

        carrinho.push(produto);

    }

    salvarCarrinho();

    atualizarCarrinho();

}

//=======================
// SALVAR CARRINHO
//=======================

function salvarCarrinho(){

    localStorage.setItem(

        "carrinho",

        JSON.stringify(carrinho)

    );

}

//=======================
// ATUALIZAR CARRINHO
//=======================

function atualizarCarrinho(){

    contadorCarrinho.textContent = carrinho.length;

    itensCarrinho.innerHTML = "";

    if(carrinho.length === 0){

        itensCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";

        totalCarrinho.textContent = "R$ 0,00";

        return;

    }

    let total = 0;

    carrinho.forEach(produto => {

        total += produto.preco * produto.quantidade;

        itensCarrinho.innerHTML += `

            <div class="item-carrinho">

                <img src="${produto.imagem}" alt="${produto.nome}">

                <div class="info-item">

                    <h4>${produto.nome}</h4>

                    <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>

                </div>

            </div>

        `;

    });

    totalCarrinho.textContent =
        `R$ ${total.toFixed(2).replace(".", ",")}`;

}

//=======================
// INICIAR CARRINHO
//=======================

atualizarCarrinho();

//=======================
// ATUALIZAR CONTADOR
//=======================

function atualizarContador(){

    let quantidade = 0;

    carrinho.forEach(produto=>{

        quantidade += produto.quantidade;

    });

    atualizarContador();

}