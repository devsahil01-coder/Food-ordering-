import React from "react";
import { LuLeafyGreen } from "react-icons/lu";
import { food_items } from "../Food";
import { TbMeat } from "react-icons/tb";
import { useDispatch } from "react-redux";
import { AddItem } from "../redux/CartSlice";

const Card = ({cat}) => {
  const dispatch = useDispatch()
  return (
    <div className="max-w-[1400px] mx-auto  px-5 py-10">
      {/* Cards */}
      <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 place-items-center">
        
        {cat.map(({food_image,food_name,food_type,price,id}) => (
          <div
            key={id}
            className="w-full max-w-[280px] bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
          >
            
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={food_image}
                alt={food_name}
                className="w-full h-[220px] object-cover hover:scale-110 transition-all duration-500"
              />

              {/* Veg Icon */}
              <div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-lg">
               {food_type == "veg" ? <LuLeafyGreen className="text-blue-600 text-xl" /> : <TbMeat className="text-blue-600 text-xl" />} 
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              
              {/* Name + Price */}
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">
                  {food_name}
                </h2>

                <p className="text-blue-500 font-bold text-lg">
                  ₹{price}
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-500 text-[17px] font-bold mt-3 leading-relaxed">
                {food_type}

            

  </p>

              {/* Button */}
              <button onClick={()=>dispatch(AddItem({id:id,name:name,price:price,image:food_image,qty:1}))} className="w-full mt-5 bg-black text-white py-3 rounded-xl font-semibold hover:bg-blue-500 cursor-pointer transition-all duration-300">
               Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;