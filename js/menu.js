/*=========================================================
                MENU E CARRINHO
=========================================================*/

//=======================
// ELEMENTOS
//=======================

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const fecharMenu = document.getElementById("fecharMenu");

const cartBtn = document.getElementById("cartBtn");
const carrinho = document.getElementById("carrinho");
const fecharCarrinho = document.getElementById("fecharCarrinho");

const overlay = document.getElementById("overlay");

//=======================
// ABRIR MENU
//=======================

menuBtn.addEventListener("click", () => {

    menu.classList.add("ativo");
    overlay.classList.add("ativo");

});

//=======================
// FECHAR MENU
//=======================

fecharMenu.addEventListener("click", fecharTudo);

//=======================
// ABRIR CARRINHO
//=======================

cartBtn.addEventListener("click", () => {

    carrinho.classList.add("ativo");
    overlay.classList.add("ativo");

});

//=======================
// FECHAR CARRINHO
//=======================

fecharCarrinho.addEventListener("click", fecharTudo);

//=======================
// OVERLAY
//=======================

overlay.addEventListener("click", fecharTudo);

//=======================
// FECHAR MENU AO CLICAR
//=======================

const linksMenu = document.querySelectorAll(".menu-lateral a");

linksMenu.forEach(link => {

    link.addEventListener("click", fecharTudo);

});

//=======================
// FUNÇÃO FECHAR
//=======================

function fecharTudo(){

    menu.classList.remove("ativo");

    carrinho.classList.remove("ativo");

    overlay.classList.remove("ativo");

}

//=======================
// HEADER AO ROLAR
//=======================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.height = "75px";
        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.10)";

    }else{

        header.style.height = "90px";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";

    }

});