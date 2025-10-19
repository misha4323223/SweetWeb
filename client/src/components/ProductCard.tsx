import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Sparkles } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  salePrice?: number;
  image: string;
  onAddToCart: (id: string) => void;
  onClick: (id: string) => void;
}

export default function ProductCard({ 
  id, 
  name, 
  price, 
  salePrice, 
  image, 
  onAddToCart,
  onClick 
}: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const hasDiscount = salePrice && salePrice < price;
  const discount = hasDiscount ? Math.round(((price - salePrice) / price) * 100) : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    onAddToCart(id);
    setTimeout(() => setIsAdding(false), 500);
  };

  return (
    <Card className="group overflow-visible hover-elevate cursor-pointer rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-pink-200/50 bg-gradient-to-br from-white to-pink-50/30" data-testid={`card-product-${id}`}>
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 rounded-t-2xl" onClick={() => onClick(id)}>
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:rotate-1"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <ShoppingCart className="h-16 w-16" />
          </div>
        )}
        {hasDiscount && (
          <Badge className="absolute top-3 right-3 bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 text-white rounded-full px-3 py-1 shadow-xl shadow-red-500/50 animate-wiggle pulse-glow font-bold" data-testid={`badge-discount-${id}`}>
            -{discount}%
          </Badge>
        )}
        {isAdding && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/30 to-purple-500/30 backdrop-blur-sm drip-animation">
            <Sparkles className="h-12 w-12 text-white animate-sparkle drop-shadow-2xl" />
          </div>
        )}
      </div>
      <div className="p-4 space-y-3 bg-gradient-to-b from-white via-pink-50/20 to-white relative frosting">
        <h3 className="font-medium text-sm line-clamp-2 min-h-[2.5rem]" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <div className="flex items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-primary to-purple-600 drop-shadow-sm" data-testid={`text-sale-price-${id}`}>
                {salePrice}₽
              </span>
              <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${id}`}>
                {price}₽
              </span>
            </>
          ) : (
            <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-primary to-purple-600 drop-shadow-sm" data-testid={`text-price-${id}`}>
              {price}₽
            </span>
          )}
        </div>
        <Button 
          className="w-full rounded-full shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-primary via-pink-500 to-accent hover:from-pink-600 hover:via-primary hover:to-purple-500 text-white border-0 glossy relative overflow-hidden sprinkles font-semibold" 
          onClick={handleAddToCart}
          data-testid={`button-add-to-cart-${id}`}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          В корзину
        </Button>
      </div>
    </Card>
  );
}
