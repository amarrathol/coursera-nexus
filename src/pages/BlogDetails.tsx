import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { 
  Calendar, 
  Clock, 
  Share2, 
  Bookmark, 
  ArrowLeft, 
  ThumbsUp, 
  MessageCircle,
  Twitter,
  Linkedin,
  Facebook
} from 'lucide-react';

export default function BlogDetails() {
  const { id } = useParams();

  // Mock blog data - in real app, fetch based on id
  const blog = {
    id: '1',
    title: 'The Future of Web Development: Trends to Watch in 2024',
    excerpt: 'Explore the latest trends and technologies shaping the future of web development, from AI-powered tools to new frameworks.',
    content: `
      <p>The web development landscape is constantly evolving, and 2024 promises to bring exciting new trends and technologies that will reshape how we build and interact with web applications.</p>
      
      <h2>1. AI-Powered Development Tools</h2>
      <p>Artificial Intelligence is revolutionizing the development process. From code completion to automated testing, AI tools are becoming indispensable for modern developers.</p>
      
      <h3>GitHub Copilot and Beyond</h3>
      <p>AI-powered code assistants like GitHub Copilot are just the beginning. We're seeing the emergence of more sophisticated tools that can:</p>
      <ul>
        <li>Generate entire components from natural language descriptions</li>
        <li>Automatically optimize code for performance</li>
        <li>Detect and fix security vulnerabilities</li>
        <li>Create comprehensive test suites</li>
      </ul>
      
      <h2>2. The Rise of Edge Computing</h2>
      <p>Edge computing is bringing computation closer to users, resulting in faster, more responsive applications. This trend is particularly important for:</p>
      <ul>
        <li>Real-time applications</li>
        <li>IoT devices</li>
        <li>Content delivery</li>
        <li>Mobile applications</li>
      </ul>
      
      <h2>3. Web3 and Decentralized Applications</h2>
      <p>The move towards decentralization continues to gain momentum. Web3 technologies are enabling new types of applications that prioritize user ownership and privacy.</p>
      
      <h2>4. Improved Performance and Core Web Vitals</h2>
      <p>Google's Core Web Vitals have become crucial ranking factors, pushing developers to focus more on performance optimization. New tools and techniques are emerging to help developers achieve better scores.</p>
      
      <h2>Conclusion</h2>
      <p>The future of web development is bright and full of opportunities. By staying updated with these trends and continuously learning, developers can build better, more efficient, and more user-friendly applications.</p>
    `,
    coverImage: '/placeholder.svg',
    author: {
      name: 'Sarah Johnson',
      avatar: '/placeholder.svg',
      role: 'Senior Developer',
      bio: 'Sarah is a senior full-stack developer with over 10 years of experience in web development. She specializes in React, Node.js, and modern web technologies.',
    },
    category: 'Web Development',
    tags: ['JavaScript', 'React', 'AI', 'Trends', 'Web3'],
    publishedAt: '2024-01-15',
    readTime: '8 min read',
    likes: 142,
    comments: 23,
  };

  const relatedBlogs = [
    {
      id: '2',
      title: 'Mastering React Hooks: A Complete Guide',
      excerpt: 'Learn everything about React Hooks with practical examples.',
      coverImage: '/placeholder.svg',
      readTime: '10 min read',
    },
    {
      id: '3',
      title: 'Building Scalable Node.js Applications',
      excerpt: 'Best practices for creating maintainable backend services.',
      coverImage: '/placeholder.svg',
      readTime: '12 min read',
    },
    {
      id: '4',
      title: 'CSS Grid vs Flexbox: When to Use What',
      excerpt: 'A comprehensive comparison of modern CSS layout techniques.',
      coverImage: '/placeholder.svg',
      readTime: '6 min read',
    },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-8">
          <Button variant="ghost" asChild>
            <Link to="/blogs">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>
          </Button>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <article>
              {/* Article Header */}
              <header className="mb-8">
                <div className="flex items-center gap-4 mb-6">
                  <Badge>{blog.category}</Badge>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(blog.publishedAt)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{blog.readTime}</span>
                  </div>
                </div>

                <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                  {blog.title}
                </h1>

                <p className="text-xl text-muted-foreground mb-8">
                  {blog.excerpt}
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={blog.author.avatar} />
                      <AvatarFallback>{blog.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{blog.author.name}</p>
                      <p className="text-sm text-muted-foreground">{blog.author.role}</p>
                    </div>
                  </div>

                  {/* Social Share */}
                  <div className="hidden sm:flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Bookmark className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </div>
              </header>

              {/* Featured Image */}
              <div className="mb-8">
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  className="w-full h-[400px] object-cover rounded-xl"
                />
              </div>

              {/* Article Content */}
              <div 
                className="prose prose-lg max-w-none mb-8"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />

              {/* Tags */}
              <div className="mb-8">
                <h4 className="font-semibold mb-4">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {blog.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Engagement */}
              <div className="flex items-center justify-between py-6 border-t border-b">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm">
                    <ThumbsUp className="w-4 h-4 mr-2" />
                    {blog.likes} Likes
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    {blog.comments} Comments
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground mr-2">Share:</span>
                  <Button variant="ghost" size="sm">
                    <Twitter className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Linkedin className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Facebook className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Author Bio */}
              <Card className="mt-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={blog.author.avatar} />
                      <AvatarFallback>{blog.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold mb-1">{blog.author.name}</h4>
                      <p className="text-muted-foreground text-sm mb-3">{blog.author.role}</p>
                      <p className="text-sm text-muted-foreground">{blog.author.bio}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-8">
              {/* Related Articles */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Related Articles</h3>
                  <div className="space-y-4">
                    {relatedBlogs.map((relatedBlog) => (
                      <Link
                        key={relatedBlog.id}
                        to={`/blog/${relatedBlog.id}`}
                        className="block group"
                      >
                        <div className="flex gap-3">
                          <img
                            src={relatedBlog.coverImage}
                            alt={relatedBlog.title}
                            className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-base line-clamp-2 mb-1">
                              {relatedBlog.title}
                            </h4>
                            <p className="text-xs text-muted-foreground mb-1 line-clamp-2">
                              {relatedBlog.excerpt}
                            </p>
                            <span className="text-xs text-muted-foreground">
                              {relatedBlog.readTime}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter */}
              <Card>
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold mb-2">Stay Updated</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get the latest articles delivered to your inbox.
                  </p>
                  <Button className="w-full">Subscribe</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}