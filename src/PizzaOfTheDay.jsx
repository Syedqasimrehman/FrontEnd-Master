import { usePizzaOfTheDay } from "./usePizzaOfTheDay";

const intl = Intl.NumberFormat("en-Us", {
  style: "currency",
  currency: "PKR",
});
const PizzaOfTheDay = () => {
  const pizzaOfTheDay = usePizzaOfTheDay();
  if (!pizzaOfTheDay) {
    return <div>Loading ...</div>;
  }
  return (
    <div className="pizza-of-the-day">
      <h2>Pizza of the Day</h2>
      <div>
        <div className="pizza-of-the-day-info">
          <h3>{pizzaOfTheDay.name}</h3>
          <p>{pizzaOfTheDay.description}</p>
          <p className="pizza-of-teh-day-price">
             From: <span>{intl.format(pizzaOfTheDay.sizes.S *(282.84))}</span>
          </p>
        </div>
        <img
          src={pizzaOfTheDay.image}
          alt={pizzaOfTheDay.name}
          className="pizza-of-the-day-image"
        />
      </div>
    </div>
  );
};

export default PizzaOfTheDay;
