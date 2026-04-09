import React, { useContext } from 'react';
import { BookContext } from '../../Context/BookProvider';
import { CiStar } from 'react-icons/ci';

const ReadListBooks = () => {
  
  const { storeBooks } = useContext(BookContext);

  if (storeBooks.length === 0) {
    return (
      <div className="bg-gray-100 h-[50vh] flex justify-center items-center rounded-3xl mt-5">
        <p className='text-3xl font-bold text-gray-500'>No Read List data Found</p>
      </div>
    )
  }

  return (
    <div className='space-y-6 mt-8'>
      {
        storeBooks.map(book => {
          return (
            <div
              key={book.bookId}
              className=" p-6 border border-gray-400 rounded-3xl flex gap-8"
            >
              <div className="flex-1 flex justify-center items-center bg-gray-100 rounded-2xl">
                <img
                  src={book.image}
                  alt=""
                  className="w-15 h-35 object-cover mx-auto py-5"
                />
              </div>

              <div className="flex-5 space-y-2">
                <h2 className="text-2xl font-bold">{book.bookName}</h2>
                <h3 className="text-sm font-semibold text-gray-700">
                  By : {book.author}
                </h3>

                <div className="flex items-center gap-3 flex-wrap">
                  {book.tags.map((tag, index) => {
                    return (
                      <span
                        key={index}
                        className="bg-green-100 py-1 px-3 rounded-full text-green-500 font-semibold"
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>

                <div className="flex justify-between items-center">
                  <p>{book.category}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-lg text-gray-700 font-semibold">
                      {book.rating}
                    </p>
                    <p className="text-2xl text-gray-700 font-semibold">
                      <CiStar />
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-dashed border-gray-300"></div>
            </div>
          );
        })
      }
    </div>
  );
};

export default ReadListBooks;