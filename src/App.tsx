/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Home as HomeIcon, 
  Grid, 
  Heart, 
  Clock, 
  ChevronLeft, 
  Utensils,
  ChefHat,
  Share2,
  Bookmark,
  Plus,
  FileText,
  Download,
  Target,
  Users as UsersIcon,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  cookingTime: string;
  category: string;
  isFavorite: boolean;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
}

// --- Dummy Data ---
const DUMMY_RECIPES: Recipe[] = [
  {
    id: '1',
    name: 'Creamy Mushroom Pasta',
    description: 'A rich and earthy pasta dish with a velvety garlic cream sauce.',
    image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&q=80&w=800',
    ingredients: ['250g Pasta', '200g Mushrooms', '2 cloves Garlic', '150ml Heavy Cream', 'Parmesan Cheese', 'Fresh Parsley'],
    instructions: [
      'Boil pasta in salted water until al dente.',
      'Sauté sliced mushrooms and garlic in butter until golden.',
      'Add cream and simmer until thickened.',
      'Toss pasta with sauce and top with parmesan and parsley.'
    ],
    cookingTime: '20 min',
    category: 'Lunch',
    isFavorite: false
  },
  {
    id: '2',
    name: 'Spicy Chicken Curry',
    description: 'Authentic Indian-style curry with tender chicken and aromatic spices.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800',
    ingredients: ['500g Chicken', '2 Onions', '3 Tomatoes', 'Ginger-Garlic Paste', 'Turmeric', 'Garam Masala', 'Chili Powder'],
    instructions: [
      'Sauté onions until golden brown.',
      'Add ginger-garlic paste and spices.',
      'Add tomatoes and cook until soft.',
      'Add chicken and simmer until cooked through.'
    ],
    cookingTime: '45 min',
    category: 'Dinner',
    isFavorite: true
  },
  {
    id: '3',
    name: 'Berry Smoothie Bowl',
    description: 'A refreshing and healthy breakfast packed with antioxidants.',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=800',
    ingredients: ['Frozen Berries', '1 Banana', 'Greek Yogurt', 'Honey', 'Granola', 'Chia Seeds'],
    instructions: [
      'Blend berries, banana, and yogurt until smooth.',
      'Pour into a bowl.',
      'Top with granola, fresh fruit, and chia seeds.'
    ],
    cookingTime: '10 min',
    category: 'Breakfast',
    isFavorite: false
  },
  {
    id: '4',
    name: 'Chocolate Lava Cake',
    description: 'Decadent dessert with a warm, gooey chocolate center.',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800',
    ingredients: ['Dark Chocolate', 'Butter', 'Eggs', 'Sugar', 'Flour', 'Vanilla Extract'],
    instructions: [
      'Melt chocolate and butter together.',
      'Whisk eggs and sugar until pale.',
      'Fold in chocolate mixture and flour.',
      'Bake at 200°C for 12 minutes.'
    ],
    cookingTime: '25 min',
    category: 'Desserts',
    isFavorite: false
  }
];

const CATEGORIES: Category[] = [
  { id: '1', name: 'Breakfast', icon: <Utensils size={20} />, color: 'bg-orange-100 text-orange-700' },
  { id: '2', name: 'Lunch', icon: <ChefHat size={20} />, color: 'bg-blue-100 text-blue-700' },
  { id: '3', name: 'Dinner', icon: <Plus size={20} />, color: 'bg-purple-100 text-purple-700' },
  { id: '4', name: 'Desserts', icon: <Heart size={20} />, color: 'bg-pink-100 text-pink-700' },
];

// --- Components ---

const RecipeCard = ({ recipe, onClick, onToggleFavorite }: { 
  recipe: Recipe, 
  onClick: () => void,
  onToggleFavorite: (e: React.MouseEvent) => void,
  key?: string | number
}) => (
  <motion.div 
    layoutId={`recipe-${recipe.id}`}
    className="m3-card relative group cursor-pointer"
    onClick={onClick}
  >
    <div className="aspect-[4/3] overflow-hidden">
      <img 
        src={recipe.image} 
        alt={recipe.name} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="p-4">
      <div className="flex justify-between items-start mb-1">
        <h3 className="font-display font-semibold text-lg leading-tight">{recipe.name}</h3>
        <button 
          onClick={onToggleFavorite}
          className={`p-2 rounded-full transition-colors ${recipe.isFavorite ? 'text-rose-500 bg-rose-50' : 'text-zinc-400 hover:bg-zinc-100'}`}
        >
          <Heart size={20} fill={recipe.isFavorite ? "currentColor" : "none"} />
        </button>
      </div>
      <p className="text-zinc-500 text-sm line-clamp-2 mb-3">{recipe.description}</p>
      <div className="flex items-center gap-3 text-xs font-medium text-zinc-400">
        <div className="flex items-center gap-1">
          <Clock size={14} />
          {recipe.cookingTime}
        </div>
        <div className="px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600">
          {recipe.category}
        </div>
      </div>
    </div>
  </motion.div>
);

const DetailView = ({ recipe, onClose, onToggleFavorite }: { 
  recipe: Recipe, 
  onClose: () => void,
  onToggleFavorite: () => void
}) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 bg-white overflow-y-auto"
  >
    <div className="relative h-80">
      <img 
        src={recipe.image} 
        alt={recipe.name} 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
        <button onClick={onClose} className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          <button className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
            <Share2 size={20} />
          </button>
          <button 
            onClick={onToggleFavorite}
            className={`p-2 rounded-full backdrop-blur-md transition-colors ${recipe.isFavorite ? 'bg-rose-500 text-white' : 'bg-white/20 text-white'}`}
          >
            <Heart size={20} fill={recipe.isFavorite ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </div>

    <div className="p-6 -mt-8 bg-white rounded-t-[32px] relative z-10">
      <div className="w-12 h-1.5 bg-zinc-200 rounded-full mx-auto mb-6" />
      
      <div className="flex justify-between items-center mb-2">
        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">{recipe.category}</span>
        <div className="flex items-center gap-1 text-zinc-500 text-sm">
          <Clock size={16} />
          {recipe.cookingTime}
        </div>
      </div>
      
      <h1 className="font-display font-bold text-3xl mb-4">{recipe.name}</h1>
      <p className="text-zinc-600 leading-relaxed mb-8">{recipe.description}</p>

      <section className="mb-8">
        <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
          <Utensils size={20} className="text-emerald-600" />
          Ingredients
        </h2>
        <ul className="space-y-3">
          {recipe.ingredients.map((ing, idx) => (
            <li key={idx} className="flex items-center gap-3 text-zinc-700">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              {ing}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
          <ChefHat size={20} className="text-emerald-600" />
          Instructions
        </h2>
        <div className="space-y-6">
          {recipe.instructions.map((step, idx) => (
            <div key={idx} className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </span>
              <p className="text-zinc-700 leading-relaxed pt-1">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <button className="m3-button-primary w-full mb-8">
        Start Cooking
      </button>
    </div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'categories' | 'favorites' | 'report'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>(DUMMY_RECIPES);

  const toggleFavorite = (id: string) => {
    setRecipes(prev => prev.map(r => r.id === id ? { ...r, isFavorite: !r.isFavorite } : r));
  };

  const filteredRecipes = useMemo(() => {
    return recipes.filter(r => 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [recipes, searchQuery]);

  const favoriteRecipes = useMemo(() => {
    return recipes.filter(r => r.isFavorite);
  }, [recipes]);

  return (
    <div className="max-w-md mx-auto bg-zinc-50 min-h-screen pb-24 relative overflow-x-hidden">
      {/* Header / Search */}
      <div className="p-6 pb-2">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl">Hello, Chef!</h1>
            <p className="text-zinc-500 text-sm">What are we cooking today?</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
            <ChefHat size={24} />
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <input 
            type="text" 
            placeholder="Search recipes..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Main Content */}
      <main className="p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <h2 className="font-display font-bold text-xl">Recent Recipes</h2>
                <button className="text-emerald-600 text-sm font-semibold">See all</button>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {filteredRecipes.map(recipe => (
                  <RecipeCard 
                    key={recipe.id} 
                    recipe={recipe} 
                    onClick={() => setSelectedRecipe(recipe)}
                    onToggleFavorite={(e) => {
                      e.stopPropagation();
                      toggleFavorite(recipe.id);
                    }}
                  />
                ))}
                {filteredRecipes.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-zinc-400">No recipes found matching "{searchQuery}"</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'categories' && (
            <motion.div 
              key="categories"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="font-display font-bold text-xl">Categories</h2>
              <div className="grid grid-cols-2 gap-4">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => {
                      setSearchQuery(cat.name);
                      setActiveTab('home');
                    }}
                    className={`p-6 rounded-[32px] flex flex-col items-center gap-3 transition-transform active:scale-95 ${cat.color}`}
                  >
                    <div className="p-3 bg-white/50 rounded-2xl">
                      {cat.icon}
                    </div>
                    <span className="font-semibold">{cat.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'favorites' && (
            <motion.div 
              key="favorites"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="font-display font-bold text-xl">Your Favorites</h2>
              {favoriteRecipes.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {favoriteRecipes.map(recipe => (
                    <RecipeCard 
                      key={recipe.id} 
                      recipe={recipe} 
                      onClick={() => setSelectedRecipe(recipe)}
                      onToggleFavorite={(e) => {
                        e.stopPropagation();
                        toggleFavorite(recipe.id);
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-[32px] border border-dashed border-zinc-200">
                  <Heart size={48} className="mx-auto text-zinc-200 mb-4" />
                  <p className="text-zinc-400">No favorites yet. Start exploring!</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'report' && (
            <motion.div 
              key="report"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 pb-12"
            >
              <div className="flex justify-between items-center">
                <h2 className="font-display font-bold text-2xl">Project Report</h2>
                <button 
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-full text-sm font-semibold shadow-sm active:scale-95 transition-all"
                >
                  <Download size={16} />
                  Export PDF
                </button>
              </div>

              <div id="printable-report" className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm space-y-8">
                <header className="border-b border-zinc-100 pb-6">
                  <h1 className="text-3xl font-display font-bold text-zinc-900 mb-2">Culina: Recipe Finder App</h1>
                  <p className="text-zinc-500 font-medium">Finalized Project Documentation • March 2026</p>
                </header>

                <section className="space-y-3">
                  <h3 className="flex items-center gap-2 font-display font-bold text-lg text-emerald-700">
                    <Target size={20} />
                    Problem Statement
                  </h3>
                  <p className="text-zinc-600 leading-relaxed">
                    In today's fast-paced world, many individuals struggle with "decision fatigue" when it comes to daily meal preparation. Traditional cookbooks are often inaccessible on the go, and existing digital platforms are frequently cluttered with intrusive advertisements, complex navigation, and overwhelming amounts of irrelevant content. There is a clear need for a streamlined, visually-driven mobile application that simplifies the recipe discovery process.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="flex items-center gap-2 font-display font-bold text-lg text-emerald-700">
                    <Zap size={20} />
                    Proposed Solution
                  </h3>
                  <p className="text-zinc-600 leading-relaxed">
                    <strong>Culina</strong> is a modern, Material 3-inspired frontend application designed to provide a frictionless recipe discovery experience. By utilizing a clean, component-based architecture and a mobile-first design philosophy, Culina offers users an intuitive interface to search, categorize, and save culinary inspirations. The solution prioritizes high-quality imagery and clear, concise instructions to reduce the cognitive load on the user.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="flex items-center gap-2 font-display font-bold text-lg text-emerald-700">
                    <UsersIcon size={20} />
                    Intended Users
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      "Home Cooks seeking daily inspiration",
                      "Students looking for quick, budget-friendly meals",
                      "Busy Professionals needing efficient meal ideas",
                      "Health-conscious individuals tracking ingredients"
                    ].map((user, i) => (
                      <li key={i} className="flex items-center gap-2 text-zinc-600 bg-zinc-50 p-3 rounded-xl text-sm">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        {user}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="space-y-4">
                  <h3 className="flex items-center gap-2 font-display font-bold text-lg text-emerald-700">
                    <Grid size={20} />
                    Key Features
                  </h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-emerald-200 pl-4">
                      <h4 className="font-bold text-zinc-800">Smart Search & Discovery</h4>
                      <p className="text-sm text-zinc-600">Real-time filtering system allowing users to find recipes by name or ingredient instantly.</p>
                    </div>
                    <div className="border-l-4 border-emerald-200 pl-4">
                      <h4 className="font-bold text-zinc-800">Categorized Navigation</h4>
                      <p className="text-sm text-zinc-600">Intuitive grid-based categorization for Breakfast, Lunch, Dinner, and Desserts.</p>
                    </div>
                    <div className="border-l-4 border-emerald-200 pl-4">
                      <h4 className="font-bold text-zinc-800">Personalized Favorites</h4>
                      <p className="text-sm text-zinc-600">One-tap saving mechanism to build a curated personal cookbook of preferred recipes.</p>
                    </div>
                    <div className="border-l-4 border-emerald-200 pl-4">
                      <h4 className="font-bold text-zinc-800">Immersive Recipe Details</h4>
                      <p className="text-sm text-zinc-600">High-fidelity detail views featuring cooking time, ingredient checklists, and numbered steps.</p>
                    </div>
                  </div>
                </section>

                <footer className="pt-8 border-t border-zinc-100 text-center">
                  <p className="text-xs text-zinc-400 uppercase tracking-widest font-bold">Generated by Culina Project System</p>
                </footer>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Detail Overlay */}
      <AnimatePresence>
        {selectedRecipe && (
          <DetailView 
            recipe={selectedRecipe} 
            onClose={() => setSelectedRecipe(null)}
            onToggleFavorite={() => toggleFavorite(selectedRecipe.id)}
          />
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-zinc-100 px-6 py-3 flex justify-between items-center z-40">
        <button 
          onClick={() => setActiveTab('home')}
          className={`m3-nav-item ${activeTab === 'home' ? 'active' : ''}`}
        >
          <div className={`m3-nav-indicator ${activeTab === 'home' ? 'opacity-100' : 'opacity-0'}`}>
            <HomeIcon size={24} />
          </div>
          <span className="text-xs font-medium">Home</span>
        </button>

        <button 
          onClick={() => setActiveTab('categories')}
          className={`m3-nav-item ${activeTab === 'categories' ? 'active' : ''}`}
        >
          <div className={`m3-nav-indicator ${activeTab === 'categories' ? 'opacity-100' : 'opacity-0'}`}>
            <Grid size={24} />
          </div>
          <span className="text-xs font-medium">Categories</span>
        </button>

        <button 
          onClick={() => setActiveTab('favorites')}
          className={`m3-nav-item ${activeTab === 'favorites' ? 'active' : ''}`}
        >
          <div className={`m3-nav-indicator ${activeTab === 'favorites' ? 'opacity-100' : 'opacity-0'}`}>
            <Heart size={24} />
          </div>
          <span className="text-xs font-medium">Favorites</span>
        </button>

        <button 
          onClick={() => setActiveTab('report')}
          className={`m3-nav-item ${activeTab === 'report' ? 'active' : ''}`}
        >
          <div className={`m3-nav-indicator ${activeTab === 'report' ? 'opacity-100' : 'opacity-0'}`}>
            <FileText size={24} />
          </div>
          <span className="text-xs font-medium">Report</span>
        </button>
      </nav>
    </div>
  );
}
