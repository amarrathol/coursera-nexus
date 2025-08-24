import { useState, useEffect } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { CourseCard } from '@/components/CourseCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, TrendingUp, Users, Award, BookOpen, ArrowRight, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock data for featured courses
const featuredCourses = [
  {
    id: '1',
    title: 'Complete Web Development Bootcamp',
    subtitle: 'Learn HTML, CSS, JavaScript, React, and Node.js',
    instructor: 'Sarah Johnson',
    price: 4999,
    originalPrice: 9999,
    rating: 4.8,
    ratingCount: 2543,
    duration: '40 hours',
    studentsCount: 15420,
    thumbnail: '/placeholder.svg',
    level: 'Beginner' as const,
    category: 'Web Development',
    isFree: false,
  },
  {
    id: '2',
    title: 'Python for Data Science',
    subtitle: 'Master Python, Pandas, NumPy, and Machine Learning',
    instructor: 'Dr. Michael Chen',
    price: 0,
    rating: 4.9,
    ratingCount: 1834,
    duration: '35 hours',
    studentsCount: 8920,
    thumbnail: '/placeholder.svg',
    level: 'Intermediate' as const,
    category: 'Data Science',
    isFree: true,
  },
  {
    id: '3',
    title: 'React Native Mobile App Development',
    subtitle: 'Build iOS and Android apps with React Native',
    instructor: 'Alex Rodriguez',
    price: 6999,
    originalPrice: 12999,
    rating: 4.7,
    ratingCount: 967,
    duration: '30 hours',
    studentsCount: 4560,
    thumbnail: '/placeholder.svg',
    level: 'Advanced' as const,
    category: 'Mobile Development',
    isFree: false,
  },
];

const categories = [
  { name: 'Web Development', count: 120, icon: '💻' },
  { name: 'Data Science', count: 85, icon: '📊' },
  { name: 'Mobile Apps', count: 45, icon: '📱' },
  { name: 'AI & ML', count: 67, icon: '🤖' },
  { name: 'Design', count: 78, icon: '🎨' },
  { name: 'Business', count: 92, icon: '💼' },
];

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Full Stack Developer at TCS',
    content: 'TechOnline transformed my career. The hands-on projects and expert guidance helped me land my dream job in tech.',
    rating: 5,
    avatar: '/placeholder.svg',
  },
  {
    id: 2,
    name: 'Rahul Patel',
    role: 'Data Scientist at Flipkart',
    content: 'The data science course here is phenomenal. Real-world projects and industry mentors made all the difference.',
    rating: 5,
    avatar: '/placeholder.svg',
  },
  {
    id: 3,
    name: 'Sneha Reddy',
    role: 'UI/UX Designer at Zomato',
    content: 'Amazing learning experience! The design courses are comprehensive and taught by industry professionals.',
    rating: 5,
    avatar: '/placeholder.svg',
  },
];

const stats = [
  { label: 'Active Students', value: '50K+', icon: Users },
  { label: 'Expert Instructors', value: '200+', icon: Award },
  { label: 'Course Hours', value: '10K+', icon: BookOpen },
  { label: 'Success Stories', value: '15K+', icon: TrendingUp },
];

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Explore Categories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover courses across various domains and advance your skills
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/courses?category=${category.name.toLowerCase().replace(' ', '-')}`}
                className="group"
              >
                <Card className="h-full hover:shadow-lg transition-smooth group-hover:-translate-y-2">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="text-4xl mb-4">{category.icon}</div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {category.count} courses
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Featured Courses
              </h2>
              <p className="text-xl text-muted-foreground">
                Handpicked courses by our experts
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/courses">
                View All Courses
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                {...course}
                onWishlistToggle={() => console.log('Toggle wishlist')}
                onAddToCart={() => console.log('Add to cart')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hear from our students who transformed their careers
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <Quote className="w-12 h-12 text-primary mx-auto mb-6" />
                <p className="text-lg text-foreground mb-6 leading-relaxed">
                  "{testimonials[currentTestimonial].content}"
                </p>
                <div className="flex items-center justify-center gap-1 mb-4">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <div className="flex items-center justify-center gap-4">
                  <img
                    src={testimonials[currentTestimonial].avatar}
                    alt={testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full"
                  />
                  <div className="text-left">
                    <h4 className="font-semibold text-foreground">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <p className="text-muted-foreground">
                      {testimonials[currentTestimonial].role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-base ${
                    index === currentTestimonial ? 'bg-primary' : 'bg-primary/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already transforming their careers with our expert-led courses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-hero">
              <Link to="/courses">
                Browse Courses
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="btn-outline-hero">
              <Link to="/register">
                Sign Up Free
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}