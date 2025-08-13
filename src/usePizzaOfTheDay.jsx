import { useState, useEffect, useDebugValue } from "react";

export const usePizzaOfTheDay = () => {
  const [pizzaofTheDay, setPizzaofTheDay] = useState(null);
    useDebugValue( pizzaofTheDay ? `${pizzaofTheDay.id} : ${pizzaofTheDay.name}` : "Loading ...")
  async function fetchPOTD() {
    const response = await fetch("/api/pizza-of-the-day");
    const jsonData = await response.json();
    setPizzaofTheDay(jsonData);
  }
  useEffect(() => {
    fetchPOTD();
  }, []);

  return pizzaofTheDay;
};
