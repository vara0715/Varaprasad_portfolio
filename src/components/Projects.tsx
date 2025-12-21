import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Insurance Data Analytics Dashboard",
      description: "Interactive insights and KPIs with real-time data visualization using Power BI",
      techStack: ["Power BI", "SQL", "Python", "Azure"],
      tags: ["Data Analytics", "Dashboard"],
      featured: true
    },
    {
      title: "ETL Pipeline on Azure Data Factory",
      description: "End-to-end real-time data processing pipeline with automated workflows",
      techStack: ["Azure Data Factory", "Snowflake", "Python", "SQL"],
      tags: ["Data Engineering", "Cloud", "ETL"],
      featured: true
    },
    {
      title: "AI-Powered Risk Prediction",
      description: "Machine learning model for insurance fraud detection with 94% accuracy",
      techStack: ["Python", "TensorFlow", "Scikit-Learn", "Pandas"],
      tags: ["AI/ML", "Risk Analysis"],
      featured: true
    },
    {
      title: "DataOps CI/CD with Snowflake",
      description: "Automated deployment pipeline for data models using Azure DevOps",
      techStack: ["Azure DevOps", "Snowflake", "dbt", "Git"],
      tags: ["DataOps", "CI/CD", "Cloud"],
      featured: false
    },
    {
      title: "Customer Segmentation Analysis",
      description: "K-means clustering algorithm to identify customer patterns and behaviors",
      techStack: ["Python", "Scikit-Learn", "Matplotlib", "Seaborn"],
      tags: ["AI/ML", "Analytics"],
      featured: false
    },
    {
      title: "Endorsement Management System",
      description: "Automated system for policy endorsements with SQL and Python integration",
      techStack: ["Python", "SQL Server", "Flask", "HTML/CSS"],
      tags: ["Automation", "API Integration"],
      featured: false
    }
  ];

  const getTagColor = (tag: string) => {
    const colors: { [key: string]: string } = {
      "Data Analytics": "bg-data-cyan",
      "Data Engineering": "bg-data-blue",
      "AI/ML": "bg-data-purple",
      "Dashboard": "bg-data-green",
      "Cloud": "bg-data-orange",
      "ETL": "bg-data-pink",
      "Risk Analysis": "bg-primary",
      "DataOps": "bg-secondary",
      "CI/CD": "bg-accent",
      "Analytics": "bg-data-cyan",
      "Automation": "bg-data-green",
      "API Integration": "bg-data-blue"
    };
    return colors[tag] || "bg-muted";
  };

  return (
    <section id="projects" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-mono">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Showcasing real-world data science solutions and intelligent systems that drive business value
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className={`bg-card/50 backdrop-blur-sm border hover:neon-glow transition-all duration-300 group ${
                  project.featured ? 'neon-border' : 'border-border'
                }`}
              >
                <CardHeader>
                  <CardTitle className="font-mono text-lg mb-2">
                    {project.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs font-mono">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} className={`${getTagColor(tag)} text-background text-xs`}>
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="btn-neon flex-1">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      View Project
                    </Button>
                    <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      <Github className="w-3 h-3 mr-1" />
                      Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* View All Projects Button */}
          <div className="text-center mt-12">
            <Button className="btn-outline-neon">
              View All Projects on GitHub
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;