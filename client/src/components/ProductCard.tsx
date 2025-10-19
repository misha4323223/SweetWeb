import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";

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
  const hasDiscount = salePrice && salePrice < price;
  const discount = hasDiscount ? Math.round(((price - salePrice) / price) * 100) : 0;

  return (
    <Card className="group overflow-hidden hover-elevate cursor-pointer" data-testid={`card-product-${id}`}>
      <div className="relative aspect-square overflow-hidden bg-muted" onClick={() => onClick(id)}>
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <ShoppingCart className="h-16 w-16" />
          </div>
        )}
        {hasDiscount && (
          <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground" data-testid={`badge-discount-${id}`}>
            -{discount}%
          </Badge>
        )}
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-medium text-sm line-clamp-2 min-h-[2.5rem]" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <div className="flex items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="text-lg font-semibold text-primary" data-testid={`text-sale-price-${id}`}>
                {salePrice}₽
              </span>
              <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${id}`}>
                {price}₽
              </span>
            </>
          ) : (
            <span className="text-lg font-semibold text-primary" data-testid={`text-price-${id}`}>
              {price}₽
            </span>
          )}
        </div>
        <Button 
          className="w-full" 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(id);
          }}
          data-testid={`button-add-to-cart-${id}`}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          В корзину
        </Button>
      </div>
    </Card>
  );
}
