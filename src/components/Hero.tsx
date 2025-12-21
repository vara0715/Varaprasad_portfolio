import { Button } from '@/components/ui/button';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-start items-center text-center relative overflow-hidden bg-white text-black pt-16 md:pt-20">
      {/* Floating Elements (subtle) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1
            className="
              text-4xl
              sm:text-5xl md:text-6xl
              font-extrabold
              tracking-tight
              text-gray-900
              leading-tight
              mb-4
            "
            style={{ lineHeight: 1.02 }} /* tight visual for big headings */
          >
            DataForge by <span className="text-blue-600">Varaprasad</span>
          </h1>

          {/* Role (subtitle) */}
          <div className="text-lg md:text-xl text-primary font-mono mb-4 tracking-wide">
            Data Scientist | Data Engineer | Data Analyst
          </div>

          {/* Tagline */}
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-xl mx-auto leading-relaxed">
            Transforming data into decisions — powered by AI and curiosity.
          </p>

          {/* Code Block */}
          <div className="bg-gray-100 border border-gray-300 rounded-lg p-6 mb-8 text-left max-w-md mx-auto font-mono text-sm text-gray-800 shadow">
            <div className="text-green-700 mb-2"># Data Science — Machine Learning models</div>
            <div className="text-blue-700">import pandas as pd</div>
            <div className="text-purple-700">from sklearn.model_selection import train_test_split</div>
            <div className="text-orange-600">model = Pipeline([</div>
            <div className="text-gray-800 ml-4">'transform', StandardScaler(),</div>
            <div className="text-gray-800 ml-4">'predict', XGBoostRegressor()</div>
            <div className="text-orange-600">])</div>
            <div className="text-green-700"># Ready to deploy</div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button asChild>
              <a
                href="/projects"
                aria-label="View Projects"
                className="inline-flex items-center px-4 py-2 rounded-md bg-black text-white"
              >
                <ArrowRight className="mr-2 h-4 w-4" />
                View Projects
              </a>
            </Button>

            <Button asChild variant="outline">
              <a
                href="/resume.pdf"
                download
                aria-label="Download Resume"
                className="inline-flex items-center px-4 py-2 rounded-md border"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
