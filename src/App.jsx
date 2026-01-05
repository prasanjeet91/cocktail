import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import {
  About,
  Cocktail,
  Error,
  HomeLayout,
  Landing,
  NewsLetter,
  SinglePageError,
} from './pages';

import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { loader as landingLoader } from './pages/Landing';
import { loader as singleCocktailLoader } from './pages/Cocktail';
import { action as newsletterAction } from './pages/NewsLetter';

const App = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5,
      },
    },
  });

  const router = createBrowserRouter([
    {
      path: '/',
      element: <HomeLayout></HomeLayout>,
      children: [
        {
          path: 'cocktail/:id',
          element: <Cocktail></Cocktail>,
          loader: singleCocktailLoader(queryClient),
        },
        {
          index: true,
          element: <Landing></Landing>,
          loader: landingLoader(queryClient),
          errorElement: <SinglePageError />,
        },
        {
          path: 'newsletter',
          element: <NewsLetter></NewsLetter>,
          action: newsletterAction,
          errorElement: <SinglePageError></SinglePageError>,
        },
        {
          path: '/about',
          element: <About></About>,
        },
      ],
      errorElement: <Error></Error>,
    },
  ]);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />;
      <ReactQueryDevtools initialIsOpen={false}></ReactQueryDevtools>
    </QueryClientProvider>
  );
};
export default App;
