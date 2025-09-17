import React from 'react';
import { FoodItemData, FoodItemStatus } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface FoodItemProps {
  item: FoodItemData;
  onRemove: (id: string) => void;
}

const FoodItem: React.FC<FoodItemProps> = ({ item, onRemove }) => {
  return (
    <div className="flex items-center justify-between p-3 bg-white/80 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
      <div className="flex-grow pr-4">
        <p className="text-gray-800 font-medium">{item.name}</p>
        {item.status === FoodItemStatus.SUCCESS && (
           <div className="mt-1 flex items-center gap-x-4 gap-y-1 text-sm text-gray-500 flex-wrap">
              <span><span className="font-medium text-blue-500">Carbs:</span> {item.carbs}g</span>
              <span><span className="font-medium text-red-500">Protein:</span> {item.protein}g</span>
              <span><span className="font-medium text-yellow-500">Fat:</span> {item.fat}g</span>
            </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="w-32 text-right">
          {item.status === FoodItemStatus.IDLE || item.status === FoodItemStatus.LOADING ? (
            <div className="flex items-center justify-end text-gray-500">
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Calculating...</span>
            </div>
          ) : item.status === FoodItemStatus.SUCCESS ? (
             <span className="font-semibold text-lg text-green-600">{item.calories} kcal</span>
          ) : item.status === FoodItemStatus.ERROR ? (
             <span className="font-semibold text-red-500">Error</span>
          ) : null}
        </div>
        <button
          onClick={() => onRemove(item.id)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-red-300"
          aria-label="Remove item"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default FoodItem;
