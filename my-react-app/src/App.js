import React from 'react';
import ProfileCard from './ProfileCard';
import CardList from './components/CardList/CardList';
import './App.css';

const cardsData = [
  {
    id: 1,
    title: "Лісова прогулянка",
    description: "Затишний лісовий пейзаж для відпочинку на природі.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Місто вночі",
    description: "Нічне місто з яскравими вогнями та неймовірною атмосферою.",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Гірський пейзаж",
    description: "Краєвид величних гір під яскравим сонячним небом.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Морський берег",
    description: "Спокійний пляж із чистою водою та м'яким піском.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    title: "Захід сонця",
    description: "Романтичний захід сонця, що фарбує небо у дивовижні кольори.",
    image: "https://images.unsplash.com/photo-1444090542259-0af8fa96557e?w=400&h=300&fit=crop"
  }
];

function App() {
  return (
    // Використовуємо класи Tailwind для фону та відступів всієї сторінки
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      
      {/* Секція Лабораторної №15: Картка профілю */}
      <header className="mb-16">
        <h1 className="text-center text-3xl font-extrabold text-gray-900 mb-8 uppercase tracking-widest">
          Мій Профіль
        </h1>
        <ProfileCard />
      </header>

      <hr className="border-t-2 border-gray-300 w-1/2 mx-auto mb-16" />

      {/* Секція Лабораторної №12: Галерея */}
      <main>
        <h2 className="text-center text-4xl font-bold text-gray-800 mb-10">
          Галерея карток
        </h2>
        
        {/* Контейнер для списку карток зі стилями Tailwind */}
        <div className="container mx-auto">
          <CardList cards={cardsData} />
        </div>
      </main>

      <footer className="mt-20 text-center text-gray-500 text-sm">
        © 2026 Ярослав Черненко | НУБіП | КН-24002б
      </footer>
    </div>
  );
}

export default App;