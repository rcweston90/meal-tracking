import { RestaurantConfig } from "./types";

export const naya: RestaurantConfig = {
  slug: "naya",
  name: "Naya",
  description: "Build your own Mediterranean bowl",
  steps: [
    {
      id: "base",
      title: "Choose Your Base",
      description: "Pick one base for your bowl",
      selectionMode: "single",
      items: [
        {
          id: "vermicelli-rice",
          name: "Vermicelli Rice",
          macros: { calories: 230, protein: 5, carbs: 45, fat: 3 },
        },
        {
          id: "quinoa",
          name: "Quinoa",
          macros: { calories: 210, protein: 8, carbs: 36, fat: 4 },
        },
        {
          id: "brown-rice-lentils",
          name: "Brown Rice & Lentils",
          macros: { calories: 450, protein: 15, carbs: 78, fat: 8 },
        },
        {
          id: "romaine",
          name: "Romaine",
          macros: { calories: 15, protein: 1, carbs: 2, fat: 0 },
        },
        {
          id: "seasonal-greens",
          name: "Seasonal Greens",
          macros: { calories: 35, protein: 2, carbs: 5, fat: 1 },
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
          id: "chicken-shawarma",
          name: "Chicken Shawarma",
          macros: { calories: 190, protein: 23, carbs: 3, fat: 9 },
        },
        {
          id: "beef-shawarma",
          name: "Beef Shawarma",
          macros: { calories: 190, protein: 30, carbs: 2, fat: 6 },
        },
        {
          id: "chicken-taouk",
          name: "Chicken Taouk",
          macros: { calories: 150, protein: 20, carbs: 2, fat: 7 },
        },
        {
          id: "kafta-lamb",
          name: "Kafta Lamb",
          macros: { calories: 270, protein: 18, carbs: 4, fat: 20 },
        },
        {
          id: "falafel",
          name: "Falafel",
          macros: { calories: 220, protein: 12, carbs: 22, fat: 10 },
        },
      ],
    },
    {
      id: "spreads",
      title: "Add Spreads",
      description: "Pick as many as you like",
      selectionMode: "multiple",
      items: [
        {
          id: "hummus",
          name: "Hummus",
          macros: { calories: 140, protein: 5, carbs: 12, fat: 8 },
        },
        {
          id: "baba-ghannouj",
          name: "Baba Ghannouj",
          macros: { calories: 70, protein: 2, carbs: 4, fat: 5 },
        },
        {
          id: "lemon-tahini",
          name: "Lemon Tahini",
          macros: { calories: 70, protein: 2, carbs: 3, fat: 6 },
        },
        {
          id: "cucumber-yogurt",
          name: "Cucumber Yogurt",
          macros: { calories: 35, protein: 2, carbs: 3, fat: 2 },
        },
      ],
    },
    {
      id: "veggies",
      title: "Add Veggies",
      description: "Pick as many as you like",
      selectionMode: "multiple",
      items: [
        {
          id: "tomatoes-cucumbers",
          name: "Tomatoes & Cucumbers",
          macros: { calories: 15, protein: 1, carbs: 3, fat: 0 },
        },
        {
          id: "pickles",
          name: "Pickles",
          macros: { calories: 5, protein: 0, carbs: 1, fat: 0 },
        },
        {
          id: "red-onion",
          name: "Red Onion",
          macros: { calories: 10, protein: 0, carbs: 2, fat: 0 },
        },
        {
          id: "cabbage-slaw",
          name: "Cabbage Slaw",
          macros: { calories: 30, protein: 1, carbs: 5, fat: 1 },
        },
        {
          id: "feta-cheese",
          name: "Feta Cheese",
          macros: { calories: 100, protein: 5, carbs: 1, fat: 8 },
        },
      ],
    },
  ],
};
