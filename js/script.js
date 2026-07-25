function mostrarInfo(ponto) {
const formulario = document.getElementById("form-tour");

const mensagemSucesso =
    document.getElementById("mensagem-sucesso");


formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome =
        document.getElementById("nome").value;

    const roteiro =
        document.getElementById("roteiro").value;


    let nomeRoteiro = "";


    if (roteiro === "historico") {

        nomeRoteiro = "Roteiro Histórico";

    }

    else if (roteiro === "cultural") {

        nomeRoteiro = "Roteiro Cultural";

    }

    else if (roteiro === "natureza") {

        nomeRoteiro = "Roteiro Natureza";

    }


    mensagemSucesso.innerHTML =
        "✅ Solicitação enviada com sucesso!<br><br>" +
        "Olá, " + nome + "!<br>" +
        "Seu interesse no " + nomeRoteiro +
        " foi registrado.<br>" +
        "Em breve entraremos em contato para confirmar seu tour.";


    mensagemSucesso.style.backgroundColor =
        "#d1fae5";

    mensagemSucesso.style.color =
        "#065f46";


    formulario.reset();

});

    if (ponto === 'madeira-mamore') {

        alert(
            "Estrada de Ferro Madeira-Mamoré/\n\n" +
            "Um dos principais símbolos históricos de Porto Velho" +
            " e da história de Rondônia"
        );

    } else if (ponto === 'caixas-agua') {

        alert(
            "Três Caixas D'Água/\n\n" +
            "Um dos principais cartões postais e símbolos históricos" +
            " de Porto Velho"
        );

    } else if (ponto === 'mercado-cultural') {

        alert(
            "Mercado Cultural/\n\n" +
            "Um espaço tradicional de Porto Velho relacionado à cultura" +
            " e às manifestações artísticas de Porto Velho"
        );

    }
}

// ========================================
// MENU HAMBÚRGUER
// ========================================

const menuToggle = document.getElementById("menu-toggle");

const menu = document.getElementById("menu");


menuToggle.addEventListener("click", function() {

    menu.classList.toggle("menu-aberto");

});

const linksMenu = document.querySelectorAll("#menu a");

linksMenu.forEach(function(link) {

    link.addEventListener("click", function() {

        menu.classList.remove("menu-aberto");

    });

});