import { RestaurantConfig } from "./types";

export const chipotle: RestaurantConfig = {
  slug: "chipotle",
  name: "Chipotle",
  description: "Build your own burrito bowl",
  steps: [
    {
      id: "base",
      title: "Choose Your Base",
      description: "Pick one base for your bowl",
      selectionMode: "single",
      items: [
        {
          id: "white-rice",
          name: "White Rice",
          macros: { calories: 170, protein: 3, carbs: 36, fat: 1 },
        },
        {
          id: "brown-rice",
          name: "Brown Rice",
          macros: { calories: 160, protein: 3, carbs: 34, fat: 1 },
        },
        {
          id: "cauliflower-rice",
          name: "Cauliflower Rice",
          macros: { calories: 40, protein: 2, carbs: 4, fat: 2 },
        },
      ],
    },
    {
      id: "protein",
      title: "Choose Your Protein",
      description: "Pick one protein",
      selectionMode: "single",
      items: [
        {
          id: "chicken",
          name: "Chicken",
          macros: { calories: 180, protein: 32, carbs: 0, fat: 3.5 },
        },
        {
          id: "steak",
          name: "Steak",
          macros: { calories: 150, protein: 21, carbs: 1, fat: 6 },
        },
        {
          id: "barbacoa",
          name: "Barbacoa",
          macros: { calories: 170, protein: 24, carbs: 2, fat: 7 },
        },
        {
          id: "carnitas",
          name: "Carnitas",
          macros: { calories: 210, protein: 23, carbs: 0, fat: 12 },
        },
        {
          id: "sofritas",
          name: "Sofritas",
          macros: { calories: 150, protein: 8, carbs: 9, fat: 10 },
        },
      ],
    },
    {
      id: "beans",
      title: "Add Beans",
      description: "Pick one or more (optional)",
      selectionMode: "multiple",
      items: [
        {
          id: "black-beans",
          name: "Black Beans",
          macros: { calories: 130, protein: 8, carbs: 22, fat: 1 },
        },
        {
          id: "pinto-beans",
          name: "Pinto Beans",
          macros: { calories: 130, protein: 8, carbs: 22, fat: 1 },
        },
      ],
    },
    {
      id: "toppings",
      title: "Add Toppings",
      description: "Pick as many as you like",
      selectionMode: "multiple",
      items: [
        {
          id: "fajita-veggies",
          name: "Fajita Veggies",
          macros: { calories: 20, protein: 1, carbs: 4, fat: 0 },
        },
        {
          id: "lettuce",
          name: "Romaine Lettuce",
          macros: { calories: 5, protein: 0, carbs: 1, fat: 0 },
        },
        {
          id: "fresh-tomato-salsa",
          name: "Fresh Tomato Salsa",
          macros: { calories: 25, protein: 0, carbs: 4, fat: 1 },
        },
        {
          id: "roasted-chili-corn-salsa",
          name: "Roasted Chili-Corn Salsa",
          macros: { calories: 80, protein: 1, carbs: 15, fat: 1 },
        },
        {
          id: "tomatillo-green-chili-salsa",
          name: "Tomatillo Green-Chili Salsa",
          macros: { calories: 15, protein: 0, carbs: 3, fat: 0 },
        },
        {
          id: "tomatillo-red-chili-salsa",
          name: "Tomatillo Red-Chili Salsa",
          macros: { calories: 30, protein: 1, carbs: 4, fat: 1 },
        },
        {
          id: "honey-vinaigrette",
          name: "Honey Vinaigrette",
          macros: { calories: 220, protein: 0, carbs: 14, fat: 18 },
        },
        {
          id: "cheese",
          name: "Cheese",
          macros: { calories: 110, protein: 6, carbs: 1, fat: 9 },
        },
        {
          id: "queso-blanco",
          name: "Queso Blanco",
          macros: { calories: 120, protein: 5, carbs: 3, fat: 9 },
        },
        {
          id: "sour-cream",
          name: "Sour Cream",
          macros: { calories: 110, protein: 2, carbs: 2, fat: 9 },
        },
        {
          id: "guacamole",
          name: "Guacamole",
          macros: { calories: 230, protein: 2, carbs: 8, fat: 22 },
        },
      ],
    },
  ],
};
