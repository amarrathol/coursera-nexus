import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Trash2, Star } from "lucide-react";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const wishlistItems = [
    {
      id: 1,
      title: "Advanced React Development",
      instructor: "Sarah Johnson",
      price: 199.99,
      originalPrice: 299.99,
      rating: 4.8,
      students: 15420,
      image: "/placeholder.svg",
      level: "Advanced"
    },
    {
      id: 2,
      title: "Python for Data Science",
      instructor: "Dr. Mike Chen",
      price: 149.99,
      originalPrice: 199.99,
      rating: 4.9,
      students: 23150,
      image: "/placeholder.svg",
      level: "Intermediate"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
            <p className="text-muted-foreground">Courses you're interested in learning</p>
          </div>

          {wishlistItems.length > 0 ? (
            <div className="space-y-6">
              {wishlistItems.map((course) => (
                <Card key={course.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-64 h-48 md:h-auto">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <Link to={`/course/${course.id}`}>
                              <h3 className="text-xl font-semibold mb-2 hover:text-primary transition-base">
                                {course.title}
                              </h3>
                            </Link>
                            <p className="text-muted-foreground mb-2">by {course.instructor}</p>
                            
                            <div className="flex items-center gap-4 mb-4">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-medium">{course.rating}</span>
                              </div>
                              <span className="text-muted-foreground">({course.students.toLocaleString()} students)</span>
                              <Badge variant="secondary">{course.level}</Badge>
                            </div>
                          </div>
                          
                          <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600">
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold text-primary">${course.price}</span>
                            <span className="text-lg text-muted-foreground line-through">${course.originalPrice}</span>
                          </div>
                          
                          <div className="flex gap-3">
                            <Button variant="outline">
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Add to Cart
                            </Button>
                            <Button>
                              Buy Now
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-16">
              <CardContent>
                <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">Your wishlist is empty</h3>
                <p className="text-muted-foreground mb-6">
                  Browse our courses and add your favorites to your wishlist
                </p>
                <Button asChild>
                  <Link to="/courses">Browse Courses</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;