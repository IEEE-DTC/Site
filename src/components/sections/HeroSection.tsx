import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Award, Calendar, Star, Sparkles } from "lucide-react";
import AnimatedHeroTitle from "@/components/AnimatedHeroTitle";
import AnimatedLooperTitle from "@/components/AnimatedLooperTitle";
import { InteractiveBackground } from "@/components/InteractiveBackground";

const galleryImages = [
  "/images/event-photo-1.jpg",
  "/images/event-photo-2.jpg", 
  "/images/event-photo-3.jpg"
];

const whyJoinReasons = [
  {
    icon: Users,
    title: "Global Network",
    description: "Join a worldwide community of 400,000+ members across 160+ countries",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Award,
    title: "Professional Growth", 
    description: "Access exclusive workshops, certifications, and career opportunities",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Calendar,
    title: "Cutting-edge Events",
    description: "Participate in technical seminars, hackathons, and innovation challenges",
    gradient: "from-orange-500 to-red-500"
  }
];

// Floating particles component
const FloatingParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(20)].map((_, i) => (
      <div
        key={i}
        className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${3 + Math.random() * 4}s`
        }}
      />
    ))}
  </div>
);

export const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen flex items-center scroll-offset overflow-hidden">
      {/* Interactive Background Animation */}
      <InteractiveBackground />
      
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.1),transparent_50%)]" />
      </div>

      {/* Floating particles */}
      <FloatingParticles />

      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59,130,246,0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Hero Content */}
          <div data-reveal data-reveal-direction="up" className={`space-y-8`}>
            {/* Animated title with gradient text */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                </div>
                <span className="text-primary font-medium tracking-wide">IEEE Student Branch</span>
              </div>
              
              <AnimatedLooperTitle
                text="IEEE-DTC Student Branch"
                baseDelay={70}
                loop={true}
                loopDelay={1000}
                dropDuration={520}
              />
              
              <p className="text-xl text-slate-300 leading-relaxed max-w-xl animate-fade-up" style={{ animationDelay: '0.3s' }}>
                Delhi Technical Campus • Advancing Technology for Humanity
              </p>
            </div>

            {/* Enhanced CTA buttons */}
            <div data-reveal data-reveal-direction="up" data-reveal-delay="200" className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <Button 
                size="lg" 
                className="group relative overflow-hidden bg-gradient-to-r from-primary to-blue-600 text-white hover:from-blue-600 hover:to-primary shadow-2xl hover:shadow-primary/25 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl px-8 py-4 text-lg font-semibold btn-shine"
              >
                <span className="relative z-10 flex items-center">
                  Join Our Community
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="group border-2 border-primary/30 text-primary hover:bg-primary hover:text-white hover:border-primary shadow-lg hover:shadow-primary/25 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl px-8 py-4 text-lg font-semibold backdrop-blur-sm"
              >
                <span className="flex items-center">
                  Explore Events
                  <Calendar className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </span>
              </Button>
            </div>

            {/* Enhanced Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-8">
              {[
                { number: "500+", label: "Members", icon: Users },
                { number: "50+", label: "Events", icon: Calendar },
                { number: "10+", label: "Years Active", icon: Star }
              ].map((stat, index) => (
                <div data-reveal data-reveal-direction="up" data-reveal-delay={`${300 + index * 100}`}
                  key={index}
                  className={`group relative p-4 sm:p-6 rounded-2xl bg-slate-800/80 backdrop-blur-md border border-slate-600/30 hover:border-primary/50 hover:bg-slate-700/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/25`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 text-center">
                    <div className="flex justify-center mb-3">
                      <div className="p-3 bg-primary/20 rounded-xl group-hover:bg-primary/30 transition-colors duration-300">
                        <stat.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1 group-hover:text-primary transition-colors duration-300">
                      {stat.number}
                    </div>
                    <div className="text-sm text-slate-300 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Why Join IEEE Section */}
          <div data-reveal data-reveal-direction="up" data-reveal-delay="150" className={`space-y-8`}>
            <div className="text-center lg:text-left">
              <h2 className="text-4xl font-display font-bold text-white mb-4">
                Why Join <span className="text-primary">IEEE?</span>
              </h2>
              <p className="text-slate-300 text-lg">Discover the benefits of being part of the world's largest technical professional organization</p>
            </div>
            
            <div className="space-y-6">
              {whyJoinReasons.map((reason, index) => (
                <div 
                  key={index}
                  className="group relative p-6 rounded-2xl bg-slate-800/80 backdrop-blur-md border border-slate-600/30 hover:border-primary/50 hover:bg-slate-700/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/25 animate-fade-up"
                  style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 flex items-start space-x-4">
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${reason.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <reason.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                        {reason.title}
                      </h3>
                      <p className="text-slate-300 leading-relaxed text-base">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};