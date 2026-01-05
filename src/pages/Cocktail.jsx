import axios from 'axios';
import React from 'react';
import { Navigate, useLoaderData } from 'react-router-dom';
import Wrapper from '../assets/wrappers/CocktailPage';
import { useQuery } from '@tanstack/react-query';

const url = 'https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=';

const getSingleDrink = (id) => {
  return {
    queryKey: ['id', id],
    queryFn: async () => {
      const { data } = await axios.get(`${url}${id}`);
      return data;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    const { id } = params;
    await queryClient.ensureQueryData(getSingleDrink(id));
    //const { data } = await axios.get(`${url}${id}`);
    return { drinkId: id };
  };

function Cocktail() {
  const { drinkId } = useLoaderData();
  const { data } = useQuery(getSingleDrink(drinkId));

  console.log(data);

  if (!data.drinks) {
    // return <div>Something went wrong...</div>;
    return <Navigate to="/"></Navigate>;
  }

  const {
    iDrink: id,
    strDrink: name,
    strAlcohol: alcoholic,
    strDrinkThumb: image,
  } = data.drinks[0];

  const validIngredients = Object.keys(data.drinks[0])
    .filter(
      (key) => key.startsWith('strIngredient') && data.drinks[0][key] != null
    )
    .map((key) => data.drinks[0][key]);
  console.log(validIngredients);

  return (
    <Wrapper>
      <div className="header">
        <img src={image} alt={name} />
        <div className="drink-info">
          <div className="drink">
            <p>Drink name</p>
            <div className="drink-data">
              <span className="ing">{name}</span>
            </div>
          </div>
          <div className="drink">
            <div className="ing">Ingredients</div>
            <div className="drink-data">
              {validIngredients.map(
                (ingredient, index) =>
                  `${ingredient}${
                    validIngredients.length - 1 > index ? ', ' : ''
                  }`
              )}
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}

export default Cocktail;
