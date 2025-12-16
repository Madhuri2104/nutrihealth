// healthyfyme-mock-api.js
// Expanded Mock API: 3000+ Items with heavy Indian Food focus
// Usage: node healthyfyme-mock-api.js

const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// --------------------------------------------------------
// 1. EXTENSIVE CATEGORY LIST
// --------------------------------------------------------
const categories = [
  'Indian Breakfast', 'South Indian', 'North Indian', 'Rotis & Parathas',
  'Dal & Lentils', 'Rice & Biryani', 'Sabzi (Veg)', 'Chicken Dishes',
  'Mutton & Meat', 'Fish & Seafood', 'Indian Sweets', 'Street Food/Chaat',
  'Snacks', 'Beverages', 'Dairy', 'Fruits', 'Salads', 'HealthyFyMe Specials',
  'Continental', 'Chinese', 'Pizza/Burger'
];

// --------------------------------------------------------
// 2. CORE DATABASE (including Pizza & Burgers added at bottom)
// --------------------------------------------------------
const indianMenu = [
  // --- Breakfast ---
  { name: 'Poha', calories: 270, protein: 4, carbs: 48, fat: 7, unit: 'plate', baseAmount: 1, category: 'Indian Breakfast' },
  { name: 'Upma', calories: 250, protein: 5, carbs: 40, fat: 8, unit: 'bowl', baseAmount: 1, category: 'Indian Breakfast' },
  { name: 'Aloo Paratha', calories: 290, protein: 6, carbs: 35, fat: 12, unit: 'piece', baseAmount: 1, category: 'Indian Breakfast' },
  { name: 'Gobi Paratha', calories: 270, protein: 6, carbs: 34, fat: 10, unit: 'piece', baseAmount: 1, category: 'Indian Breakfast' },
  { name: 'Paneer Paratha', calories: 320, protein: 12, carbs: 30, fat: 16, unit: 'piece', baseAmount: 1, category: 'Indian Breakfast' },
  { name: 'Methi Thepla', calories: 220, protein: 5, carbs: 28, fat: 9, unit: 'piece', baseAmount: 1, category: 'Indian Breakfast' },
  { name: 'Masala Dosa', calories: 350, protein: 6, carbs: 45, fat: 14, unit: 'piece', baseAmount: 1, category: 'South Indian' },
  { name: 'Plain Dosa', calories: 180, protein: 4, carbs: 32, fat: 4, unit: 'piece', baseAmount: 1, category: 'South Indian' },
  { name: 'Idli', calories: 39, protein: 2, carbs: 8, fat: 0.1, unit: 'piece', baseAmount: 1, category: 'South Indian' },

  // --- Breads ---
  { name: 'Roti (Chapati)', calories: 71, protein: 3, carbs: 15, fat: 0.4, unit: 'piece', baseAmount: 1, category: 'Rotis & Parathas' },
  { name: 'Butter Roti', calories: 95, protein: 3, carbs: 15, fat: 3.5, unit: 'piece', baseAmount: 1, category: 'Rotis & Parathas' },
  { name: 'Plain Naan', calories: 240, protein: 7, carbs: 40, fat: 5, unit: 'piece', baseAmount: 1, category: 'Rotis & Parathas' },

  // --- Rice ---
  { name: 'Plain Rice (Cooked)', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, unit: 'katori', baseAmount: 1, category: 'Rice & Biryani' },
  { name: 'Chicken Biryani', calories: 450, protein: 25, carbs: 55, fat: 14, unit: 'plate', baseAmount: 1, category: 'Rice & Biryani' },

  // --- Dal & Veg ---
  { name: 'Dal Tadka', calories: 210, protein: 10, carbs: 28, fat: 8, unit: 'bowl', baseAmount: 1, category: 'Dal & Lentils' },
  { name: 'Paneer Butter Masala', calories: 420, protein: 14, carbs: 20, fat: 32, unit: 'bowl', baseAmount: 1, category: 'Sabzi (Veg)' },

  // --- Non Veg ---
  { name: 'Butter Chicken', calories: 480, protein: 28, carbs: 12, fat: 35, unit: 'bowl', baseAmount: 1, category: 'Chicken Dishes' },

  // --- Snacks ---
  { name: 'Samosa', calories: 260, protein: 4, carbs: 28, fat: 14, unit: 'piece', baseAmount: 1, category: 'Street Food/Chaat' },

  // --- Fruits ---
  { name: 'Banana', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, unit: 'piece', baseAmount: 1, category: 'Fruits' },

  // --- Dairy ---
  { name: 'Paneer (Raw)', calories: 265, protein: 18, carbs: 3, fat: 20, unit: 'grams', baseAmount: 100, category: 'Dairy' },

  // --------------------------------------------------------
  // 🍕🍔 ADDED PIZZA & BURGER ITEMS (NEW)
  // --------------------------------------------------------
  {
    name: 'Margherita Pizza (Medium)',
    calories: 720, protein: 28, carbs: 90, fat: 28,
    unit: 'piece', baseAmount: 1, category: 'Pizza/Burger'
  },
  {
    name: 'Veggie Pizza (Medium)',
    calories: 780, protein: 30, carbs: 96, fat: 30,
    unit: 'piece', baseAmount: 1, category: 'Pizza/Burger'
  },
  {
    name: 'Chicken Pizza (Medium)',
    calories: 820, protein: 38, carbs: 92, fat: 32,
    unit: 'piece', baseAmount: 1, category: 'Pizza/Burger'
  },
  {
    name: 'Veg Burger',
    calories: 420, protein: 12, carbs: 48, fat: 18,
    unit: 'piece', baseAmount: 1, category: 'Pizza/Burger'
  },
  {
    name: 'Paneer Burger',
    calories: 460, protein: 16, carbs: 46, fat: 20,
    unit: 'piece', baseAmount: 1, category: 'Pizza/Burger'
  },
  {
    name: 'Chicken Burger',
    calories: 480, protein: 22, carbs: 45, fat: 20,
    unit: 'piece', baseAmount: 1, category: 'Pizza/Burger'
  },
];

// --------------------------------------------------------
// 3. GENERATION LOGIC (creates 3200 total items)
// --------------------------------------------------------
const modifiers = [
  'Large', 'Small', 'Spicy', 'Homemade', 'Restaurant Style', 'Butter',
  'Fried', 'Roasted', 'Masala', 'Plain', 'Special', 'Low Fat',
  'Double', 'Half', 'With Cheese', 'Without Oil', 'Jain', 'Dry'
];

let foods = [];
let id = 1;

function rand(min, max) {
  return Math.round(min + Math.random() * (max - min));
}

// Add base items
indianMenu.forEach(item => {
  foods.push({ id: id++, ...item });
});

// Add generated items
while (foods.length < 3200) {
  const base = indianMenu[rand(0, indianMenu.length - 1)];
  const mod = modifiers[rand(0, modifiers.length - 1)];
  const name = `${mod} ${base.name}`;

  let calMult = 1.0;
  if (['Large', 'Double', 'With Cheese', 'Butter', 'Fried'].includes(mod)) calMult = 1.4;
  if (['Small', 'Half', 'Low Fat', 'Without Oil', 'Plain'].includes(mod)) calMult = 0.7;

  const variance = 0.9 + Math.random() * 0.2;
  const finalMult = calMult * variance;

  foods.push({
    id: id++,
    name,
    calories: Math.round(base.calories * finalMult),
    protein: Math.round(base.protein * finalMult * 10) / 10,
    carbs: Math.round(base.carbs * finalMult * 10) / 10,
    fat: Math.round(base.fat * finalMult * 10) / 10,
    unit: base.unit,
    baseAmount: base.baseAmount,
    category: base.category,
  });
}

// --------------------------------------------------------
// 4. API ENDPOINTS
// --------------------------------------------------------
app.get('/api/foods', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();
  const page = Math.max(1, parseInt(req.query.page || '1'));
  const limit = Math.min(200, Math.max(10, parseInt(req.query.limit || '100')));

  let list = foods;

  if (q) {
    list = list.filter(f =>
      (f.name || '').toLowerCase().includes(q) ||
      (f.category || '').toLowerCase().includes(q)
    );
  }

  const total = list.length;
  const start = (page - 1) * limit;
  const end = start + limit;

  res.json({
    total,
    page,
    limit,
    items: list.slice(start, end),
  });
});

app.get('/api/foods/all', (req, res) => {
  res.json(foods);
});

app.get('/', (req, res) => {
  res.send(`HealthyFyMe Mock API Running. Total Database Size: ${foods.length} items.`);
});

// --------------------------------------------------------
// 5. START SERVER
// --------------------------------------------------------
app.listen(PORT, () => {
  console.log(`\n✅ HealthyFyMe Mock API running at http://localhost:${PORT}`);
  console.log(`🍲 Loaded ${foods.length} items`);
  console.log(`🔎 Try searching: http://localhost:${PORT}/api/foods?q=pizza`);
});
