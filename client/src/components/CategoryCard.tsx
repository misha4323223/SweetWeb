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
      className="group relative overflow-hidden cursor-pointer border-0 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
      onClick={onClick}
      data-testid={`card-category-${name.toLowerCase()}`}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/60" />
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Sparkles className="h-6 w-6 text-white animate-sparkle" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="relative">
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-white drop-shadow-lg transition-transform duration-300 group-hover:scale-105" data-testid={`text-category-name-${name.toLowerCase()}`}>
            {name}
          </h3>
          <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full mt-2 group-hover:w-24 transition-all duration-300" />
        </div>
      </div>
    </Card>
  );
}
