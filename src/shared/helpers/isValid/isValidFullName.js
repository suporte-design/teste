export const isValidFullName = ( name ) => {
  const words = name.trim().split(' ');
  return words.length >= 2 && words.every(word => word.length > 1);
}