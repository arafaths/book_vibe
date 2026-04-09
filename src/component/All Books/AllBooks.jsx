import React, { use } from 'react';
import { CiStar } from 'react-icons/ci';
import { Link } from 'react-router';

const booksPromise = fetch('/booksData.json').then(res => res.json())

const AllBooks = () => {
  const books = use(booksPromise);
  
  return (
    <div className='container mx-auto mt-15 px-10'>
      <h3 className='text-3xl font-bold text-center mb-12'>Books</h3>
      <div className="container mx-auto grid grid-cols-3 gap-5">
        {
          books.map(book => {
            return (
              <Link
                to={`/details/${book.bookId}`}
                key={book.bookId}
                className="max-w-xl p-8 border border-gray-400 rounded-3xl space-y-5"
              >
                <div className="flex justify-center items-center bg-gray-100 rounded-2xl">
                  <img
                    src={book.image}
                    alt=""
                    className="w-25 h-55 object-cover mx-auto py-10"
                  />
                </div>

                <div className="space-y-5">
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

                  <h2 className="text-3xl font-bold">{book.bookName}</h2>
                  <h3 className="text-lg font-semibold text-gray-700">
                    By : {book.author}
                  </h3>
                </div>
                <div className="border border-dashed border-gray-300"></div>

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
              </Link>
            );
          })
        }
      </div>
    </div>
  );
};

export default AllBooks;