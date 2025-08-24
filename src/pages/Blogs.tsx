import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, Calendar, Clock, User, TrendingUp, Filter } from 'lucide-react';

// Mock blog data
const blogs = [
  {
    id: '1',
    title: 'The Future of Web Development: Trends to Watch in 2024',
    excerpt: 'Explore the latest trends and technologies shaping the future of web development, from AI-powered tools to new frameworks.',
    content: 'Full blog content here...',
    coverImage: '/placeholder.svg',
    author: {
      name: 'Sarah Johnson',
      avatar: '/placeholder.svg',
      role: 'Senior Developer',
    },
    category: 'Web Development',
    tags: ['JavaScript', 'React', 'AI', 'Trends'],
    publishedAt: '2024-01-15',
    readTime: '8 min read',
    featured: true,
  },
  {
    id: '2',
    title: 'Mastering Data Science: A Complete Roadmap for Beginners',
    excerpt: 'A comprehensive guide to starting your data science journey, covering essential skills, tools, and career paths.',
    content: 'Full blog content here...',
    coverImage: '/placeholder.svg',
    author: {
      name: 'Dr. Michael Chen',
      avatar: '/placeholder.svg',
      role: 'Data Scientist',
    },
    category: 'Data Science',
    tags: ['Python', 'Machine Learning', 'Career'],
    publishedAt: '2024-01-12',
    readTime: '12 min read',
    featured: false,
  },
  {
    id: '3',
    title: 'Mobile App Development: Native vs Cross-Platform',
    excerpt: 'Compare different approaches to mobile app development and choose the right path for your project.',
    content: 'Full blog content here...',
    coverImage: '/placeholder.svg',
    author: {
      name: 'Alex Rodriguez',
      avatar: '/placeholder.svg',
      role: 'Mobile Developer',
    },
    category: 'Mobile Development',
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
    publishedAt: '2024-01-10',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: '4',
    title: 'UI/UX Design Principles Every Developer Should Know',
    excerpt: 'Learn essential design principles that will help you create better user experiences in your applications.',
    content: 'Full blog content here...',
    coverImage: '/placeholder.svg',
    author: {
      name: 'Emily Davis',
      avatar: '/placeholder.svg',
      role: 'UX Designer',
    },
    category: 'Design',
    tags: ['UI/UX', 'Design', 'User Experience'],
    publishedAt: '2024-01-08',
    readTime: '10 min read',
    featured: true,
  },
  {
    id: '5',
    title: 'Getting Started with Machine Learning: A Practical Guide',
    excerpt: 'Step-by-step guide to machine learning concepts with practical examples and hands-on projects.',
    content: 'Full blog content here...',
    coverImage: '/placeholder.svg',
    author: {
      name: 'Dr. Michael Chen',
      avatar: '/placeholder.svg',
      role: 'Data Scientist',
    },
    category: 'AI & Machine Learning',
    tags: ['Machine Learning', 'Python', 'AI'],
    publishedAt: '2024-01-05',
    readTime: '15 min read',
    featured: false,
  },
];

const categories = [
  'All Categories',
  'Web Development',
  'Data Science',
  'Mobile Development',
  'AI & Machine Learning',
  'Design',
  'Career',
];

export default function Blogs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [filteredBlogs, setFilteredBlogs] = useState(blogs);

  const featuredBlogs = blogs.filter(blog => blog.featured);
  const regularBlogs = blogs.filter(blog => !blog.featured);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            TechOnline Blog
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Stay updated with the latest in technology, programming, and career advice from industry experts.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 bg-white/20 border-white/20 text-white placeholder:text-white/60 focus:bg-white/30"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Articles */}
        {featuredBlogs.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Featured Articles</h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredBlogs.map((blog) => (
                <Card key={blog.id} className="overflow-hidden group hover:shadow-lg transition-smooth">
                  <div className="relative overflow-hidden">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-smooth"
                    />
                    <Badge className="absolute top-4 left-4 bg-primary">
                      Featured
                    </Badge>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Badge variant="secondary">{blog.category}</Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(blog.publishedAt)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{blog.readTime}</span>
                      </div>
                    </div>
                    
                    <Link to={`/blog/${blog.id}`}>
                      <h3 className="text-xl font-bold text-foreground hover:text-primary transition-base mb-3 line-clamp-2">
                        {blog.title}
                      </h3>
                    </Link>
                    
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {blog.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={blog.author.avatar} />
                          <AvatarFallback>{blog.author.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{blog.author.name}</p>
                          <p className="text-xs text-muted-foreground">{blog.author.role}</p>
                        </div>
                      </div>
                      
                      <Button variant="ghost" size="sm" asChild>
                        <Link to={`/blog/${blog.id}`}>
                          Read More
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Filters */}
        <section className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Filter by category:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* All Articles */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-8">All Articles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularBlogs.map((blog) => (
              <Card key={blog.id} className="overflow-hidden group hover:shadow-lg transition-smooth">
                <div className="relative overflow-hidden">
                  <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
                  />
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <Badge variant="secondary" className="text-xs">{blog.category}</Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>
                  
                  <Link to={`/blog/${blog.id}`}>
                    <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-base mb-2 line-clamp-2">
                      {blog.title}
                    </h3>
                  </Link>
                  
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <Avatar className="w-6 h-6">
                      <AvatarImage src={blog.author.avatar} />
                      <AvatarFallback>{blog.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">{blog.author.name}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {formatDate(blog.publishedAt)}
                    </span>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/blog/${blog.id}`}>
                        Read More
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Articles
            </Button>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="mt-16 py-12 bg-secondary/30 rounded-2xl">
          <div className="max-w-2xl mx-auto text-center px-6">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Stay Updated
            </h3>
            <p className="text-muted-foreground mb-6">
              Subscribe to our newsletter to get the latest articles and updates delivered to your inbox.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}