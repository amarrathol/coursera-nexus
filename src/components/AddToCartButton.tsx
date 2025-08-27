import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AddToCartButtonProps {
  courseId: string;
  courseTitle: string;
  className?: string;
}

export const AddToCartButton = ({ courseId, courseTitle, className }: AddToCartButtonProps) => {
  const [isAdded, setIsAdded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAddToCart = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Here you would typically make an API call to add to cart
    // For now, we'll just simulate success
    setIsAdded(true);
    setIsLoading(false);
    
    toast({
      title: "Added to cart!",
      description: `${courseTitle} has been added to your cart.`,
    });

    // Reset the button state after 2 seconds
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <Button
      onClick={handleAddToCart}
      disabled={isLoading || isAdded}
      className={className}
      variant={isAdded ? "outline" : "default"}
    >
      {isLoading ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2" />
          Adding...
        </>
      ) : isAdded ? (
        <>
          <Check className="w-4 h-4 mr-2" />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </>
      )}
    </Button>
  );
};