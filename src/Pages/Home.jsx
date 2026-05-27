import React, { useContext, useState } from "react";
import Navbar from "../Components/Navbar";
import { Categories } from "../Category";
import Card from "../Components/Card";
import { food_items } from "../Food";
import FoodContext, { dataContext } from "../Context/FoodContext";
import { useSelector } from "react-redux";

const Home = () => {
 const {cat,setCat} = useContext(dataContext)

 
  const filterFood = (category)=>{
    console.log(category);
    
    if(category==="All"){
      setCat(food_items)
    }else{
    const filteredData =   food_items.filter((item)=>{
      return  item.food_category === category
      })
      console.log(filteredData);
      
      setCat(filteredData)
    }

  }
   let items = useSelector((state)=>state.cart)
  return (
    <div className="bg-slate-200 w-full h-full">
      <Navbar />
      <div className="max-w-[1400px] mx-auto  ">
        <div className="flex flex-wrap items-center  gap-10 justify-center w-full">
          
          {Categories.map((item) => (
            <div className="text-center space-y-1 ">
              <h2 className="text-4xl cursor-pointer md:text-5xl text-blue-400 hover:text-blue-500" onClick={()=>filterFood(item.name)} >
                {item.icon}
              </h2>
              <h2 onClick={()=>filterFood(item.name)} className="text-[18px] cursor-pointer">{item.name}</h2>
            </div>
          ))}
        </div>
      </div>
      <Card cat={cat}  />
    </div>
  );
};

export default Home;
