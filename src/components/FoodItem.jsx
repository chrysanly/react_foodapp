import React from "react";

function FoodItem({ food, setSelectedFood }) {
  const handleViewRecipe = () => {
    setSelectedFood(food);
  };
  return (
    <>
      <div className="foodItemContainer">
        <h3>{food.title}</h3>
        <img src={food.image} alt={food.title} />
        <button onClick={() => handleViewRecipe(food.id)} className="btn">
          View Recipe
        </button>
      </div>
    </>
  );
}

export default FoodItem;
