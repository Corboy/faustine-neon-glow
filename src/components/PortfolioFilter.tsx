import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface PortfolioFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const PortfolioFilter = ({ categories, activeCategory, onCategoryChange }: PortfolioFilterProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {categories.map((category) => (
        <Button
          key={category}
          variant={activeCategory === category ? "default" : "outline"}
          onClick={() => onCategoryChange(category)}
          className={`
            px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105
            ${activeCategory === category 
              ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30' 
              : 'border-primary/30 text-primary hover:bg-primary/10'
            }
          `}
        >
          {category}
        </Button>
      ))}
    </div>
  );
};

export default PortfolioFilter;