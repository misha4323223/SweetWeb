import candyIcon from '@assets/generated_images/Kawaii_candy_decoration_1ed98b8e.png';
import starIcon from '@assets/generated_images/Sweet_star_sprinkles_93b62ff9.png';
import heartIcon from '@assets/generated_images/Heart_candy_decoration_5d20e9ba.png';

export default function FloatingDecoration() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-30">
      <img 
        src={candyIcon} 
        alt="" 
        className="absolute top-20 left-10 w-12 h-12 animate-float opacity-60"
        style={{ animationDelay: '0s' }}
      />
      <img 
        src={starIcon} 
        alt="" 
        className="absolute top-40 right-20 w-8 h-8 animate-sparkle opacity-50"
        style={{ animationDelay: '0.5s' }}
      />
      <img 
        src={heartIcon} 
        alt="" 
        className="absolute top-1/3 right-10 w-10 h-10 animate-float opacity-40"
        style={{ animationDelay: '1s' }}
      />
      <img 
        src={candyIcon} 
        alt="" 
        className="absolute bottom-1/4 left-20 w-10 h-10 animate-wiggle opacity-50"
        style={{ animationDelay: '1.5s' }}
      />
      <img 
        src={starIcon} 
        alt="" 
        className="absolute bottom-40 right-1/4 w-6 h-6 animate-sparkle opacity-60"
        style={{ animationDelay: '2s' }}
      />
      <img 
        src={heartIcon} 
        alt="" 
        className="absolute top-1/2 left-1/4 w-8 h-8 animate-float opacity-40"
        style={{ animationDelay: '2.5s' }}
      />
    </div>
  );
}
