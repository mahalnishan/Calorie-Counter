import React, { useState, useCallback, useEffect } from 'react';
import { FoodItemData, FoodItemStatus } from './types';
import { getNutritionInfo } from './services/geminiService';
import Header from './components/Header';
import FoodInput from './components/FoodInput';
import FoodList from './components/FoodList';

const App: React.FC = () => {
  const [foodItems, setFoodItems] = useState<FoodItemData[]>([]);
  const [newFoodName, setNewFoodName] = useState<string>('');

  const handleAddFood = () => {
    const trimmedName = newFoodName.trim();
    if (trimmedName) {
      const newFood: FoodItemData = {
        id: Date.now().toString(),
        name: trimmedName,
        status: FoodItemStatus.IDLE,
      };
      setFoodItems(prevItems => [...prevItems, newFood]);
      setNewFoodName('');
    }
  };

  const handleCalculateNutrition = useCallback(async (id: string, name: string) => {
    setFoodItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, status: FoodItemStatus.LOADING } : item
      )
    );

    try {
      const nutritionInfo = await getNutritionInfo(name);
      setFoodItems(prevItems =>
        prevItems.map(item =>
          item.id === id
            ? { ...item, ...nutritionInfo, status: FoodItemStatus.SUCCESS }
            : item
        )
      );
    } catch (error) {
      console.error('Failed to get nutrition info:', error);
      setFoodItems(prevItems =>
        prevItems.map(item =>
          item.id === id
            ? { ...item, status: FoodItemStatus.ERROR }
            : item
        )
      );
    }
  }, []);

  useEffect(() => {
    const itemToProcess = foodItems.find(item => item.status === FoodItemStatus.IDLE);
    if (itemToProcess) {
      handleCalculateNutrition(itemToProcess.id, itemToProcess.name);
    }
  }, [foodItems, handleCalculateNutrition]);


  const handleRemoveFood = (id: string) => {
    setFoodItems(prevItems => prevItems.filter(item => item.id !== id));
  };
  
  const handleClearAll = () => {
    setFoodItems([]);
  };

  const dailyGoal = 2250;
  const totals = foodItems.reduce((acc, item) => {
      if (item.status === FoodItemStatus.SUCCESS) {
          acc.calories += item.calories || 0;
          acc.carbs += item.carbs || 0;
          acc.protein += item.protein || 0;
          acc.fat += item.fat || 0;
      }
      return acc;
  }, { calories: 0, carbs: 0, protein: 0, fat: 0 });

  const caloriePercentage = Math.min((totals.calories / dailyGoal) * 100, 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-100 to-purple-100 font-sans text-gray-800">
      <main className="container mx-auto px-4 py-8">
        <div className="w-full max-w-2xl mx-auto bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg p-6 md:p-8">
          <Header />
          <FoodInput
            newFoodName={newFoodName}
            setNewFoodName={setNewFoodName}
            onAddFood={handleAddFood}
          />
          <FoodList
            foodItems={foodItems}
            onRemove={handleRemoveFood}
          />
          {foodItems.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div>
                <div className="flex justify-between items-center mb-1">
                    <span className="text-lg font-bold text-gray-600">Total Calories</span>
                    <span className="text-lg font-bold text-green-600">{totals.calories} <span className="text-sm font-normal text-gray-500">/ {dailyGoal} kcal</span></span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div
                        className="bg-green-500 h-4 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${caloriePercentage}%` }}
                    ></div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                  <div>
                      <p className="text-sm text-gray-500">Carbs</p>
                      <p className="text-xl font-semibold text-blue-500">{totals.carbs}g</p>
                  </div>
                  <div>
                      <p className="text-sm text-gray-500">Protein</p>
                      <p className="text-xl font-semibold text-red-500">{totals.protein}g</p>
                  </div>
                  <div>
                      <p className="text-sm text-gray-500">Fat</p>
                      <p className="text-xl font-semibold text-yellow-500">{totals.fat}g</p>
                  </div>
              </div>
              
              <div className="mt-6 text-right">
                <button
                  onClick={handleClearAll}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75"
                >
                  Clear All
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
