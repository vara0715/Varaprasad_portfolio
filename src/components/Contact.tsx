import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Github, Linkedin, Mail, Send, Download } from 'lucide-react';

const Contact = () => {
  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      href: "https://github.com/vara0715",
      color: "hover:text-data-cyan"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/varaprasad2001",
      color: "hover:text-data-blue"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      href: "mailto:varaprasad20000715@gmail.com",
      color: "hover:text-data-purple"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ready to collaborate on your next data science project? Let's build something amazing together.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="bg-card/50 backdrop-blur-sm neon-border">
              <CardHeader>
                <CardTitle className="font-mono text-xl">
                  Send Me a Message
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-mono text-sm">Name</Label>
                    <Input 
                      id="name" 
                      placeholder="Your Name"
                      className="bg-background/50 border-primary/30 focus:border-primary font-mono"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-mono text-sm">Email</Label>
                    <Input 
                      id="email" 
                      type="email"
                      placeholder="your.email@example.com"
                      className="bg-background/50 border-primary/30 focus:border-primary font-mono"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="subject" className="font-mono text-sm">Subject</Label>
                  <Input 
                    id="subject" 
                    placeholder="Project Collaboration"
                    className="bg-background/50 border-primary/30 focus:border-primary font-mono"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message" className="font-mono text-sm">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell me about your project or just say hello..."
                    rows={6}
                    className="bg-background/50 border-primary/30 focus:border-primary font-mono resize-none"
                  />
                </div>

                <Button className="btn-neon w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </CardContent>
            </Card>

            {/* Contact Info & Social */}
            <div className="space-y-8">
              {/* Contact Details */}
              <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
                <CardContent className="p-6">
                  <h3 className="font-mono text-lg font-semibold mb-6 gradient-text">
                    Let's Connect
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="text-center p-6 bg-muted/20 rounded-lg">
                      <div className="text-2xl font-mono gradient-text mb-2">
                        Open to Opportunities
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Currently seeking new challenges in Data Science, ML Engineering, and Analytics roles
                      </p>
                    </div>

                    {/* Social Links */}
                    <div className="space-y-4">
                      <h4 className="font-mono text-sm font-semibold text-primary">
                        Connect with me
                      </h4>
                      <div className="grid gap-3">
                        {socialLinks.map((link, index) => (
                          <a
                            key={index}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-primary/20 hover:border-primary/50 transition-all duration-300 group ${link.color}`}
                          >
                            <span className="group-hover:scale-110 transition-transform">
                              {link.icon}
                            </span>
                            <span className="font-mono text-sm">
                              {link.label}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Resume Download */}
                    <div className="pt-6 border-t border-primary/20">
                      <Button className="btn-outline-neon w-full">
                        <Download className="w-4 h-4 mr-2" />
                        Download Resume
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Code Snippet */}
              <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
                <CardContent className="p-6">
                  <div className="bg-background/50 rounded-lg p-4 font-mono text-sm">
                    <div className="text-data-green mb-2"># Quick Connect</div>
                    <div className="text-data-cyan">import contact</div>
                    <div className="text-data-purple">from varaprasad import skills</div>
                    <div className="text-foreground mb-2"></div>
                    <div className="text-data-orange">if project.needs_data_science():</div>
                    <div className="text-muted-foreground ml-4">contact.send_message()</div>
                    <div className="text-muted-foreground ml-4">skills.deploy_to_production()</div>
                    <div className="text-data-green mt-2"># Let's build something amazing! 🚀</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;