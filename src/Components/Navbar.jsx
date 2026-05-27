import React, { useContext, useEffect, useState } from "react";
import { MdFastfood } from "react-icons/md";
import { IoSearchSharp } from "react-icons/io5";
import { FaBagShopping } from "react-icons/fa6";
import { dataContext } from "../Context/FoodContext";
import { food_items } from "../Food"; 
import {FaShoppingCart } from "react-icons/fa"
import { RxCross2 } from "react-icons/rx";
import Card2 from "./Card2";
import { useSelector } from "react-redux";
const Navbar = () => {


     const [openCart, setOpenCart] = useState(false);

  const { input, setInput, cat, setCat } = useContext(dataContext);

  useEffect(() => {
    const newListFood = food_items.filter((item) => {
      return item.food_name.toLowerCase().includes(input.toLowerCase());
    });
    setCat(newListFood);
  }, [input]);

  let items = useSelector((state)=>state.cart)
  // console.log(items);
  



  return (
    <header className="w-full px-4 sm:px-6 lg:px-10 py-5 ">
      <nav className="max-w-[1400px] mx-auto h-[14vh] rounded flex items-center px-4 justify-between gap-4  shadow-2xl">
        <div>
          <MdFastfood className="text-4xl cursor-pointer text-blue-400" />
        </div>
        <div className="md:w-[600px] w-[400px]  shadow rounded  h-[60px]  bg-white">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full items-center h-full px-4"
          >
            <IoSearchSharp className="text-xl cursor-pointer text-blue-400" />
            <input
              type="text"
              className="w-full h-full text-[18px] focus:outline-none px-2"
              value={input}
              placeholder="Search..."
              onChange={(e) => setInput(e.target.value)}
            />
          </form>
        </div>
        <div className="relative">
          <span className="absolute -top-3 right-0 text-blue-800 font-semibold">
            {items.length}
          </span>
          <FaBagShopping className="text-4xl cursor-pointer text-blue-400" onClick={() => setOpenCart(true)} />
        </div>
      </nav>





      {/* Overlay */}
      <div
        onClick={() => setOpenCart(false)}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          openCart ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      ></div>

      {/* Cart Sidebar */}
      <div
        className={`fixed top-0 right-0 h-screen w-[350px] bg-white shadow-2xl z-50 transition-all duration-500 ${
          openCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-2xl font-semibold">My Cart</h2>

          <RxCross2
            size={28}
            onClick={() => setOpenCart(false)}
            className="cursor-pointer"
          />
        </div>

        {/* Cart Items */}
        {/* <div className="p-5 space-y-4 overflow-y-auto h-[80vh]">
          <div className="flex items-center gap-4 border p-3 rounded-lg">
            <img
              src="https://picsum.photos/100"
              alt=""
              className="w-20 h-20 rounded-md object-cover"
            />

            <div>
              <h3 className="font-semibold">Burger Combo</h3>
              <p className="text-gray-500">₹299</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border p-3 rounded-lg">
            <img
              src="https://picsum.photos/101"
              alt=""
              className="w-20 h-20 rounded-md object-cover"
            />

            <div>
              <h3 className="font-semibold">Pizza</h3>
              <p className="text-gray-500">₹499</p>
            </div>
          </div>
        </div> */}
        {
          items.map(({name,price,image,id})=>(
            <div>
              <Card2 name={name} price={price} image={image} id={id} />

            </div>
            
          ))
        }

        {/* Footer */}
        <div className="absolute bottom-0 left-0 w-full p-5 border-t bg-white">
          <button className="w-full cursor-pointer bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg text-lg transition-all">
            Checkout
          </button>
        </div>
      </div>

    </header>
  );
};

export default Navbar;
