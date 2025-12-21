import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Cloud, BarChart3, Brain, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Programming",
      skills: ["Python", "SQL"],
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "Cloud Platforms",
      skills: ["Microsoft Azure", "Snowflake"],
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Analytics & BI",
      skills: ["Power BI", "SSRS", "Tableau"],
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI / ML",
      skills: ["Scikit-learn", "Pandas","Numpy", "TensorFlow","PyTorch","OpenCV","NLTK","Matplotlib","Seaborn","Mlops"],
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Big Data",
      skills: ["Apache Spark", "Kafka", "Databricks"],
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: "Tools & DevOps",
      skills: ["Git", "Docker", "Azure DevOps"],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-mono">
          Skills & <span className="gradient-text">Technologies</span>
        </h2>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-sm border border-border hover:shadow-md transition-all"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-mono text-lg">
                  {category.icon}
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm font-mono text-foreground">
                  {category.skills.map((skill) => (
                    <li key={skill}>• {skill}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
