import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

interface CategoryCardProps {
  name: string;
  image: string;
  onClick?: () => void;
}

export default function CategoryCard({ name, image, onClick }: CategoryCardProps) {
  return (
    <Card 
      className="group relative overflow-hidden cursor-pointer border-0 rounded-3xl shadow-xl hover:shadow-2xl hover:shadow-pink-300/50 transition-all duration-300 hover:-translate-y-3 hover:rotate-1"
      onClick={onClick}
      data-testid={`card-category-${name.toLowerCase()}`}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-115 group-hover:rotate-2"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-pink-900/80 via-purple-900/40 to-transparent group-hover:from-pink-800/70" />
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Sparkles className="h-8 w-8 text-yellow-300 animate-sparkle drop-shadow-glow" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="relative">
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-white drop-shadow-2xl transition-transform duration-300 group-hover:scale-110 text-candy" data-testid={`text-category-name-${name.toLowerCase()}`}>
            {name}
          </h3>
          <div className="h-1.5 w-20 bg-gradient-to-r from-pink-400 via-yellow-300 to-purple-400 rounded-full mt-2 group-hover:w-32 transition-all duration-300 shadow-lg shadow-pink-300/50" />
        </div>
      </div>
    </Card>
  );
}
