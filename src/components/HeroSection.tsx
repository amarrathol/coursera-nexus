import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Search, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  isVideo?: boolean;
}

const heroSlides: HeroSlide[] = [
  {
    id: '1',
    title: 'Master Web Development',
    subtitle: 'From Zero to Full Stack Developer',
    description: 'Learn HTML, CSS, JavaScript, React, and Node.js with hands-on projects and expert guidance.',
    image: '/placeholder.svg',
    ctaText: 'Start Learning Today',
    ctaLink: '/courses/web-development',
    isVideo: true,
  },
  {
    id: '2',
    title: 'Data Science & AI',
    subtitle: 'Unlock the Power of Data',
    description: 'Master Python, Machine Learning, and AI with real-world projects and industry experts.',
    image: '/placeholder.svg',
    ctaText: 'Explore AI Courses',
    ctaLink: '/courses/data-science',
  },
  {
    id: '3',
    title: 'Mobile App Development',
    subtitle: 'Build Apps for iOS & Android',
    description: 'Create stunning mobile applications using React Native, Flutter, and native technologies.',
    image: '/placeholder.svg',
    ctaText: 'Start Building Apps',
    ctaLink: '/courses/mobile-development',
  },
];

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="relative min-h-[600px] hero-gradient overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-white/10 bg-grid-16" />
      
      {/* Hero Slider */}
      <div className="relative h-full">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
              <div className="grid lg:grid-cols-2 gap-12 items-center h-full py-20">
                {/* Content */}
                <div className="text-white space-y-6">
                  <div className="space-y-4">
                    <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                      {slide.title}
                    </h1>
                    <h2 className="text-xl lg:text-2xl font-medium text-white/90">
                      {slide.subtitle}
                    </h2>
                    <p className="text-lg text-white/80 max-w-lg">
                      {slide.description}
                    </p>
                  </div>

                  {/* Search Bar */}
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 max-w-md">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                        <Input
                          type="text"
                          placeholder="What do you want to learn?"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-12 bg-white/20 border-white/20 text-white placeholder:text-white/60 focus:bg-white/30"
                        />
                      </div>
                      <Button variant="secondary" size="icon">
                        <Search className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button asChild size="lg" className="btn-hero">
                      <Link to={slide.ctaLink}>
                        {slide.ctaText}
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="btn-outline-hero">
                      <Play className="w-5 h-5 mr-2" />
                      Watch Demo
                    </Button>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-8 pt-8">
                    <div className="text-center">
                      <div className="text-3xl font-bold">10K+</div>
                      <div className="text-white/80 text-sm">Students</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">500+</div>
                      <div className="text-white/80 text-sm">Courses</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">98%</div>
                      <div className="text-white/80 text-sm">Success Rate</div>
                    </div>
                  </div>
                </div>

                {/* Hero Image */}
                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-[400px] object-cover"
                    />
                    {slide.isVideo && (
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <Button size="lg" className="rounded-full w-16 h-16 p-0">
                          <Play className="w-8 h-8" />
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 bg-white rounded-lg p-4 shadow-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-accent" />
                      <span className="font-semibold text-sm">Top Rated</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-base"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-base"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-base ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Announcements Marquee */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-sm py-2">
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-marquee inline-block text-white/90 text-sm">
            🎉 New React Masterclass launching this week! Early bird discount available • 
            🚀 1000+ students enrolled in our AI/ML course • 
            📱 Mobile development bootcamp starts next month • 
            💡 Free JavaScript fundamentals course now available
          </div>
        </div>
      </div>
    </section>
  );
};