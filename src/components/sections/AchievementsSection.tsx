import { useEffect, useRef, useState } from "react";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { Calendar, MapPin, Users, Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import divyanshuCert from "@/assets/achievments/Divyanshu Chauhan.jpg";
import aaratiCert from "@/assets/achievments/aarat.png";
import mihirCert from "@/assets/achievments/mihir.jpg";
import vineetCert from "@/assets/achievments/Vineet Panwar.jpg";
import abhayCert from "@/assets/achievments/Abhay Pratap Yadav.jpg";

interface Achievement {
  id: string;
  title: string;
  participant: string;
  conference: string;
  date: string;
  location: string;
  highlight: string;
  image: string;
  certificateUrl?: string;
}

const achievements: Achievement[] = [
  {
    id: "ach-1",
    title: "Design of Smart AI Exam Preparation SAAS System Using Next-Gen Technologies",
    participant: "Divyanshu Chauhan",
    conference: "ICAICCIT 2025 • Manav Rachna International Institute of Research and Studies",
    date: "31 Oct – 1 Nov 2025",
    location: "Faridabad, India",
    highlight: "Presented an AI-powered SaaS platform for adaptive exam preparation at the 3rd International Conference on Advances in Computing, Communication and Information Technology.",
    image: divyanshuCert,
    certificateUrl: divyanshuCert
  },
  {
    id: "ach-2",
    title: "Design and Development of an AI-Augmented Web Analytics and Heatmap System",
    participant: "Aarati Batra",
    conference: "ICDISS 2025 • Manav Rachna International Institute of Research and Studies",
    date: "14 – 15 Nov 2025",
    location: "Faridabad, India",
    highlight: "Delivered insights on real-time user behaviour analytics with AI-driven heatmaps at the International Conference on Digital Innovation for Sustainable Solutions.",
    image: aaratiCert,
    certificateUrl: aaratiCert
  },
  {
    id: "ach-3",
    title: "Voice Sense: Designing a Robust Emotion Detection System",
    participant: "Mihir Mishra",
    conference: "IC3I 2024 • Amity University Uttar Pradesh",
    date: "18 – 20 Sep 2024",
    location: "Greater Noida, India",
    highlight: "Showcased a multi-modal speech processing framework for emotion detection at the International Conference on Contemporary Computing and Informatics.",
    image: mihirCert,
    certificateUrl: mihirCert
  },
  {
    id: "ach-4",
    title: "Optimizing Traffic Management Through Genetic Algorithm",
    participant: "Vineet Panwar",
    conference: "ICAICCIT 2025 • Manav Rachna International Institute of Research and Studies",
    date: "31 Oct – 1 Nov 2025",
    location: "Faridabad, India",
    highlight: "Introduced evolutionary optimisation strategies for urban traffic flow during ICAICCIT 2025 technical sessions.",
    image: vineetCert,
    certificateUrl: vineetCert
  },
  {
    id: "ach-5",
    title: "Blockchain-Driven Video Game with Secure Asset Management",
    participant: "Abhay Pratap Yadav",
    conference: "ICAICCIT 2025 • Manav Rachna International Institute of Research and Studies",
    date: "31 Oct – 1 Nov 2025",
    location: "Faridabad, India",
    highlight: "Proposed a blockchain architecture that safeguards in-game digital assets for next-generation gaming experiences.",
    image: abhayCert,
    certificateUrl: abhayCert
  }
];

interface AchievementCardProps {
  achievement: Achievement;
  index: number;
}

const AchievementCard = ({ achievement, index }: AchievementCardProps) => {
  const isEven = index % 2 === 0;
  const [visible, setVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 250);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [index]);

  return (
    <div ref={cardRef} className={`flex flex-col lg:flex-row items-center gap-8 ${!isEven ? "lg:flex-row-reverse" : ""}`}>
      <div className="hidden lg:flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0" />
        <div className="w-0.5 h-24 bg-primary/20 mt-4" />
      </div>

      <div
        data-reveal
        data-reveal-direction={isEven ? "right" : "left"}
        data-reveal-delay={`${index * 200}`}
        className={`w-full lg:basis-7/12 grid items-center ${isEven ? "lg:justify-start" : "lg:justify-end"} transition-all duration-1000 ease-out`}
      >
        <div className="relative overflow-hidden rounded-2xl bg-slate-800/80 backdrop-blur-md border border-slate-600/30 hover:border-primary/50 hover:bg-slate-700/80 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/25 p-6 group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30 backdrop-blur-sm">
                <Award className="h-3 w-3" /> Conference Recognition
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/90 text-white shadow">Presented</span>
            </div>
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={achievement.image}
                alt={achievement.title}
                className={`object-cover w-full transition-transform duration-700 group-hover:scale-105 rounded-xl ${visible ? "opacity-100" : "opacity-0"}`}
                style={{ maxHeight: "32rem" }}
              />
            </div>
          </div>
        </div>
      </div>

      <div
        data-reveal
        data-reveal-direction={isEven ? "left" : "right"}
        data-reveal-delay={`${index * 200 + 120}`}
        className="w-full lg:basis-5/12 space-y-8 transition-all duration-1000 ease-out"
      >
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-3xl font-display font-bold text-white leading-tight">
              {achievement.title}
            </h3>
            <p className="text-lg text-primary/80 font-semibold">{achievement.conference}</p>
            <div className="space-y-4">
              <div className="flex items-center text-slate-300">
                <div className="p-2 bg-primary/20 rounded-lg mr-4">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <span className="text-lg font-medium">{achievement.participant}</span>
              </div>
              <div className="flex items-center text-slate-300">
                <div className="p-2 bg-primary/20 rounded-lg mr-4">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <span className="text-lg font-medium">{achievement.date}</span>
              </div>
              <div className="flex items-center text-slate-300">
                <div className="p-2 bg-primary/20 rounded-lg mr-4">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <span className="text-lg font-medium">{achievement.location}</span>
              </div>
            </div>
          </div>

          <p className="text-slate-300 leading-relaxed text-lg max-w-xl">
            {achievement.highlight}
          </p>
        </div>

        <div className="flex gap-4 pt-4">
          {achievement.certificateUrl && (
            <Button
              variant="outline"
              className="border-primary/40 hover:bg-primary/10"
              onClick={() => window.open(achievement.certificateUrl, "_blank")}
            >
              View Certificate
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export const AchievementsSection = () => {
  const [timelineVisible, setTimelineVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lightTimelineGradient = "from-[#60a5fa] via-[#3b82f6] to-[#60a5fa]";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimelineVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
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

  return (
    <section ref={sectionRef} id="achievements" className="py-24 scroll-offset relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.05),transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedHeading className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-6 py-3 mb-6">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary font-medium text-sm">Research & Recognition</span>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          </div>
          <h2 className="text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Our <span className="text-primary">Achievements</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Celebrating IEEE-DTC scholars who showcase innovation and excellence on national and international stages.
          </p>
        </AnimatedHeading>

        <div className="relative">
          <div ref={timelineRef} className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full hidden lg:block">
            <div
              className={`w-1 h-full bg-gradient-to-b ${lightTimelineGradient} dark:from-primary/20 dark:via-primary/60 dark:to-primary/20 transition-all duration-2000 ${timelineVisible ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"}`}
              style={{ transformOrigin: "top" }}
            ></div>
          </div>

          <div className="space-y-20">
            {achievements.map((achievement, index) => (
              <AchievementCard key={achievement.id} achievement={achievement} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
