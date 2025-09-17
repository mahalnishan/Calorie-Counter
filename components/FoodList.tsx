
import React from 'react';
import { FoodItemData } from '../types';
import FoodItem from './FoodItem';

interface FoodListProps {
  foodItems: FoodItemData[];
  onRemove: (id: string) => void;
}

const FoodList: React.FC<FoodListProps> = ({ foodItems, onRemove }) => {
  if (foodItems.length === 0) {
    return (
      <div className="text-center py-10 px-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
        <p className="text-gray-500">Your food list is empty.</p>
        <p className="text-gray-400 text-sm mt-1">Add an item above to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {foodItems.map((item) => (
        <FoodItem
          key={item.id}
          item={item}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};

export default FoodList;
