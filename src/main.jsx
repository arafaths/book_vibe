import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import MinLayout from './layout/MinLayout';
import Home from './page/home/Home';
import Error from './page/error/Error';
import BookDetails from './page/Book Details/BookDetails';
import BookProvider from './Context/BookProvider';
import Books from './page/books/Books';
import { ToastContainer } from 'react-toastify';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MinLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/books',
        element: <Books/>
      },
      {
        path: '/details/:id',
        element: <BookDetails />,
        loader: () => fetch('/booksData.json'),
      },
    ],
    errorElement: <Error />,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BookProvider>
      <RouterProvider router={router} />
      <ToastContainer/>
    </BookProvider>
  </StrictMode>,
);
