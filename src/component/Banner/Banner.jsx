import React from 'react';
import hero_img from '../../assets/pngwing.png';

const Banner = () => {
  return (
    <div className="flex justify-center items-center ">
      <div className="flex justify-between items-center w-full max-w-5xl bg-gray-100 p-16 rounded-3xl overflow-hidden shadow-sm">
        <div className="text-left space-y-7">
          <h2 className="text-5xl font-bold ">
            Books to freshen up <br /> your bookshelf
          </h2>
          <button className="btn bg-[#23BE0A] text-white">View The List</button>
        </div>

        <div className="">
          <img src={hero_img} alt="" className="w-full" />
        </div>
      </div>
    </div>
  );
};

export default Banner;