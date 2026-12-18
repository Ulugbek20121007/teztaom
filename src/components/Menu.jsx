import FoodCard from './FoodCard.jsx'

function Menu({ foods }) {
  return (
    <section className="menu" id="menu">
      <h2 className="menu-title">Menyu</h2>
      <div className="food-grid">
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            name={food.name}
            price={food.price}
            emoji={food.emoji}
          />
        ))}
      </div>
    </section>
  )
}

export default Menu
