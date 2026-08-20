// Atualiza automaticamente os links de WhatsApp
// quando você trocar o número abaixo.

const numeroWhatsApp = "5545998293499";

// Procura todos os links do WhatsApp
const linksWhatsApp = document.querySelectorAll(
    'a[href*="wa.me"]'
);

linksWhatsApp.forEach(link => {

    link.href =
        `https://wa.me/${numeroWhatsApp}`;

});


// Efeito no menu ao rolar a página

window.addEventListener("scroll", () => {

    const header =
        document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 4px 20px rgba(0,0,0,0.12)";

    } else {

        header.style.boxShadow =
            "0 2px 10px rgba(0,0,0,0.08)";

    }

});