import { Github, Linkedin, Mail, Heart, Code } from 'lucide-react';
const Footer = () => {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-background border-t border-primary/20 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="font-mono font-bold text-xl gradient-text">
                CodeWithVaraprasad
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Data Scientist passionate about transforming data into actionable insights. 
                Building the future with AI and machine learning.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="font-mono font-semibold text-primary">
                Quick Links
              </h3>
              <nav className="grid grid-cols-2 gap-2">
                {[{
                href: '#about',
                label: 'About'
              }, {
                href: '#projects',
                label: 'Projects'
              }, {
                href: '#skills',
                label: 'Skills'
              }, {
                href: '#blog',
                label: 'Blog'
              }, {
                href: '#contact',
                label: 'Contact'
              }, {
                href: '#resume',
                label: 'Resume'
              }].map(link => <a key={link.href} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 font-mono">
                    {link.label}
                  </a>)}
              </nav>
            </div>

            {/* Social & Contact */}
            <div className="space-y-4">
              <h3 className="font-mono font-semibold text-primary">
                Let's Connect
              </h3>
              <div className="flex space-x-4">
                {[{
                icon: <Github className="w-5 h-5" />,
                href: "https://github.com/vara0715",
                label: "GitHub"
              }, {
                icon: <Linkedin className="w-5 h-5" />,
                href: "https://www.linkedin.com/in/varaprasad2001",
                label: "LinkedIn"
              }, {
                icon: <Mail className="w-5 h-5" />,
                href: "mailto:varaprasad20000715@gmail.com",
                label: "Email"
              }].map((social, index) => <a key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-card/30 border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/50 hover:neon-glow transition-all duration-300" aria-label={social.label}>
                    {social.icon}
                  </a>)}
              </div>
              
              <div className="text-sm text-muted-foreground">
                <p>📧 varaprasad20000715@gmail.com</p>
                <p>📍 Hyderabad, India</p>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-primary/10 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">

              {/* Copyright */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>© {currentYear} CodeWithVaraprasad</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  Built with <Heart className="w-3 h-3 text-primary" /> and <Code className="w-3 h-3 text-primary" />
                </span>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 text-center">
              <p className="text-xs text-muted-foreground font-mono">
                Powered by React + TypeScript + Tailwind CSS + Framer Motion
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;