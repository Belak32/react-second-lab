import React from 'react';

const ProfileCard = () => {
  return (
    <div className="flex justify-center items-center py-10 bg-gray-50">
      <div className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
        {/* Фото */}
        <img 
          className="w-full h-48 object-cover" 
          src="https://picsum.photos/id/1025/400/250" 
          alt="Profile" 
        />
        
        <div className="p-6 text-center">
          {/* Ім'я */}
          <h2 className="text-2xl font-bold text-gray-800">Ярослав Черненко</h2>
          
          {/* Опис */}
          <p className="text-sm font-medium text-blue-600 mb-2 italic">Студент КН-24002б</p>
          <p className="text-gray-600">
            Вивчаю розробку інтерфейсів на React. Ця картка стилізована за допомогою Tailwind CSS в межах 15-ї лабораторної роботи.
          </p>
          
          {/* Кнопка */}
          <button className="mt-5 w-full bg-black text-white font-semibold py-2 rounded-lg hover:bg-gray-800 transition duration-200">
            Переглянути профіль
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;