export const insertSwiper = (parentScript, parentStyle) => {

    const style = document.createElement('link');
    style.href = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css'
    style.rel = "stylesheet"

    parentStyle.appendChild(style)

    const script = document.createElement('script');
    script.type = 'module';
    script.textContent = `
    import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs';

    document.addEventListener('DOMContentLoaded', () => {
        const swiper = new Swiper('.swiper', {
            // Parâmetros opcionais
            direction: 'vertical',
            loop: true,

            // Se precisarmos de paginação
            pagination: {
                el: '.swiper-pagination',
            },

            // Setas de navegação
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },

            // E se precisarmos de barra de rolagem
            scrollbar: {
                el: '.swiper-scrollbar',
            },
        });
    });
`;

    parentScript.appendChild(script);
}