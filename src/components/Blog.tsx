import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts, getFeaturedPosts, getRecentPosts } from '@/data/blogPosts';

const Blog = () => {
  const featuredPosts = getFeaturedPosts();
  const recentPosts = getRecentPosts();

  const categories = ["All", "Data Engineering", "AI/ML", "SQL Tips", "Case Studies", "Data Analytics", "DataOps", "Data Science"];

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "Data Engineering": "bg-data-blue",
      "AI/ML": "bg-data-purple",
      "SQL Tips": "bg-data-cyan",
      "Case Studies": "bg-data-green",
      "Data Analytics": "bg-data-orange",
      "DataOps": "bg-data-pink",
      "Data Science": "bg-data-green",
    };
    return colors[category] || "bg-primary";
  };

  return (
    <section id="blog" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">
              <span className="gradient-text">#FromMyNotebook</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Thoughts, tutorials, and behind-the-scenes of my projects. Sharing knowledge from the trenches of data science.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                size="sm"
                className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground font-mono text-xs"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Featured Posts */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6 font-mono text-primary">
              Featured Articles
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPosts.map((post, index) => (
                <Link key={index} to={`/blog/${post.id}`} className="block">
                  <Card className="bg-card/50 backdrop-blur-sm neon-border hover:neon-glow transition-all duration-300 group h-full">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={`${getCategoryColor(post.category)} text-background text-xs`}>
                        {post.category}
                      </Badge>
                      <div className="flex items-center text-xs text-muted-foreground font-mono">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                    </div>
                    <CardTitle className="font-mono text-lg group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground font-mono">
                        {post.readTime}
                      </span>
                      <Button size="sm" variant="ghost" className="text-primary hover:text-primary/80 group">
                        Read More
                        <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              ))}
            </div>
          </div>

          {/* All Posts */}
          <div>
            <h3 className="text-xl font-semibold mb-6 font-mono text-primary">
              Recent Posts
            </h3>
            <div className="space-y-4">
              {recentPosts.map((post, index) => (
                <Link key={index} to={`/blog/${post.id}`} className="block">
                  <Card className="bg-card/30 backdrop-blur-sm border-border hover:border-primary/40 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={`${getCategoryColor(post.category)} text-background text-xs`}>
                            {post.category}
                          </Badge>
                          <div className="flex items-center text-xs text-muted-foreground font-mono">
                            <Calendar className="w-3 h-3 mr-1" />
                            {new Date(post.date).toLocaleDateString()}
                          </div>
                          <span className="text-xs text-muted-foreground font-mono">
                            • {post.readTime}
                          </span>
                        </div>
                        <h4 className="font-mono text-lg mb-2 group-hover:text-primary transition-colors">
                          {post.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {post.excerpt}
                        </p>
                      </div>
                      <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground group">
                        <BookOpen className="w-3 h-3 mr-1" />
                        Read
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button className="btn-outline-neon">
              View All Articles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;