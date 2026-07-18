/*=========================================================
                FAVORITOS
=========================================================*/

let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

function salvarFavoritos(){

    localStorage.setItem(

        "favoritos",

        JSON.stringify(favoritos)

    );

}

function atualizarFavoritos(){

    document.querySelectorAll(".favorito").forEach(botao => {

        const id = Number(botao.dataset.id);

        if(favoritos.includes(id)){

            botao.classList.add("ativo");

            botao.innerHTML = '<i class="fa-solid fa-heart"></i>';

        }else{

            botao.classList.remove("ativo");

            botao.innerHTML = '<i class="fa-regular fa-heart"></i>';

        }

    });

}

document.addEventListener("click",(e)=>{

    const botao = e.target.closest(".favorito");

    if(!botao) return;

    const id = Number(botao.dataset.id);

    if(favoritos.includes(id)){

        favoritos = favoritos.filter(item => item !== id);

    }else{

        favoritos.push(id);

    }

    salvarFavoritos();

    atualizarFavoritos();

});

document.addEventListener("DOMContentLoaded",()=>{

    atualizarFavoritos();

});