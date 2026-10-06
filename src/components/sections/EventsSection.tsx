import { Calendar, Clock, MapPin, Users, ExternalLink, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import webBiImg from "@/assets/web bi.jpg";
import techSagarImg from "@/assets/tech sagar.jpg";
import inauguralImg from "@/assets/inaugural.jpg";
import expertTalkImg from "@/assets/expert talk.jpeg";
import upcomingEventImg from "@/assets/Dr. Aakarsh Malhotra.jpeg";
import azure1Img from "@/assets/azure1.jpg";
import azure2Img from "@/assets/azure2.jpg";

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  images?: string[];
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
  },
  {
    id: "6",
    title: "Industrial Visit to Microsoft India (R&D), Noida",
    date: "2025",
    time: "10:00 AM - 4:00 PM",
    location: "Microsoft India (R&D), Noida",
    description: "The IEEE Student Branch – Delhi Technical Campus, in collaboration with HackBriven, organized an Industrial Visit to Microsoft India (R&D), Noida, for final and pre-final year students. The visit provided valuable exposure to the corporate environment, emerging technologies, and career opportunities, with insightful interactions with industry experts Shivani Joshi and Shivam Rawat.",
    image: azure2Img,
    images: [azure2Img, azure1Img],
    status: "completed",
    category: "Industrial Visit"
  }
];

interface EventCardProps {
  event: Event;
  index: number;
  isVisible: boolean;
}

/* =========================================================
   EVENT IMAGE CARD
   ========================================================= */

const EventImageCard = ({
  event,
  imageList,
  currentImgIndex,
  setCurrentImgIndex,
  prevImage,
  nextImage,
}: {
  event: Event;
  imageList: string[];
  currentImgIndex: number;
  setCurrentImgIndex: React.Dispatch<React.SetStateAction<number>>;
  prevImage: (e: React.MouseEvent) => void;
  nextImage: (e: React.MouseEvent) => void;
}) => {
  return (
    <div className="w-full max-w-[380px]">
      <div
        className="
          relative overflow-hidden rounded-2xl
          bg-slate-800/80 backdrop-blur-md
          border border-slate-600/30
          hover:border-primary/50
          transition-all duration-500
          hover:-translate-y-2
          hover:shadow-2xl hover:shadow-primary/20
          p-4 group
        "
      >
        {/* Soft hover overlay */}
        <div
          className="
            absolute inset-0 rounded-2xl
            bg-gradient-to-br from-primary/5 to-transparent
            opacity-0 group-hover:opacity-100
            transition-opacity duration-500
            pointer-events-none
          "
        />

        {/* Category badge */}
        {event.category && (
          <div className="absolute top-3 left-3 z-30">
            <span
              className="
                px-3 py-1 rounded-full
                text-xs font-medium
                bg-primary/20 text-primary
                border border-primary/30
                backdrop-blur-sm
              "
            >
              {event.category}
            </span>
          </div>
        )}

        {/* Status badge */}
        <div className="absolute top-3 right-3 z-30">
          <span
            className={`
              px-3 py-1.5 rounded-full
              text-xs sm:text-sm font-semibold
              shadow-lg
              ${
                event.status === "upcoming"
                  ? "bg-gradient-to-r from-primary to-blue-500 text-white"
                  : "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
              }
            `}
          >
            {event.status === "upcoming" ? "Upcoming" : "Completed"}
          </span>
        </div>

        {/* =====================================================
            FIXED, COMPACT POSTER WINDOW
            ===================================================== */}
        <div
          className="
            relative z-10
            w-full
            h-[320px] sm:h-[340px]
            rounded-xl
            bg-slate-900/80
            overflow-hidden
            flex items-center justify-center
          "
        >
          <img
            src={imageList[currentImgIndex]}
            alt={event.title}
            className="
              block
              max-w-full
              max-h-full
              w-auto
              h-auto
              object-contain
              rounded-lg
              transition-transform duration-500
              group-hover:scale-[1.02]
            "
          />

          {/* Carousel controls */}
          {imageList.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevImage}
                className="
                  absolute left-2 top-1/2 -translate-y-1/2 z-40
                  p-2 rounded-full
                  bg-slate-900/75 hover:bg-slate-900
                  text-white
                  transition-all duration-200
                  border border-slate-700/50
                  backdrop-blur-sm
                "
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={nextImage}
                className="
                  absolute right-2 top-1/2 -translate-y-1/2 z-40
                  p-2 rounded-full
                  bg-slate-900/75 hover:bg-slate-900
                  text-white
                  transition-all duration-200
                  border border-slate-700/50
                  backdrop-blur-sm
                "
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Carousel dots */}
              <div
                className="
                  absolute bottom-3 left-1/2 -translate-x-1/2 z-40
                  flex items-center gap-1.5
                  px-3 py-1.5 rounded-full
                  bg-slate-900/70
                  backdrop-blur-sm
                  border border-slate-700/40
                "
              >
                {imageList.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImgIndex(idx);
                    }}
                    className={`
                      h-2 rounded-full
                      transition-all duration-300
                      ${
                        idx === currentImgIndex
                          ? "bg-primary w-4"
                          : "bg-white/50 w-2 hover:bg-white/80"
                      }
                    `}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   EVENT DETAILS
   ========================================================= */

const EventDetails = ({ event }: { event: Event }) => {
  return (
    <div className="w-full max-w-xl">
      <div className="space-y-7">
        {/* Title */}
        <h3 className="text-xl sm:text-3xl font-display font-bold text-white leading-tight">
          {event.title}
        </h3>

        {/* Event metadata */}
        <div className="space-y-4">
          <div className="flex items-center text-slate-300">
            <div className="p-2.5 bg-primary/20 rounded-lg mr-4 flex-shrink-0">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <span className="text-base sm:text-lg font-medium">
              {event.date}
            </span>
          </div>

          <div className="flex items-center text-slate-300">
            <div className="p-2.5 bg-primary/20 rounded-lg mr-4 flex-shrink-0">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <span className="text-base sm:text-lg font-medium">
              {event.time}
            </span>
          </div>

          <div className="flex items-center text-slate-300">
            <div className="p-2.5 bg-primary/20 rounded-lg mr-4 flex-shrink-0">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <span className="text-base sm:text-lg font-medium">
              {event.location}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-300 leading-relaxed text-base sm:text-lg max-w-xl">
          {event.description}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 pt-2 flex-wrap">
          {event.status === "upcoming" && (
            <Button
              className="
                bg-gradient-to-r from-primary to-blue-600
                text-white
                hover:from-blue-600 hover:to-primary
                shadow-xl hover:shadow-primary/25
                transition-all duration-300
                rounded-2xl px-6 py-3
                font-semibold
              "
              onClick={() => {
                if (event.registrationUrl) {
                  window.open(event.registrationUrl, "_blank");
                }
              }}
              disabled={!event.registrationUrl}
            >
              <span className="flex items-center">
                Register Now
                <ExternalLink className="ml-2 h-5 w-5" />
              </span>
            </Button>
          )}

          {event.reportPdf && (
            <Button
              variant="outline"
              className="border-primary/40 hover:bg-primary/10"
              onClick={() => {
                if (event.reportPdf) {
                  const link = document.createElement("a");
                  link.href = event.reportPdf;
                  link.download =
                    event.reportPdf.split("/").pop() || "report.pdf";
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

/* =========================================================
   EVENT CARD / TIMELINE ROW
   ========================================================= */

const EventCard = ({
  event,
  index,
  isVisible,
}: EventCardProps) => {
  const isEven = index % 2 === 0;

  const cardRef = useRef<HTMLDivElement>(null);
  const [cardVisible, setCardVisible] = useState(isVisible);

  const imageList =
    event.images && event.images.length > 0
      ? event.images
      : [event.image];

  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex(
      (prev) => (prev - 1 + imageList.length) % imageList.length
    );
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex(
      (prev) => (prev + 1) % imageList.length
    );
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setCardVisible(true), index * 200);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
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

  const imageBlock = (
    <div
      className={`
        w-full max-w-[380px]
        transition-all duration-1000 ease-out
        ${
          cardVisible
            ? "opacity-100 translate-x-0"
            : isEven
            ? "opacity-0 translate-x-8"
            : "opacity-0 -translate-x-8"
        }
      `}
    >
      <EventImageCard
        event={event}
        imageList={imageList}
        currentImgIndex={currentImgIndex}
        setCurrentImgIndex={setCurrentImgIndex}
        prevImage={prevImage}
        nextImage={nextImage}
      />
    </div>
  );

  const detailsBlock = (
    <div
      className={`
        w-full max-w-xl
        transition-all duration-1000 ease-out
        ${
          cardVisible
            ? "opacity-100 translate-x-0"
            : isEven
            ? "opacity-0 -translate-x-8"
            : "opacity-0 translate-x-8"
        }
      `}
    >
      <EventDetails event={event} />
    </div>
  );

  return (
    <div
      ref={cardRef}
      className="
        relative
        grid
        grid-cols-1
        lg:grid-cols-[minmax(0,1fr)_100px_minmax(0,1fr)]
        items-center
        min-h-[380px]
      "
    >
      {/* =====================================================
          LEFT SIDE
          ===================================================== */}
      <div
        className="
          lg:row-start-1
          lg:col-start-1
          w-full
          flex
          justify-end
          lg:pr-12
        "
      >
        {isEven ? imageBlock : detailsBlock}
      </div>

      {/* =====================================================
          CENTER TIMELINE DOT
          ===================================================== */}
      <div
        className="
          hidden lg:flex
          lg:row-start-1
          lg:col-start-2
          items-center
          justify-center
          h-full
          relative
          z-30
          pointer-events-none
        "
      >
        <div
          className="
            w-5 h-5
            rounded-full
            bg-primary
            border-4 border-slate-900
            shadow-lg shadow-primary/40
          "
        />
      </div>

      {/* =====================================================
          RIGHT SIDE
          ===================================================== */}
      <div
        className="
          lg:row-start-1
          lg:col-start-3
          w-full
          flex
          justify-start
          lg:pl-12
        "
      >
        {isEven ? detailsBlock : imageBlock}
      </div>

      {/* Mobile spacer */}
      <div className="lg:hidden h-10" />
    </div>
  );
};

/* =========================================================
   EVENTS SECTION
   ========================================================= */

export const EventsSection = () => {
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
    <section
      ref={sectionRef}
      id="events"
      className="py-24 scroll-offset relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.05),transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <AnimatedHeading className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-6 py-3 mb-6">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary font-medium text-sm">
              Events & Activities
            </span>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          </div>

          <h2 className="text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Our <span className="text-primary">Events</span>
          </h2>

          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover our past achievements and upcoming opportunities for
            learning, growth, and innovation
          </p>
        </AnimatedHeading>

        {/* =================================================
            TIMELINE
            ================================================= */}
        <div className="relative">
          {/* Vertical line belongs to the entire timeline area */}
          <div
            className="
              absolute
              top-0 bottom-0
              left-1/2
              -translate-x-1/2
              w-[2px]
              hidden lg:block
              z-10
              pointer-events-none
            "
          >
            <div className="w-full h-full bg-gradient-to-b from-[#60a5fa] via-[#3b82f6] to-[#60a5fa]" />
          </div>

          {/* Event rows */}
          <div className="relative z-20 space-y-24">
            {events.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className="text-center mt-20 animate-fade-up"
          style={{ animationDelay: "0.8s" }}
        >
          <Button
            variant="outline"
            size="lg"
            className="
              group
              border-2 border-primary/30
              text-primary
              hover:bg-primary hover:text-white
              hover:border-primary
              shadow-xl hover:shadow-primary/25
              transform hover:-translate-y-1
              transition-all duration-300
              rounded-2xl
              px-8 py-4
              text-lg font-semibold
              backdrop-blur-sm
            "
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
