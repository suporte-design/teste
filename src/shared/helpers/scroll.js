
/**
 * Função para rolar a página ou um elemento específico até o topo com um efeito de rolagem suave.
 * 
 * Esta função verifica se um seletor de elemento é fornecido. Se for, ela rola até o topo desse elemento específico.
 * Caso contrário, ela rola a janela (a página) até o topo.
 * 
 * @param {string} [selector] - Seletor CSS opcional para um elemento específico a ser rolado até o topo. Se não fornecido, a rolagem será feita na janela inteira.
 * 
 * @returns {void} - Esta função não retorna nada, ela apenas executa a rolagem.
*/
export const scrollToTop = (selector) => {
    const element = selector ? document.querySelector(selector) : window;

    element?.scrollTo({
        top: 0,
        behavior: 'smooth',
    })
}



/**
 * Função que rola a página até um elemento específico e centraliza-o no visor.
 * 
 * A função busca um elemento DOM com base no seletor fornecido e realiza uma rolagem suave até o elemento.
 * O comportamento da rolagem é configurado para centralizar o elemento na tela.
 * 
 * @param {string} selector - Seletor CSS do elemento que se deseja rolar até ele.
 * @throws {Error} Se o seletor não for fornecido ou o elemento não for encontrado, será lançado um erro.
 * 
 * @returns {void} - Esta função não retorna nada, ela apenas executa a rolagem até o elemento.
 */
export const scrollIntoView = (selector) => {
    if (!selector) throw new Error('Passe algum seletor para a funcao: scrollIntoView ')

    const element = document.querySelector(selector);

    if (!element) throw new Error('Elemento não encontrado para a funcao: scrollIntoView ')

    element.scrollIntoView({
        behavior: 'smooth',
        block: 'center', // Centraliza o elemento no visor
    });
};