import { Target, Eye, Users, Lightbulb, TrendingUp, Globe, Award, BookOpen } from "lucide-react";
import { AnimatedHeading } from "@/components/AnimatedHeading";

const highlights = [
  {
    icon: Users,
    title: "Student Community",
    description: "Building a thriving community of engineering students passionate about technology and innovation.",
    gradient: "from-blue-500 to-cyan-500",
    stats: "500+ Members"
  },
  {
    icon: Lightbulb,
    title: "Innovation Hub",
    description: "Fostering creativity and technical excellence through hands-on projects and research initiatives.",
    gradient: "from-purple-500 to-pink-500",
    stats: "50+ Projects"
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Providing pathways for professional development and industry connections.",
    gradient: "from-orange-500 to-red-500",
    stats: "100+ Placements"
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Connecting with IEEE members worldwide for collaboration and knowledge sharing.",
    gradient: "from-green-500 to-emerald-500",
    stats: "160+ Countries"
  }
];

const achievements = [
  { number: "15+", label: "Years of Excellence", icon: Award },
  { number: "100+", label: "Technical Workshops", icon: BookOpen },
  { number: "25+", label: "Industry Partners", icon: Users },
  { number: "1000+", label: "Students Impacted", icon: TrendingUp }
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 scroll-offset relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.05),transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Enhanced Header */}
        <AnimatedHeading className="text-center mb-20" />
        <div data-reveal data-reveal-direction="up" className="text-center mb-20" style={{ transitionDelay: '0.1s' }}>
          <div data-reveal data-reveal-direction="up" className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-6 py-3 mb-6" style={{ transitionDelay: '0.2s' }}>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary font-medium text-sm">About Us</span>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          </div>
          
          <h2 data-reveal data-reveal-direction="up" className="text-5xl lg:text-6xl font-display font-bold text-white mb-6" style={{ transitionDelay: '0.3s' }}>
            About <span className="text-primary">IEEE-DTC</span>
          </h2>
          <p data-reveal data-reveal-direction="up" className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed" style={{ transitionDelay: '0.4s' }}>
            Empowering the next generation of engineers and technologists at Delhi Technical Campus through 
            innovation, collaboration, and excellence in technology.
          </p>
        </div>

        {/* Main Description with Enhanced Layout */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <div className="space-y-8">
            <div data-reveal data-reveal-direction="up" className="space-y-6" style={{ transitionDelay: '0.5s' }}>
              <h3 data-reveal data-reveal-direction="up" className="text-3xl font-display font-bold text-white mb-6" style={{ transitionDelay: '0.6s' }}>
                Our <span className="text-primary">Story</span>
              </h3>
              <p data-reveal data-reveal-direction="up" className="text-lg text-slate-300 leading-relaxed" style={{ transitionDelay: '0.7s' }}>
                The IEEE Student Branch at Delhi Technical Campus is a vibrant community dedicated to 
                advancing technology for humanity. We serve as the local chapter of the world's largest 
                technical professional organization, bringing together students, faculty, and industry 
                professionals in the pursuit of technological excellence.
              </p>
              <p data-reveal data-reveal-direction="up" className="text-lg text-slate-300 leading-relaxed" style={{ transitionDelay: '0.8s' }}>
                Since our establishment, we have been committed to providing our members with 
                opportunities for professional development, networking, and hands-on technical experience. 
                Through workshops, seminars, competitions, and collaborative projects, we bridge the gap 
                between academic learning and industry application.
              </p>
            </div>

            {/* Achievement Stats */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  data-reveal
                  data-reveal-direction="up"
                  data-reveal-delay={`${900 + index * 150}`}
                  className="group text-center p-4 rounded-xl bg-slate-800/80 backdrop-blur-sm border border-slate-600/30 hover:border-primary/50 hover:bg-slate-700/80 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/25"
                >
                  <div className="flex justify-center mb-3">
                    <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors duration-300">
                      <achievement.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors duration-300">
                    {achievement.number}
                  </div>
                  <div className="text-sm text-slate-300 font-medium">{achievement.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Highlights */}
          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                data-reveal
                data-reveal-direction={index % 2 === 0 ? 'left' : 'right'}
                data-reveal-delay={`${200 + index * 100}`}
                className="group relative p-6 rounded-2xl bg-slate-800/80 backdrop-blur-md border border-slate-600/30 hover:border-primary/50 hover:bg-slate-700/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/25"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex items-start space-x-4">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${highlight.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <highlight.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 data-reveal data-reveal-direction="up" data-reveal-delay={`${1600 + index * 150}`} className="text-xl font-semibold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                      {highlight.title}
                    </h3>
                    <p data-reveal data-reveal-direction="up" data-reveal-delay={`${1700 + index * 150}`} className="text-slate-300 leading-relaxed mb-3">
                      {highlight.description}
                    </p>
                    <div data-reveal data-reveal-direction="up" data-reveal-delay={`${1800 + index * 150}`} className="text-sm font-medium text-primary">{highlight.stats}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Mission */}
          <div data-reveal data-reveal-direction="up" data-reveal-delay="800" className="group relative p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 hover:border-primary/30 hover:bg-white/20 transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/25">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative z-10 text-center">
              <div className="p-6 bg-gradient-to-br from-primary to-blue-600 rounded-full w-fit mx-auto mb-8 group-hover:scale-110 transition-transform duration-500">
                <Target className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-3xl font-display font-bold text-white mb-6 group-hover:text-primary transition-colors duration-500">
                Our Mission
              </h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                To foster technological innovation and excellence among students at Delhi Technical Campus, 
                while building bridges between academia and industry. We strive to develop future leaders 
                who will advance technology for the betterment of humanity.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div data-reveal data-reveal-direction="up" data-reveal-delay="1000" className="group relative p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 hover:border-primary/30 hover:bg-white/20 transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/25">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative z-10 text-center">
              <div className="p-6 bg-gradient-to-br from-blue-600 to-primary rounded-full w-fit mx-auto mb-8 group-hover:scale-110 transition-transform duration-500">
                <Eye className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-3xl font-display font-bold text-white mb-6 group-hover:text-primary transition-colors duration-500">
                Our Vision
              </h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                To be the premier student organization at Delhi Technical Campus, recognized for our 
                contributions to technological advancement, professional development, and community impact. 
                We envision a future where our members lead innovation across all fields of engineering.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div data-reveal data-reveal-direction="up" data-reveal-delay="1200" className="text-center">
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-primary/20 to-blue-600/20 border border-primary/30 rounded-2xl px-8 py-6 backdrop-blur-md">
            <div className="p-3 bg-primary rounded-full">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div className="text-left">
              <h4 className="text-xl font-semibold text-white">Ready to Join IEEE-DTC?</h4>
              <p className="text-slate-300">Become part of our innovative community today!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};