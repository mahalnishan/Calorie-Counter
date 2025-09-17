
import React from 'react';
import { PlusIcon } from './icons/PlusIcon';

interface FoodInputProps {
  newFoodName: string;
  setNewFoodName: (name: string) => void;
  onAddFood: () => void;
}

const FoodInput: React.FC<FoodInputProps> = ({ newFoodName, setNewFoodName, onAddFood }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onAddFood();
    }
  };

  return (
    <div className="flex items-center gap-2 mb-6">
      <input
        type="text"
        value={newFoodName}
        onChange={(e) => setNewFoodName(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="e.g., A slice of cheese pizza"
        className="flex-grow w-full px-4 py-3 bg-white/50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-shadow"
      />
      <button
        onClick={onAddFood}
        className="flex-shrink-0 p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 disabled:bg-gray-400 disabled:cursor-not-allowed"
        disabled={!newFoodName.trim()}
      >
        <PlusIcon className="w-6 h-6" />
      </button>
    </div>
  );
};

export default FoodInput;
