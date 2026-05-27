import React, { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { RemoveItem } from "../redux/CartSlice";

const Card2 = ({ image, name, price, id }) => {
  console.log(id);

  const [quantity, setQuantity] = useState(1);

  const increaseQty = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };
  const dispatch = useDispatch();
  return (
    <div>
      <div className="flex items-center justify-between gap-4 border p-4 rounded-xl shadow-sm mt-2  bg-white">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          <img
            src={image}
            alt={name}
            className="w-20 h-20 object-cover rounded-lg"
          />

          <div>
            <h2 className="text-lg font-semibold">{name}</h2>
            <p className="text-blue-500 font-medium">₹{price * quantity}</p>

            {/* Quantity Buttons */}
            <div className="flex items-center gap-3 mt-2">
              <button
                onClick={decreaseQty}
                className="bg-gray-200 px-3 py-1 rounded-md text-lg"
              >
                -
              </button>

              <span className="text-lg font-semibold">{quantity}</span>

              <button
                onClick={increaseQty}
                className="bg-blue-500 text-white px-3 py-1 rounded-md"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Delete Icon */}
        <FaTrash
          onClick={() => dispatch(RemoveItem(id))}
          className="text-red-500 cursor-pointer text-xl hover:scale-110 transition-all"
        />
      </div>
    </div>
  );
};

export default Card2;
