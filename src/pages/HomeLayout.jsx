import React from 'react';
import { Outlet, useNavigation } from 'react-router-dom';
import Navbar from '../components/Navbar';

function HomeLayout() {
  const navigation = useNavigation();
  const value = 'some value';
  return (
    <div>
      <Navbar></Navbar>
      <section className="page">
        {navigation.state === 'loading' ? (
          <div className="loading" />
        ) : (
          <Outlet context={{ value }}></Outlet>
        )}
      </section>
    </div>
  );
}

export default HomeLayout;
