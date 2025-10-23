import { useState } from "react";
import Search from "./components/Search";
import FoodList from "./components/FoodList";
import Header from "./components/Header";
import "./App.css";
import FoodView from "./components/FoodView";

function App() {
  const [foodList, setFoodList] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  return (
    <div className="App">
      <Header />
      <Search setFoodList={setFoodList} />
      <div className="container">
        <FoodList foodList={foodList} setSelectedFood={setSelectedFood} />
        <FoodView selectedFood={selectedFood} />
      </div>
    </div>
  );
}

export default App;
