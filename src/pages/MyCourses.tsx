import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  PlayCircle, 
  Clock, 
  CheckCircle, 
  BookOpen, 
  Award, 
  Calendar,
  Filter,
  Search
} from 'lucide-react';
import { Input } from '@/components/ui/input';

// Mock enrolled courses data
const enrolledCourses = [
  {
    id: '1',
    title: 'Complete Web Development Bootcamp',
    instructor: 'Sarah Johnson',
    thumbnail: '/placeholder.svg',
    progress: 75,
    totalLessons: 45,
    completedLessons: 34,
    totalDuration: '40 hours',
    lastAccessed: '2024-01-15',
    status: 'in-progress',
    nextLesson: {
      title: 'Advanced React Patterns',
      duration: '25 min',
    },
  },
  {
    id: '2',
    title: 'Python for Data Science',
    instructor: 'Dr. Michael Chen',
    thumbnail: '/placeholder.svg',
    progress: 100,
    totalLessons: 30,
    completedLessons: 30,
    totalDuration: '35 hours',
    lastAccessed: '2024-01-12',
    status: 'completed',
    completedAt: '2024-01-12',
    certificateId: 'CERT-PDS-2024-001',
  },
  {
    id: '3',
    title: 'React Native Mobile Development',
    instructor: 'Alex Rodriguez',
    thumbnail: '/placeholder.svg',
    progress: 45,
    totalLessons: 25,
    completedLessons: 11,
    totalDuration: '30 hours',
    lastAccessed: '2024-01-10',
    status: 'in-progress',
    nextLesson: {
      title: 'Navigation in React Native',
      duration: '18 min',
    },
  },
  {
    id: '4',
    title: 'UI/UX Design Masterclass',
    instructor: 'Emily Davis',
    thumbnail: '/placeholder.svg',
    progress: 20,
    totalLessons: 20,
    completedLessons: 4,
    totalDuration: '25 hours',
    lastAccessed: '2024-01-08',
    status: 'in-progress',
    nextLesson: {
      title: 'Color Theory and Psychology',
      duration: '30 min',
    },
  },
];

const achievements = [
  {
    id: '1',
    title: 'Fast Learner',
    description: 'Completed a course in under 2 weeks',
    icon: '⚡',
    earnedAt: '2024-01-12',
  },
  {
    id: '2',
    title: 'Consistent Student',
    description: 'Studied for 7 days in a row',
    icon: '📚',
    earnedAt: '2024-01-10',
  },
  {
    id: '3',
    title: 'First Certificate',
    description: 'Earned your first course certificate',
    icon: '🏆',
    earnedAt: '2024-01-05',
  },
];

export default function MyCourses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const inProgressCourses = enrolledCourses.filter(course => course.status === 'in-progress');
  const completedCourses = enrolledCourses.filter(course => course.status === 'completed');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getProgressColor = (progress: number) => {
    if (progress === 100) return 'bg-accent';
    if (progress >= 50) return 'bg-primary';
    return 'bg-warning';
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Courses</h1>
          <p className="text-muted-foreground">
            Track your learning progress and continue where you left off
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <BookOpen className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{enrolledCourses.length}</div>
              <div className="text-sm text-muted-foreground">Total Courses</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <PlayCircle className="w-8 h-8 text-warning mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{inProgressCourses.length}</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <CheckCircle className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{completedCourses.length}</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <Award className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{completedCourses.length}</div>
              <div className="text-sm text-muted-foreground">Certificates</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <TabsList>
              <TabsTrigger value="all">All Courses</TabsTrigger>
              <TabsTrigger value="in-progress">In Progress</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
            </TabsList>

            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>

          <TabsContent value="all" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="overflow-hidden">
                  <div className="flex">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-32 h-24 object-cover flex-shrink-0"
                    />
                    <CardContent className="flex-1 p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg line-clamp-1">{course.title}</h3>
                        <Badge variant={course.status === 'completed' ? 'default' : 'secondary'}>
                          {course.status === 'completed' ? 'Completed' : 'In Progress'}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">
                        By {course.instructor}
                      </p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{course.completedLessons}/{course.totalLessons} lessons</span>
                          <span>{course.totalDuration}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span>Last accessed: {formatDate(course.lastAccessed)}</span>
                        </div>
                        
                        {course.status === 'completed' ? (
                          <Button size="sm" variant="outline" asChild>
                            <Link to={`/certificate/${course.certificateId}`}>
                              View Certificate
                            </Link>
                          </Button>
                        ) : (
                          <Button size="sm" asChild>
                            <Link to={`/course-player/${course.id}`}>
                              Continue
                            </Link>
                          </Button>
                        )}
                      </div>
                      
                      {course.nextLesson && (
                        <div className="mt-3 p-2 bg-secondary/50 rounded text-xs">
                          <div className="font-medium">Next: {course.nextLesson.title}</div>
                          <div className="text-muted-foreground">{course.nextLesson.duration}</div>
                        </div>
                      )}
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="in-progress" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {inProgressCourses.map((course) => (
                <Card key={course.id} className="overflow-hidden">
                  <div className="flex">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-32 h-24 object-cover flex-shrink-0"
                    />
                    <CardContent className="flex-1 p-4">
                      <h3 className="font-semibold text-lg mb-1 line-clamp-1">{course.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">By {course.instructor}</p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                      
                      <Button size="sm" className="w-full" asChild>
                        <Link to={`/course-player/${course.id}`}>
                          Continue Learning
                        </Link>
                      </Button>
                      
                      {course.nextLesson && (
                        <div className="mt-3 p-2 bg-primary/10 rounded text-xs">
                          <div className="font-medium text-primary">Next: {course.nextLesson.title}</div>
                          <div className="text-muted-foreground">{course.nextLesson.duration}</div>
                        </div>
                      )}
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {completedCourses.map((course) => (
                <Card key={course.id} className="overflow-hidden">
                  <div className="flex">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-32 h-24 object-cover flex-shrink-0"
                    />
                    <CardContent className="flex-1 p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg line-clamp-1">{course.title}</h3>
                        <Badge className="bg-accent text-accent-foreground">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Completed
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">By {course.instructor}</p>
                      
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Calendar className="w-4 h-4" />
                        <span>Completed on {formatDate(course.completedAt!)}</span>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" asChild>
                          <Link to={`/course/${course.id}`}>
                            Review Course
                          </Link>
                        </Button>
                        <Button size="sm" asChild>
                          <Link to={`/certificate/${course.certificateId}`}>
                            <Award className="w-4 h-4 mr-1" />
                            Certificate
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className="text-center">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{achievement.icon}</div>
                    <h3 className="text-lg font-semibold mb-2">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{achievement.description}</p>
                    <div className="text-xs text-muted-foreground">
                      Earned on {formatDate(achievement.earnedAt)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Continue Learning CTA */}
        {inProgressCourses.length > 0 && (
          <Card className="mt-8 bg-gradient-to-r from-primary/10 to-accent/10">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Keep Learning!</h3>
              <p className="text-muted-foreground mb-6">
                You have {inProgressCourses.length} course{inProgressCourses.length > 1 ? 's' : ''} in progress. 
                Continue your learning journey today.
              </p>
              <Button size="lg" asChild>
                <Link to={`/course-player/${inProgressCourses[0].id}`}>
                  Continue Learning
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}