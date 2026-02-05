# 📱 Pokédex Dashboard

A modern Pokédex web application built with Next.js, React, Zustand, and Tailwind CSS.  
This app fetches Pokémon data from PokeAPI and displays it in an interactive dashboard with search, animations, and expandable cards.

---

## 🚀 Features

- Fetch all Pokémon from PokeAPI
- Display Pokémon in a table
- Render sprites as images (not URLs)
- Expandable Pokédex-style detail cards
- Smooth animations using Framer Motion
- Real-time search by name and type
- Dark theme UI
- Global state management with Zustand
- Optimized performance with batching

---

## 🛠 Tech Stack

- Next.js (App Router)
- React (TypeScript)
- Tailwind CSS
- Zustand
- Framer Motion
- PokeAPI

---

## 📂 Project Structure

```
src/
├── app/
│   └── page.tsx
├── components/
│   ├── FetchButton.tsx
│   ├── PokemonTable.tsx
│   └── PokemonCard.tsx
├── store/
│   └── pokemonStore.ts
├── types/
│   └── pokemon.ts
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/abdullahjawed01/pokedex-dashboard.git
cd pokedex-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Open in browser:

```
http://localhost:3000
```

---

## 🏗 Build for Production

```bash
npm run build
npm start
```

---

## 📡 API

This project uses:

https://pokeapi.co/api/v2/pokemon

Data includes:
- Name
- Sprite
- Type
- Stats
- Height
- Weight

---

## 🔍 Search

- Search by Pokémon name
- Search by Pokémon type
- Instant filtering without reload

---

## 🎨 UI Design

- Dark dashboard theme
- Responsive layout
- Highlighted headers
- Hover effects
- Animated cards
- Clean typography

---

## ⚡ Performance

- Batched API requests
- Client-side filtering
- Zustand store optimization
- Prevents unnecessary re-renders
- Sprite fallback handling

---

## 🧪 Error Handling

- Prevents duplicate fetch
- Handles null sprites
- Displays fallback images
- Network error handling

---

## 🔮 Future Improvements

- Sorting by stats
- Advanced filters
- Favorites feature
- Offline support
- Pagination / Infinite scroll
- Export to CSV

---

## 👨‍💻 Author

Abdullah Jawed
Full stack  Developer  

GitHub: https://github.com/abdullahjawed01 
 




## 🙏 Acknowledgements

- PokeAPI
- Next.js Team
- React Community
- Tailwind CSS
- Framer Motion
