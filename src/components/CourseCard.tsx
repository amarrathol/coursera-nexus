import { Heart, Star, Clock, Users, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

interface CourseCardProps {
  id: string;
  title: string;
  subtitle: string;
  instructor: string;
  price: number;
  originalPrice?: number;
  rating: number;
  ratingCount: number;
  duration: string;
  studentsCount: number;
  thumbnail: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  isFree?: boolean;
  isWishlisted?: boolean;
  onWishlistToggle?: () => void;
  onAddToCart?: () => void;
}

export const CourseCard = ({
  id,
  title,
  subtitle,
  instructor,
  price,
  originalPrice,
  rating,
  ratingCount,
  duration,
  studentsCount,
  thumbnail,
  level,
  category,
  isFree = false,
  isWishlisted = false,
  onWishlistToggle,
  onAddToCart,
}: CourseCardProps) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="course-card group">
      {/* Course Thumbnail */}
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
          <PlayCircle className="w-12 h-12 text-white" />
        </div>
        
        {/* Wishlist Button */}
        <button
          onClick={onWishlistToggle}
          className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full transition-base"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? 'text-red-500 fill-current' : 'text-gray-600'
            }`}
          />
        </button>

        {/* Free Badge */}
        {isFree && (
          <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
            Free
          </Badge>
        )}

        {/* Discount Badge */}
        {originalPrice && originalPrice > price && (
          <Badge className="absolute top-3 left-3 bg-warning text-warning-foreground">
            {Math.round(((originalPrice - price) / originalPrice) * 100)}% OFF
          </Badge>
        )}
      </div>

      {/* Course Content */}
      <div className="p-6">
        {/* Category & Level */}
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
          <Badge 
            variant="outline" 
            className={`text-xs ${
              level === 'Beginner' ? 'border-accent text-accent' :
              level === 'Intermediate' ? 'border-warning text-warning' :
              'border-destructive text-destructive'
            }`}
          >
            {level}
          </Badge>
        </div>

        {/* Title */}
        <Link to={`/course/${id}`}>
          <h3 className="font-semibold text-lg text-foreground hover:text-primary transition-base line-clamp-2 mb-2">
            {title}
          </h3>
        </Link>

        {/* Subtitle */}
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {subtitle}
        </p>

        {/* Instructor */}
        <p className="text-sm text-foreground font-medium mb-3">
          By {instructor}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {renderStars(rating)}
          </div>
          <span className="text-sm font-medium text-foreground">
            {rating.toFixed(1)}
          </span>
          <span className="text-sm text-muted-foreground">
            ({ratingCount.toLocaleString()})
          </span>
        </div>

        {/* Course Meta */}
        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{studentsCount.toLocaleString()}</span>
          </div>
        </div>

        {/* Price & Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isFree ? (
              <span className="text-2xl font-bold text-accent">Free</span>
            ) : (
              <>
                <span className="text-2xl font-bold text-foreground">
                  ₹{price.toLocaleString()}
                </span>
                {originalPrice && originalPrice > price && (
                  <span className="text-sm text-muted-foreground line-through">
                    ₹{originalPrice.toLocaleString()}
                  </span>
                )}
              </>
            )}
          </div>
          
          <Button
            onClick={onAddToCart}
            size="sm"
            className="transition-bounce hover:scale-105"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};