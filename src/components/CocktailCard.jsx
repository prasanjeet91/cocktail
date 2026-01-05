import React from 'react';
import Wrapper from '../assets/wrappers/CocktailCard';
import { Link, useOutletContext } from 'react-router-dom';

function CocktailCard({ drink }) {
  //   const { value } = useOutletContext();
  //   console.log(value);
  return (
    <Wrapper>
      <div className="article">
        <img src={drink.image} alt={drink.name}></img>
        <div className="footer">
          <h4>{drink.name}</h4>
          <h4>{drink.glass}</h4>
          <p>{drink.alcohol}</p>
          <Link className="btn" to={`/cocktail/${drink.id}`}>
            Details
          </Link>
        </div>
      </div>
    </Wrapper>
  );
}

export default CocktailCard;
