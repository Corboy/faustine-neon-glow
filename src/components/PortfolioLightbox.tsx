import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Project {
  id: string | number;
  title: string;
  category: string;
  image: string;
  description?: string;
  client?: string;
  tools?: string[];
  results?: string;
  link?: string;
}

interface PortfolioLightboxProps {
  projects: Project[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const PortfolioLightbox = ({ projects, currentIndex, isOpen, onClose, onNavigate }: PortfolioLightboxProps) => {
  const [current, setCurrent] = useState(currentIndex);

  const nextImage = () => {
    const newIndex = (current + 1) % projects.length;
    setCurrent(newIndex);
    onNavigate(newIndex);
  };

  const prevImage = () => {
    const newIndex = (current - 1 + projects.length) % projects.length;
    setCurrent(newIndex);
    onNavigate(newIndex);
  };

  if (!isOpen) return null;

  const currentProject = projects[current];

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
      <div className="relative max-w-4xl max-h-full">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Navigation buttons */}
        {projects.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Image */}
        <img
          src={currentProject.image}
          alt={currentProject.title}
          className="max-w-full max-h-[80vh] object-contain rounded-lg"
        />

        {/* Project info */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
          <h3 className="text-xl font-bold text-white mb-2">{currentProject.title}</h3>
          <p className="text-primary font-semibold">{currentProject.category}</p>
        </div>
      </div>
    </div>
  );
};

export default PortfolioLightbox;