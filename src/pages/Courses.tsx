import { useState, useEffect } from 'react';
import { CourseCard } from '@/components/CourseCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Search, Filter, Grid, List, SlidersHorizontal } from 'lucide-react';

// Mock data for courses
const allCourses = [
  {
    id: '1',
    title: 'Complete Web Development Bootcamp',
    subtitle: 'Learn HTML, CSS, JavaScript, React, and Node.js from scratch',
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
  {
    id: '4',
    title: 'UI/UX Design Masterclass',
    subtitle: 'Learn Design Thinking, Figma, and User Research',
    instructor: 'Emily Davis',
    price: 3999,
    originalPrice: 7999,
    rating: 4.6,
    ratingCount: 1245,
    duration: '25 hours',
    studentsCount: 6780,
    thumbnail: '/placeholder.svg',
    level: 'Beginner' as const,
    category: 'Design',
    isFree: false,
  },
  {
    id: '5',
    title: 'Machine Learning with Python',
    subtitle: 'Deep dive into ML algorithms and neural networks',
    instructor: 'Dr. James Wilson',
    price: 8999,
    originalPrice: 15999,
    rating: 4.9,
    ratingCount: 789,
    duration: '50 hours',
    studentsCount: 3450,
    thumbnail: '/placeholder.svg',
    level: 'Advanced' as const,
    category: 'AI & ML',
    isFree: false,
  },
  {
    id: '6',
    title: 'Digital Marketing Fundamentals',
    subtitle: 'SEO, Social Media, and Content Marketing',
    instructor: 'Lisa Thompson',
    price: 2999,
    originalPrice: 5999,
    rating: 4.5,
    ratingCount: 2134,
    duration: '20 hours',
    studentsCount: 9870,
    thumbnail: '/placeholder.svg',
    level: 'Beginner' as const,
    category: 'Business',
    isFree: false,
  },
];

const categories = [
  'All Categories',
  'Web Development',
  'Data Science',
  'Mobile Development',
  'AI & ML',
  'Design',
  'Business',
];

const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

export default function Courses() {
  const [courses, setCourses] = useState(allCourses);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort courses
  useEffect(() => {
    let filtered = [...allCourses];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        course =>
          course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All Categories') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }

    // Level filter
    if (selectedLevel !== 'All Levels') {
      filtered = filtered.filter(course => course.level === selectedLevel);
    }

    // Price filter
    if (showFreeOnly) {
      filtered = filtered.filter(course => course.isFree);
    } else {
      filtered = filtered.filter(
        course => course.price >= priceRange[0] && course.price <= priceRange[1]
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // For demo, we'll just reverse the array
        filtered.reverse();
        break;
      default: // popularity
        filtered.sort((a, b) => b.studentsCount - a.studentsCount);
    }

    setCourses(filtered);
  }, [searchQuery, selectedCategory, selectedLevel, priceRange, showFreeOnly, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-secondary/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">All Courses</h1>
          <p className="text-xl text-muted-foreground">
            Discover {allCourses.length} courses to advance your skills
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={`lg:w-80 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Level */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Level</label>
                  <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {levels.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Price */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Price Range</label>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="free-only"
                        checked={showFreeOnly}
                        onCheckedChange={(checked) => setShowFreeOnly(checked === true)}
                      />
                      <label htmlFor="free-only" className="text-sm">
                        Free courses only
                      </label>
                    </div>
                    {!showFreeOnly && (
                      <div className="space-y-2">
                        <Slider
                          value={priceRange}
                          onValueChange={setPriceRange}
                          max={20000}
                          step={1000}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>₹{priceRange[0].toLocaleString()}</span>
                          <span>₹{priceRange[1].toLocaleString()}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                <div className="text-muted-foreground">
                  Showing {courses.length} results
                </div>
              </div>

              <div className="flex items-center gap-4">
                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popularity">Most Popular</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>

                {/* View Mode */}
                <div className="flex border rounded-lg">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="rounded-l-none"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedCategory !== 'All Categories' && (
                <Badge variant="secondary" className="gap-2">
                  {selectedCategory}
                  <button
                    onClick={() => setSelectedCategory('All Categories')}
                    className="hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {selectedLevel !== 'All Levels' && (
                <Badge variant="secondary" className="gap-2">
                  {selectedLevel}
                  <button
                    onClick={() => setSelectedLevel('All Levels')}
                    className="hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {showFreeOnly && (
                <Badge variant="secondary" className="gap-2">
                  Free Only
                  <button
                    onClick={() => setShowFreeOnly(false)}
                    className="hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
            </div>

            {/* Courses Grid/List */}
            {courses.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-muted-foreground text-lg mb-4">
                  No courses found matching your criteria
                </div>
                <Button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All Categories');
                    setSelectedLevel('All Levels');
                    setShowFreeOnly(false);
                    setPriceRange([0, 20000]);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'space-y-6'
                }
              >
                {courses.map((course) => (
                  <CourseCard
                    key={course.id}
                    {...course}
                    onWishlistToggle={() => console.log('Toggle wishlist', course.id)}
                    onAddToCart={() => console.log('Add to cart', course.id)}
                  />
                ))}
              </div>
            )}

            {/* Load More */}
            {courses.length > 0 && (
              <div className="text-center mt-12">
                <Button variant="outline" size="lg">
                  Load More Courses
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}