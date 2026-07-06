/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from "react";
import { getExercises, getPlans, getNutrition } from "../services/authService";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [exercises, setExercises] = useState([]);
  const [plans, setPlans] = useState([]);
  const [nutrition, setNutrition] = useState([]);
  const [loading, setLoading] = useState(true);

  // Runs once when the app first loads.
  // Promise.all fires all 3 requests at the same time instead of
  // waiting for each one to finish before starting the next.
  useEffect(() => {
    async function fetchAllData() {
      try {
        const [exercisesRes, plansRes, nutritionRes] = await Promise.all([
          getExercises(),
          getPlans(),
          getNutrition(),
        ]);

        if (exercisesRes.data.success)
          setExercises(exercisesRes.data.exercises);
        if (plansRes.data.success) setPlans(plansRes.data.plans);
        if (nutritionRes.data.success)
          setNutrition(nutritionRes.data.nutrition);
      } catch (error) {
        console.error("Failed to load app data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAllData();
  }, []);

  return (
    <DataContext.Provider value={{ exercises, plans, nutrition, loading }}>
      {children}
    </DataContext.Provider>
  );
};
