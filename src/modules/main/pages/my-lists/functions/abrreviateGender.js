export const abbreviateGender = (gender) => {

    if ( !gender ) return console.log('Você precisa passar algum gênero');

    const genderMap = {
      feminino: 'f',
      masculino: 'm',
      unissex: 'u'
    };
  
    return genderMap[gender.toLowerCase()]
  }