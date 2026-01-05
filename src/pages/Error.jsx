import React from 'react';
import Wrapper from '../assets/wrappers/ErrorPage';
import img from '../assets/not-found.svg';
import { Link, useRouteError } from 'react-router-dom';

function Error() {
  const error = useRouteError();

  console.log(error);

  if (error.status === 404) {
    return (
      <Wrapper>
        <div>
          <img src={img}></img>
          <h3>Page not found</h3>
          <p>Error - Page is not found</p>
          <Link to="/">Return Home</Link>
        </div>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <div>
        Unexpected error
        <Link to="/">Return Home</Link>
      </div>
    </Wrapper>
  );
}

export default Error;
