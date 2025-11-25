import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import eventPhoto1 from "@/assets/event-photo-1.jpg";
import eventPhoto2 from "@/assets/event-photo-2.jpg"; 
import eventPhoto3 from "@/assets/event-photo-3.jpg";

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
}

const events: Event[] = [
  {
    id: "1",
    title: "Web-Bi Synergy Bootcamp",
    date: "February 18-19,2025",
    time: "1:20 PM - 4:00 PM",
    location: "Computer Centre, DTC Campus",
    description: "Hands-on workshop exploring the fundamentals of Web Developement and PowerBI. Participants will work on real-world projects and learn industry best practices.",
    image: eventPhoto1,
    status: "completed",
    reportPdf: "/reports/Event_report_bootcamp.pdf",
  },
  {
    id: "2",
    title: "IEEE Student Chapter Inaugration Event",
    date: "February 20, 2025",
    time: "1:20 PM - 4:00 PM",
    location: "Seminar Hall, DTC Campus",
    description: "Inauguration of the IEEE Student Chapter at DTC with keynote speeches from industry leaders, networking opportunities, and a showcase of upcoming events and initiatives.",
    image: eventPhoto2,
    status: "completed",
    reportPdf: "/reports/Event_report_inaugural_ceremony.pdf",
  },
  {
    id: "3",
    title: "Tech-सागर",
    date: "April, 2024",
    time: "9:00 PM - 10:00 PM",
    location: "Online Webinar",
    description: "Expert speakers from leading tech companies sharing insights on emerging computing paradigms, quantum computing, and the future of technology.",
    image: eventPhoto3,
    status: "completed",
    reportPdf: "/reports/Event_report_tech_sagar_online.pdf",
  },
  {
    id: "4",
    title: "Research Odyssey: Paper Presentation 2025",
    date: "Agusut 27, 2025",
    time: "11:00 AM - 3:00 PM",
    location: "Da Vinci Auditorium, DTC Campus",
    description: "Presentation of cutting-edge research papers by students and faculty members, followed by a Q&A session with a panel of experts in various fields of technology.",
    image: "https://via.placeholder.com/600x400/1e293b/0ea5e9?text=Paper+Presentation+2024",
    status: "upcoming"
  },
  {
    id: "5",
    title: "Cybersecurity Workshop",
    date: "May 10, 2024", 
    time: "9:00 AM - 5:00 PM",
    location: "Computer Lab, DTC Campus",
    description: "Comprehensive workshop on cybersecurity fundamentals, ethical hacking, and digital forensics. Industry experts will conduct hands-on sessions.",
    image: "https://via.placeholder.com/600x400/1e293b/0ea5e9?text=Cybersecurity+Workshop",
    status: "upcoming"
  }
];

interface EventCardProps {
  event: Event;
  index: number;
}

const EventCard = ({ event, index }: EventCardProps) => {
  const isEven = index % 2 === 0;
  
  return (
    <div className={`flex flex-col lg:flex-row items-center gap-8 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
      {/* Timeline connector */}
      <div className="hidden lg:flex flex-col items-center">
        <div className={`w-4 h-4 rounded-full ieee-gradient flex-shrink-0 ${event.status === 'upcoming' ? 'animate-pulse' : ''}`}></div>
        <div className="w-0.5 h-24 bg-primary/20 mt-4"></div>
      </div>
      
      {/* Event Image */}
      <div className="flex-1">
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute top-4 right-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              event.status === 'upcoming' 
                ? 'bg-primary text-white' 
                : 'bg-muted text-muted-foreground'
            }`}>
              {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
            </span>
          </div>
        </div>
      </div>

      {/* Event Details */}
      <div className="flex-1 space-y-4">
        <h3 className="text-2xl font-display font-bold text-foreground">
          {event.title}
        </h3>
        
        <div className="space-y-2">
          <div className="flex items-center text-muted-foreground">
            <Calendar className="h-4 w-4 mr-2 text-primary" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center text-muted-foreground">
            <Clock className="h-4 w-4 mr-2 text-primary" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center text-muted-foreground">
            <MapPin className="h-4 w-4 mr-2 text-primary" />
            <span>{event.location}</span>
          </div>
          {event.status === 'completed' && (
            <div className="flex items-center text-muted-foreground">
              <Users className="h-4 w-4 mr-2 text-primary" />
              <span>150+ Attendees</span>
            </div>
          )}
        </div>

        <p className="text-muted-foreground leading-relaxed">
          {event.description}
        </p>

        {(event.status === 'upcoming' || event.reportPdf) && (
          <div className="flex gap-4">
            {event.status === 'upcoming' && (
              <Button className="ieee-gradient text-white hover:opacity-90">
                Register Now
              </Button>
            )}
            {event.reportPdf && (
              <Button
                variant="outline"
                className="border-primary/40 hover:bg-primary/10"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = event.reportPdf!;
                  link.download = event.reportPdf!.split('/').pop() || 'report.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                Report
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const EventsSection = () => {
  return (
    <section id="events" className="py-20 scroll-offset">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Our Events
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our past achievements and upcoming opportunities for learning and growth
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-primary/20 hidden lg:block"></div>
          
          <div className="space-y-16">
            {events.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <Button variant="outline" size="lg" className="border-primary/30 hover:bg-primary/10">
            View All Events
          </Button>
        </div>
      </div>
    </section>
  );
};