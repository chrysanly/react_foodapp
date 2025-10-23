import React from "react";
import FoodItem from "./FoodItem";

function FoodList({ foodList, setSelectedFood }) {
  return (
    <ul>
      {foodList.map((food) => (
        <FoodItem key={food.id} food={food} setSelectedFood={setSelectedFood} />
      ))}
    </ul>
  );
}

export default FoodList;
