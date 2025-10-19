import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <button 
            className="lg:hidden hover-elevate rounded-full p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <div className="font-serif text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-accent">
            Sweet Delights
          </div>

          <nav className="hidden lg:flex items-center gap-6">
            <a href="#" className="text-sm font-medium hover:text-primary transition-all hover:scale-105" data-testid="link-catalog">
              Каталог
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-all hover:scale-105" data-testid="link-chocolates">
              Шоколад
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-all hover:scale-105" data-testid="link-candies">
              Конфеты
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-all hover:scale-105" data-testid="link-accessories">
              Аксессуары
            </a>
            <a href="#" className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-destructive to-destructive/70 hover:scale-110 transition-all" data-testid="link-sale">
              SALE
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {searchOpen ? (
              <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-2">
                <Input
                  type="search"
                  placeholder="Поиск..."
                  className="w-40 md:w-64"
                  autoFocus
                  data-testid="input-search"
                />
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setSearchOpen(false)}
                  data-testid="button-close-search"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            ) : (
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setSearchOpen(true)}
                data-testid="button-open-search"
              >
                <Search className="h-5 w-5" />
              </Button>
            )}
            
            <Button
              size="icon"
              variant="ghost"
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs flex items-center justify-center shadow-lg animate-bounce-soft" data-testid="text-cart-count">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-3">
              <a href="#" className="text-sm font-medium hover:text-primary transition-colors py-2" data-testid="link-mobile-catalog">
                Каталог
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary transition-colors py-2" data-testid="link-mobile-chocolates">
                Шоколад
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary transition-colors py-2" data-testid="link-mobile-candies">
                Конфеты
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary transition-colors py-2" data-testid="link-mobile-accessories">
                Аксессуары
              </a>
              <a href="#" className="text-sm font-medium text-destructive hover:text-destructive/80 transition-colors py-2" data-testid="link-mobile-sale">
                SALE
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
