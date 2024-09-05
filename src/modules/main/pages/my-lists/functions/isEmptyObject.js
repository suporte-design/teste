export const isEmptyObject = (obj) => {
    // Verifica se o objeto é nulo ou indefinido
    if (!obj || typeof obj !== 'object') return true;
  
    // Verifica se o objeto não tem propriedades próprias
    if (Object.keys(obj).length === 0) return true;
  
    // Verifica se todas as propriedades do objeto estão vazias
    for (const key in obj) {
      if (Array.isArray(obj[key]) && obj[key].length === 0) {
        continue; // Se for uma array vazia, ignora
      } else if (typeof obj[key] === 'object' && Object.keys(obj[key]).length === 0) {
        continue; // Se for um objeto vazio, ignora
      } else {
        return false; // Se encontrar qualquer valor que não esteja vazio
      }
    }
  
    return true; // Retorna true se todas as verificações acima passarem
  };