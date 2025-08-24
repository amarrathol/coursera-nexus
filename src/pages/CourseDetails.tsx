import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Star, 
  Clock, 
  Users, 
  PlayCircle, 
  Heart, 
  Share2, 
  CheckCircle,
  Globe,
  Download,
  Award,
  Trophy
} from 'lucide-react';

export default function CourseDetails() {
  const { id } = useParams();

  // Mock course data
  const course = {
    id: '1',
    title: 'Complete Web Development Bootcamp',
    subtitle: 'Learn HTML, CSS, JavaScript, React, and Node.js from scratch',
    description: 'Master web development with our comprehensive bootcamp. This course covers everything from basic HTML to advanced React applications, preparing you for a career in web development.',
    instructor: {
      name: 'Sarah Johnson',
      title: 'Senior Full Stack Developer',
      avatar: '/placeholder.svg',
      rating: 4.9,
      students: 25000,
      courses: 12,
    },
    price: 4999,
    originalPrice: 9999,
    rating: 4.8,
    ratingCount: 2543,
    duration: '40 hours',
    studentsCount: 15420,
    thumbnail: '/placeholder.svg',
    level: 'Beginner',
    category: 'Web Development',
    language: 'English',
    lastUpdated: '2024-01-15',
    curriculum: [
      {
        title: 'Introduction to Web Development',
        lectures: 8,
        duration: '2h 30m',
        lessons: [
          { title: 'What is Web Development?', duration: '15m', isPreview: true },
          { title: 'Setting up Development Environment', duration: '20m', isPreview: false },
          { title: 'HTML Basics', duration: '25m', isPreview: false },
        ]
      },
      {
        title: 'CSS Fundamentals',
        lectures: 12,
        duration: '4h 15m',
        lessons: [
          { title: 'CSS Syntax and Selectors', duration: '30m', isPreview: false },
          { title: 'Box Model and Layout', duration: '45m', isPreview: false },
        ]
      },
    ],
    features: [
      'Lifetime access',
      'Mobile and TV access',
      'Certificate of completion',
      '30-day money-back guarantee',
      'Direct access to instructor',
    ],
    requirements: [
      'No programming experience required',
      'A computer with internet connection',
      'Willingness to learn',
    ],
    whatYouLearn: [
      'Build responsive websites from scratch',
      'Master HTML, CSS, and JavaScript',
      'Learn React.js and modern frameworks',
      'Deploy applications to the web',
      'Create interactive web applications',
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary">{course.category}</Badge>
                <Badge variant="outline">{course.level}</Badge>
              </div>
              
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-background/90 mb-6">{course.subtitle}</p>
              
              {/* Rating and Stats */}
              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(course.rating) ? 'text-yellow-400 fill-current' : 'text-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-background/80">({course.ratingCount.toLocaleString()} ratings)</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Users className="w-5 h-5" />
                  <span>{course.studentsCount.toLocaleString()} students</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Globe className="w-5 h-5" />
                  <span>{course.language}</span>
                </div>
              </div>
              
              {/* Instructor */}
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={course.instructor.avatar} />
                  <AvatarFallback>{course.instructor.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">Created by {course.instructor.name}</p>
                  <p className="text-background/80 text-sm">{course.instructor.title}</p>
                </div>
              </div>
            </div>

            {/* Course Card */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <div className="relative">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <PlayCircle className="w-16 h-16 text-white" />
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-3xl font-bold">₹{course.price.toLocaleString()}</span>
                    <span className="text-lg text-muted-foreground line-through">
                      ₹{course.originalPrice.toLocaleString()}
                    </span>
                    <Badge className="bg-warning text-warning-foreground">
                      {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
                    </Badge>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <Button className="w-full" size="lg">
                      Add to Cart
                    </Button>
                    <Button variant="outline" className="w-full" size="lg">
                      Buy Now
                    </Button>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-6">
                    <Button variant="ghost" size="sm">
                      <Heart className="w-4 h-4 mr-2" />
                      Wishlist
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">This course includes:</h4>
                    {course.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-accent" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="instructor">Instructor</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Course Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6">{course.description}</p>
                    
                    <h4 className="font-semibold mb-3">What you'll learn</h4>
                    <div className="grid md:grid-cols-2 gap-2 mb-6">
                      {course.whatYouLearn.map((item, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                    
                    <h4 className="font-semibold mb-3">Requirements</h4>
                    <ul className="space-y-1">
                      {course.requirements.map((req, index) => (
                        <li key={index} className="text-sm text-muted-foreground">
                          • {req}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="curriculum" className="space-y-4">
                {course.curriculum.map((section, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg">{section.title}</CardTitle>
                        <div className="text-sm text-muted-foreground">
                          {section.lectures} lectures • {section.duration}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {section.lessons.map((lesson, lessonIndex) => (
                          <div key={lessonIndex} className="flex items-center justify-between p-2 hover:bg-secondary/50 rounded">
                            <div className="flex items-center gap-3">
                              <PlayCircle className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm">{lesson.title}</span>
                              {lesson.isPreview && (
                                <Badge variant="outline" className="text-xs">Preview</Badge>
                              )}
                            </div>
                            <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
              
              <TabsContent value="reviews">
                <Card>
                  <CardHeader>
                    <CardTitle>Student Reviews</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Reviews will be displayed here.</p>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="instructor">
                <Card>
                  <CardHeader>
                    <CardTitle>About the Instructor</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start gap-4">
                      <Avatar className="w-24 h-24">
                        <AvatarImage src={course.instructor.avatar} />
                        <AvatarFallback>{course.instructor.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{course.instructor.name}</h3>
                        <p className="text-muted-foreground mb-4">{course.instructor.title}</p>
                        <div className="flex items-center gap-6 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400" />
                            <span>{course.instructor.rating} Instructor Rating</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{course.instructor.students.toLocaleString()} Students</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <PlayCircle className="w-4 h-4" />
                            <span>{course.instructor.courses} Courses</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-5 h-5" />
                    Get Certificate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Earn a certificate upon completion of this course.
                  </p>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-accent" />
                    <span className="text-sm">Shareable certificate</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}