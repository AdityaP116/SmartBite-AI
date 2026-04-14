export interface FoodItem {
  id: string;
  name: string;
  image: string;
  isHealthy: boolean;
  statusText: string;
  reason: string;
  suggestion?: {
    name: string;
    benefit: string;
  };
}

export const foodData: Record<string, FoodItem> = {
  burger: {
    id: "burger",
    name: "Burger",
    image: "/images/burger.png",
    isHealthy: false,
    statusText: "High Risk",
    reason: "High fat, low protein — may lead to energy crash",
    suggestion: {
      name: "Grilled Chicken Wrap",
      benefit: "Lower calories, higher nutrition, better for sustained energy",
    },
  },
  pizza: {
    id: "pizza",
    name: "Pizza",
    image: "/images/pizza.png",
    isHealthy: false,
    statusText: "High Risk",
    reason: "High calories, low nutritional value",
    suggestion: {
      name: "Veggie Thin Crust",
      benefit: "Lower calories, more fiber, better for digestion",
    },
  },
  fries: {
    id: "fries",
    name: "Fries",
    image: "/images/fries.png",
    isHealthy: false,
    statusText: "High Risk",
    reason: "Highly processed and high in unhealthy fats",
    suggestion: {
      name: "Roasted Potatoes",
      benefit: "Less fat, more potassium, more natural preparation",
    },
  },
  salad: {
    id: "salad",
    name: "Salad",
    image: "/images/salad.png",
    isHealthy: true,
    statusText: "Healthy",
    reason: "Nutrient-rich and balanced — great for your goals",
  },
  chicken: {
    id: "chicken",
    name: "Grilled Chicken",
    image: "/images/chicken.png",
    isHealthy: true,
    statusText: "Healthy",
    reason: "Nutrient-rich and balanced — great for your goals",
  },
};

export const foodList = Object.values(foodData);
