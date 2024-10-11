/**
 * Formata um valor numérico como uma string de preço em Reais.
 *
 * @param {number} price - O valor a ser formatado.
 * @returns {string} O valor formatado como uma string, prefixado com 'R$ '.
*/
export const formatPrice = (price) => {
    return `R$ ${Number(price).toFixed(2)}`;
}