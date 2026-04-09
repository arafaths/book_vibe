import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';

export const BookContext = createContext();

const BookProvider = ({ children }) => {
  const [storeBooks, setStoreBooks] = useState([]);
  const [wishListBooks, setWishListBooks] = useState([]);

  const handleReadBook = (readBook) => {
    const checkBook = storeBooks.find(book => book.bookId == readBook.bookId);
    if (checkBook) {
      toast.error(`This Books Already Added`, {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
      });
    }
    else {
      setStoreBooks([...storeBooks, readBook])
      toast.success(`${readBook.bookName} Added to ReadList`, {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
      });
    }
  }
  

  const handleWishlistBook = readBook => {
    const isExistInBookList = storeBooks.find(
      book => book.bookId == readBook.bookId
    );

    if (isExistInBookList) {
      
      toast.error('Book already Read list Exist', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
      });
      return
    }
    
    const checkBook = wishListBooks.find(
      book => book.bookId == readBook.bookId
    );
    if (checkBook) {
      toast.error(`This Books Already Added`, {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
      });
    }
    
    else {
      setWishListBooks([...wishListBooks, readBook]);
      toast.success(`${readBook.bookName} Added to WishList`, {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
      });
    }
  };
  
  
  const data = {
    storeBooks,
    setStoreBooks,
    handleReadBook,
    wishListBooks,
    setWishListBooks,
    handleWishlistBook
  };

  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};

export default BookProvider;