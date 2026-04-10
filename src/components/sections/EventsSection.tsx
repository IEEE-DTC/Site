import { Calendar, Clock, MapPin, Users, ExternalLink, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import webBiImg from "@/assets/web bi.jpg";
import techSagarImg from "@/assets/tech sagar.jpg";
import inauguralImg from "@/assets/inaugural.jpg";
import expertTalkImg from "@/assets/expert talk.jpeg";
import upcomingEventImg from "@/assets/Dr. Aakarsh Malhotra.jpeg";

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  status: "completed" | "upcoming";
  hasReport?: boolean;
  reportPdf?: string;
  registrationUrl?: string;
  category?: string;
}

const events: Event[] = [
  {
    id: "1",
    title: "Web-Bi Synergy Bootcamp",
    date: "February 18-19,2025",
    time: "1:20 PM - 4:00 PM",
    location: "Computer Centre, DTC Campus",
    description: "Hands-on workshop exploring the fundamentals of Web Development and PowerBI. Participants will work on real-world projects and learn industry best practices.",
    image: webBiImg,
    status: "completed",
    reportPdf: "/reports/Event_report_bootcamp.pdf"
  },
  {
    id: "2",

    title: "IEEE Student Chapter Inaugration Event",
    date: "February 20, 2025",
    time: "1:20 PM - 4:00 PM",
    location: "Seminar Hall, DTC Campus",
    description: "Inauguration of the IEEE Student Chapter at DTC with keynote speeches from industry leaders, networking opportunities, and a showcase of upcoming events and initiatives.",
    image: inauguralImg,
    status: "completed",
    reportPdf: "/reports/Event_report_inaugural_ceremony.pdf"
  },
  {
    id: "3",
    title: "Tech-सागर",
    date: "April, 2024",
    time: "9:00 PM - 10:00 PM",
    location: "Online Webinar",
    description: "Expert speakers from leading tech companies sharing insights on emerging computing paradigms, quantum computing, and the future of technology.",
    image: techSagarImg,
    status: "completed",
    reportPdf: "/reports/Event_report_tech_sagar_online.pdf"
  },
  {
    id: "4",
    title: "Expert Talk with Dr. Asheesh K. Singh",
    date: "October 2025",
    time: "2:00 PM - 4:00 PM",
    location: "Seminar Hall, DTC Campus",
    description: "An exclusive expert session with Dr. Asheesh K. Singh (Professor, MNNIT Allahabad & Ex-Vice Chair, IEEE India Council) was conducted last month to guide students on making informed career decisions. The 80-seat interactive talk provided clarity, mentorship, and actionable insights for students unsure about their next steps.",
    image: expertTalkImg,
    status: "completed",
    category: "Expert Talk"
  },
  {
    id: "5",
    title: "Turning Projects Into Research Papers",
    date: "April 10, 2026",
    time: "10:30 AM",
    location: "Seminar Hall, DTC Campus",
    description: "Speaker session by Dr. Aakarsh Malhotra (Director Data Science, Mastercard AI garage) on transforming ideas into research publications, scholarly publishing, and higher education pathways.",
    image: upcomingEventImg,
    status: "upcoming",
    registrationUrl: "#"
  }
];

interface EventCardProps {
  event: Event;
  index: number;
  isVisible: boolean;
}

const EventCard = ({ event, index, isVisible }: EventCardProps) => {
  const isEven = index % 2 === 0;
  const isExpertEvent = event.id === "4" || event.id === "5";
  const [cardVisible, setCardVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setCardVisible(true), index * 300);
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
    <div ref={cardRef} className={`flex flex-col lg:flex-row items-center gap-8 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
      {/* Timeline connector */}
      <div className="hidden lg:flex flex-col items-center">
        <div className={`w-4 h-4 rounded-full bg-primary flex-shrink-0 ${event.status === 'upcoming' ? 'animate-pulse' : ''}`}></div>
        <div className="w-0.5 h-24 bg-primary/20 mt-4"></div>
      </div>      {/* Enhanced Event Image Card */}
      <div data-reveal data-reveal-direction={isEven ? 'right' : 'left'} data-reveal-delay={`${index * 200}`}
           className={`w-full lg:basis-7/12 grid items-center justify-center ${isEven ? 'lg:justify-start' : 'lg:justify-end'} transition-all duration-1000 ease-out`}>
        <div className={`relative overflow-hidden rounded-2xl bg-slate-800/80 backdrop-blur-md border border-slate-600/30 hover:border-primary/50 hover:bg-slate-700/80 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/25 p-6 min-h-[44px] group ${isExpertEvent ? 'max-w-[420px] mx-auto lg:mx-0' : ''}`}>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            {/* Category Badge */}
            {event.category && (
              <div className="absolute top-6 left-6 z-20">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30 backdrop-blur-sm">
                  {event.category}
                </span>
              </div>
            )}
            {/* Status Badge */}
            <div className="absolute top-2 right-6 z-20">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                event.status === 'upcoming' 
                  ? 'bg-gradient-to-r from-primary to-blue-500 text-white shadow-lg' 
                  : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
              }`}>
                {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
              </span>
            </div>
            {/* Image Container */}
            <div className={`relative overflow-hidden rounded-xl ${isExpertEvent ? 'bg-slate-900/60 flex items-center justify-center' : ''}`}>
              <img
                src={event.image}
                alt={event.title}
                className={`w-full h-full transition-transform duration-700 rounded-xl ${isExpertEvent ? 'object-contain group-hover:scale-100' : 'object-cover group-hover:scale-105'}`}
                style={{ maxHeight: isExpertEvent ? '24rem' : '28rem' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Event Details */}
  <div data-reveal data-reveal-direction={isEven ? 'left' : 'right'} data-reveal-delay={`${index * 200 + 100}`}
       className={`w-full lg:basis-5/12 space-y-8 transition-all duration-1000 ease-out`}>
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-xl sm:text-3xl font-display font-bold text-white leading-tight group-hover:text-primary transition-colors duration-300">
              {event.title}
            </h3>
            
            {/* Event Meta Info */}
            <div className="space-y-4">
              <div className="flex items-center text-slate-300 group-hover:text-white transition-colors duration-300">
                <div className="p-2 bg-primary/20 rounded-lg mr-4 group-hover:bg-primary/30 transition-colors duration-300">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <span className="text-base sm:text-lg font-medium">{event.date}</span>
              </div>
              
              <div className="flex items-center text-slate-300 group-hover:text-white transition-colors duration-300">
                <div className="p-2 bg-primary/20 rounded-lg mr-4 group-hover:bg-primary/30 transition-colors duration-300">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <span className="text-base sm:text-lg font-medium">{event.time}</span>
              </div>
              
              <div className="flex items-center text-slate-300 group-hover:text-white transition-colors duration-300">
                <div className="p-2 bg-primary/20 rounded-lg mr-4 group-hover:bg-primary/30 transition-colors duration-300">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <span className="text-base sm:text-lg font-medium">{event.location}</span>
              </div>
            </div>
          </div>

          <p className="text-slate-300 leading-relaxed text-base sm:text-lg max-w-xl">
            {event.description}
          </p>
        </div>

        {/* Enhanced CTA Buttons */}
        <div className="flex gap-4 pt-4">
          {event.status === 'upcoming' && (
            <Button 
              className="group relative overflow-hidden bg-gradient-to-r from-primary to-blue-600 text-white hover:from-blue-600 hover:to-primary shadow-xl hover:shadow-primary/25 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl px-8 py-4 text-lg font-semibold min-h-[44px]"
              onClick={() => event.registrationUrl && window.open(event.registrationUrl, '_blank')}
              disabled={!event.registrationUrl}
            >
              <span className="relative z-10 flex items-center">
                Register Now
                <ExternalLink className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>
          )}
          {event.reportPdf && (
            <Button
              variant="outline"
              className="border-primary/40 hover:bg-primary/10"
              onClick={() => {
                if (event.reportPdf) {
                  const link = document.createElement('a');
                  link.href = event.reportPdf;
                  link.download = event.reportPdf.split('/').pop() || 'report.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }
              }}
            >
              Report
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export const EventsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [timelineVisible, setTimelineVisible] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lightTimelineGradient = "from-[#60a5fa] via-[#3b82f6] to-[#60a5fa]";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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
  <section ref={sectionRef} id="events" className="py-24 scroll-offset relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.05),transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Enhanced Header */}
        <AnimatedHeading className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-6 py-3 mb-6">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary font-medium text-sm">Events & Activities</span>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Our <span className="text-primary">Events</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover our past achievements and upcoming opportunities for learning, growth, and innovation
          </p>
        </AnimatedHeading>

        <div className="relative">
          {/* Animated Timeline line */}
          <div ref={timelineRef} className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full hidden lg:block">
            <div className={`w-1 h-full bg-gradient-to-b ${lightTimelineGradient} dark:from-primary/20 dark:via-primary/60 dark:to-primary/20 transition-all duration-2000 ${timelineVisible ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'}`} 
                 style={{ transformOrigin: 'top' }}></div>
          </div>
          
          <div className="space-y-20">
            {events.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} isVisible={true} />
            ))}
          </div>
        </div>

        {/* Enhanced CTA */}
        <div className="text-center mt-20 animate-fade-up" style={{ animationDelay: '0.8s' }}>
          <Button 
            variant="outline" 
            size="lg" 
            className="group border-2 border-primary/30 text-primary hover:bg-primary hover:text-white hover:border-primary shadow-xl hover:shadow-primary/25 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl px-8 py-4 text-lg font-semibold backdrop-blur-sm"
          >
            <span className="flex items-center">
              View All Events
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};