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
    <Card className="group overflow-visible hover-elevate cursor-pointer rounded-2xl transition-all duration-300 hover:-translate-y-1" data-testid={`card-product-${id}`}>
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-muted to-muted/50 rounded-t-2xl" onClick={() => onClick(id)}>
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <ShoppingCart className="h-16 w-16" />
          </div>
        )}
        {hasDiscount && (
          <Badge className="absolute top-3 right-3 bg-gradient-to-r from-destructive to-destructive/80 text-destructive-foreground rounded-full px-3 shadow-lg animate-wiggle" data-testid={`badge-discount-${id}`}>
            -{discount}%
          </Badge>
        )}
        {isAdding && (
          <div className="absolute inset-0 flex items-center justify-center bg-primary/20 backdrop-blur-sm">
            <Sparkles className="h-12 w-12 text-primary animate-sparkle" />
          </div>
        )}
      </div>
      <div className="p-4 space-y-3 bg-gradient-to-b from-card to-card/95">
        <h3 className="font-medium text-sm line-clamp-2 min-h-[2.5rem]" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <div className="flex items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70" data-testid={`text-sale-price-${id}`}>
                {salePrice}₽
              </span>
              <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${id}`}>
                {price}₽
              </span>
            </>
          ) : (
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70" data-testid={`text-price-${id}`}>
              {price}₽
            </span>
          )}
        </div>
        <Button 
          className="w-full rounded-full shadow-md hover:shadow-lg transition-all" 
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
