import React from 'react';
import Navbar from '../component/navbar/Navbar';
import { Outlet } from 'react-router';

const MinLayout = () => {
  return (
    <div>
      <Navbar />
      <Outlet/>
    </div>
  );
};

export default MinLayout;