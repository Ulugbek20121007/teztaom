# TezTaom — taom yetkazib berish sayti

Sayt turi: taom yetkazib berish (fast food).

## 1. Sahifalar ro'yxati
1. Bosh sahifa
2. Menyu
3. Savat
4. Biz haqimizda / Aloqa

## 2. Bosh sahifaning bo'limlari
1. **Hero** — katta sarlavha, qisqa matn, "Menyuni ko'rish" tugmasi
2. **Menyu** — taom kartochkalari (nomi, narxi)
3. Qo'shimcha (keyin): Nega biz, Sharhlar, Footer

## 3. AI uchun aniq promptlar
Har bir prompt 3 qismdan iborat: **bo'lim + mazmun + ma'lumot**.

### Prompt 1 — Hero bo'limi
- **Bo'lim:** React + Vite loyihada alohida `Hero.jsx` komponenti (Hero bo'limi).
- **Mazmun:** apelsin rangli fon, katta sarlavha "TezTaom — issiq taom 30 daqiqada", bitta qisqa matn, "Menyuni ko'rish" tugmasi (`#menu` ga olib boradi).
- **Ma'lumot:** matnlar yuqoridagidek; stil `className` bilan, `class` emas.

### Prompt 2 — Menyu bo'limi
- **Bo'lim:** `Menu.jsx` va alohida `FoodCard.jsx` komponentlari (Menyu bo'limi).
- **Mazmun:** 8 ta bir xil kartochka; kartochka bir marta yoziladi, `foods.map(...)` bilan chiziladi, har birida `key`.
- **Ma'lumot:** `App.jsx`da `foods` massivi (8 ta): Burger 28000, Pitsa 65000, Lavash 30000, Hot-dog 15000, Kartoshka fri 12000, Osh 40000, Shashlik 18000, Cola 8000. `FoodCard` props orqali `name`, `price`, `emoji` oladi.

## 4. Tuzatuvchi prompt (AI narxni unutganda)
> FoodCard'da narx ko'rinmayapti. `FoodCard.jsx`ga `price` propsini qo'sh va nomining tagida "28 000 so'm" ko'rinishida chiqar. Boshqa kodga tegma. `Menu.jsx`da `price={food.price}` uzatilganini tekshir.

## Ishga tushirish
```
npm install
npm run dev
```
