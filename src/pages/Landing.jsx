import React from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import styled from 'styled-components';
import axios from 'axios';
import CocktailLists from '../components/CocktailLists';
import SearchCocktail from '../components/SearchCocktail';
import { useQuery } from '@tanstack/react-query';

const cocktailSearchUrl =
  'https://www.thecocktaildb.com/api/json/v1/1/search.php?s=';

const getCocktailQuery = (searchTerm) => {
  return {
    queryKey: ['search', searchTerm || 'all'],
    queryFn: async () => {
      searchTerm = searchTerm || 'm';
      const response = await axios.get(`${cocktailSearchUrl}${searchTerm}`);
      return response.data.drinks;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ request }) => {
    try {
      const url = new URL(request.url);
      const searchTerm = url.searchParams.get('search') || 'm';
      await queryClient.ensureQueryData(getCocktailQuery(searchTerm));
      return { searchTerm };
    } catch (error) {
      return error;
    }
  };

function Landing() {
  const { searchTerm } = useLoaderData();
  const { data: drinks } = useQuery(getCocktailQuery(searchTerm));

  if (!drinks) {
    return (
      <>
        <SearchCocktail searchTerm={searchTerm}></SearchCocktail>
        <p>No result found...</p>
      </>
    );
  }

  return (
    <>
      <SearchCocktail searchTerm={searchTerm}></SearchCocktail>
      <CocktailLists drinks={drinks}></CocktailLists>;
    </>
  );
}

export default Landing;
