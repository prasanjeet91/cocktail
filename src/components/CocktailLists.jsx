import React from 'react';
import Wrapper from '../assets/wrappers/CocktailList';
import CocktailCard from './CocktailCard';

function CocktailLists({ drinks }) {
  const formattedDrinks = () => {
    return drinks.map((drink) => {
      return {
        id: drink.idDrink,
        name: drink.strDrink,
        image: drink.strDrinkThumb,
        glass: drink.strGlass,
        alcohol: drink.strAlcoholic,
      };
    });
  };

  return (
    <Wrapper>
      {formattedDrinks().map((drink) => {
        return <CocktailCard key={drink.id} drink={drink}></CocktailCard>;
      })}
    </Wrapper>
  );
}

export default CocktailLists;
