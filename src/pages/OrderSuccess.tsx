import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Download, ArrowRight, Star } from 'lucide-react';

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('order_id') || 'ORD-' + Date.now();

  useEffect(() => {
    // Here you would typically verify the payment with your backend
    // and mark the order as complete
    console.log('Order completed:', orderId);
  }, [orderId]);

  const purchasedCourses = [
    {
      id: '1',
      title: 'Complete Web Development Bootcamp',
      instructor: 'Sarah Johnson',
      thumbnail: '/placeholder.svg',
      price: 4999
    },
    {
      id: '2', 
      title: 'React Native Mobile App Development',
      instructor: 'Alex Rodriguez',
      thumbnail: '/placeholder.svg',
      price: 6999
    }
  ];

  const totalPaid = purchasedCourses.reduce((sum, course) => sum + course.price, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Order Confirmed!</h1>
          <p className="text-xl text-muted-foreground">
            Thank you for your purchase. Your courses are now available.
          </p>
        </div>

        {/* Order Details */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-semibold mb-2">Order Number</h4>
                <p className="text-muted-foreground">{orderId}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Order Date</h4>
                <p className="text-muted-foreground">{new Date().toLocaleDateString()}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Payment Method</h4>
                <p className="text-muted-foreground">Credit Card ending in ****1234</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Total Paid</h4>
                <p className="text-lg font-bold text-primary">₹{totalPaid.toLocaleString()}</p>
              </div>
            </div>

            {/* Purchased Courses */}
            <div>
              <h4 className="font-semibold mb-4">Your Courses</h4>
              <div className="space-y-4">
                {purchasedCourses.map((course) => (
                  <div key={course.id} className="flex items-center gap-4 p-4 bg-secondary/30 rounded-lg">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-16 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h5 className="font-medium">{course.title}</h5>
                      <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₹{course.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>What's Next?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Start Learning</h4>
                <p className="text-sm text-muted-foreground">
                  Access your courses immediately and begin your learning journey.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Download className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Download Resources</h4>
                <p className="text-sm text-muted-foreground">
                  Access downloadable materials, code files, and resources.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Earn Certificate</h4>
                <p className="text-sm text-muted-foreground">
                  Complete courses to earn certificates of completion.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link to="/my-courses">
              Go to My Courses
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
          
          <Button variant="outline" asChild size="lg">
            <Link to="/courses">
              Continue Shopping
            </Link>
          </Button>
        </div>

        {/* Support Info */}
        <div className="text-center mt-12 p-6 bg-secondary/30 rounded-lg">
          <h4 className="font-semibold mb-2">Need Help?</h4>
          <p className="text-sm text-muted-foreground mb-4">
            If you have any questions about your order or courses, we're here to help.
          </p>
          <Button variant="outline" asChild>
            <Link to="/contact">Contact Support</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;