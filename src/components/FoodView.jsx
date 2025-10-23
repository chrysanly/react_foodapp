import { useEffect, useState } from "react";

function FoodView({ selectedFood }) {
  if (!selectedFood) {
    return;
  }
  const URL = `https://api.spoonacular.com/recipes/${selectedFood.id}/information`;
  const API_KEY = "a6b11b013a464656b3c1fbf9168c3d76";

  const fetchSelectedFoodDetails = async () => {
    try {
      const response = await fetch(`${URL}?apiKey=${API_KEY}`);
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error("Error fetching selected food details:", error);
    }
  };

  useEffect(() => {
    fetchSelectedFoodDetails();
  }, []);

  return (
    <div className="food-view">
      {selectedFood ? <h1>{selectedFood.title}</h1> : "No food selected"}
    </div>
  );
}

export default FoodView;
