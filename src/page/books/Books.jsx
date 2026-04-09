import React from 'react';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ReadListBooks from '../../component/List Books/ReadListBooks';
import WishListBooks from '../../component/List Books/WishListBooks';

const Books = () => {
  console.log('rendering...');
  return (
    <div className="container mx-auto px-5">
      <div className="bg-gray-100 w-full rounded-2xl my-5">
        <p className="text-center text-3xl items-center py-10 font-bold">
          Books
        </p>
      </div>

      <div className="flex justify-center items-center mb-5 ">
        <div className="dropdown dropdown-bottom dropdown-center ">
          <div tabIndex={0} role="button" className="btn m-1 bg-[#23BE0A] text-white">
            Sort By ◡
          </div>
          <ul
            tabIndex="-1"
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li>
              <a>Item 1</a>
            </li>
            <li>
              <a>Item 2</a>
            </li>
          </ul>
        </div>
      </div>

      <Tabs>
        <TabList>
          <Tab>ReadList Books</Tab>
          <Tab>WishList Books</Tab>
        </TabList>

        <TabPanel>
          <ReadListBooks />
        </TabPanel>
        <TabPanel>
          <WishListBooks />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Books;