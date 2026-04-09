import React, { useContext } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from '../../Context/BookProvider';

const BookDetails = () => {
  const targetId = useParams()

  const { handleReadBook, handleWishlistBook } = useContext(BookContext);
  console.log(handleReadBook)

  const books = useLoaderData()
  
  const expectedBook = books.find(book => book.bookId == targetId.id);
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-2 gap-10 p-8">
      <div className="flex justify-center items-center bg-gray-100 rounded-2xl">
        <img
          src={expectedBook.image}
          alt=""
          className="h-120 object-cover mx-auto"
        />
      </div>

      <div className="space-y-3">
        <h2 className="text-3xl font-bold">{expectedBook.bookName}</h2>
        <h3 className="text-lg font-semibold text-gray-700">
          By : {expectedBook.author}
        </h3>
        <div className="border border-gray-300"></div>

        <p className="font-semibold text-gray-500">{expectedBook.category}</p>
        <div className="border border-gray-300"></div>
        <p className=" text-gray-500">
          <span className="text-black font-bold">Review:</span>{' '}
          {expectedBook.review}
        </p>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-black font-bold">Tag:</span>
          {expectedBook.tags.map((tag, index) => {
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
        <div className="border border-gray-300"></div>
        <div className="space-y-2">
          <div className="grid grid-cols-2">
            <span className="text-gray-500 font-normal">Number of Pages:</span>
            <span className="text-black font-semibold">
              {expectedBook.totalPages}
            </span>
          </div>
          <div className="grid grid-cols-2">
            <span className="text-gray-500 font-normal">Publisher:</span>
            <span className="text-black font-semibold">
              {expectedBook.publisher}
            </span>
          </div>
          <div className="grid grid-cols-2">
            <span className="text-gray-500 font-normal">
              Year of Publishing:
            </span>
            <span className="text-black font-semibold">
              {expectedBook.yearOfPublishing}
            </span>
          </div>
          <div className="grid grid-cols-2">
            <span className="text-gray-500 font-normal">Rating:</span>
            <span className="text-black font-semibold">
              {expectedBook.rating}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleReadBook(expectedBook)}
            className="btn btn-outline border border-gray-500"
          >
            Read
          </button>
          <button
            onClick={() => handleWishlistBook(expectedBook)}
            className="btn bg-[#50B1C9] text-white"
          >
            Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;