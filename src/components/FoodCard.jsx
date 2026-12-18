function FoodCard({ name, price, emoji }) {
  return (
    <div className="food-card">
      <div className="food-emoji">{emoji}</div>
      <h3 className="food-name">{name}</h3>
      <p className="food-price">{price.toLocaleString('ru-RU')} so'm</p>
      <button className="food-btn">Savatga</button>
    </div>
  )
}

export default FoodCard
