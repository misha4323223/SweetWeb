import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  name: string;
  image: string;
  onClick?: () => void;
}

export default function CategoryCard({ name, image, onClick }: CategoryCardProps) {
  return (
    <Card 
      className="group relative overflow-hidden cursor-pointer border-0 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
      onClick={onClick}
      data-testid={`card-category-${name.toLowerCase()}`}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white" data-testid={`text-category-name-${name.toLowerCase()}`}>
          {name}
        </h3>
      </div>
    </Card>
  );
}
