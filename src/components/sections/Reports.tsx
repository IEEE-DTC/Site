import React, { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { AnimatedHeading } from "@/components/AnimatedHeading";

const reports = [
  {
    filename: "Event_report_bootcamp.pdf"
  },
  {
    filename: "Event_report_inaugural_ceremony.pdf"
  },
  {
    filename: "Event_report_tech_sagar_online.pdf"
  }
];

export const Reports = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <div ref={sectionRef} className="min-h-screen bg-background">
      <main className="p-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedHeading />
          <div data-reveal data-reveal-direction="up">
            <h1 className="text-4xl font-display font-bold text-foreground mb-8">
              Event Reports
            </h1>
            <p className="text-lg text-muted-foreground mb-12">
              Download detailed reports from our recent IEEE-DTC events and activities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {reports.map((report, index) => (
              <Card data-reveal data-reveal-direction="up" data-reveal-delay={`${200 + index * 100}`}
                key={index} className={`hover:shadow-lg transition-all duration-500`}>
                <CardHeader className="text-center">
                  <div className="flex flex-col items-center space-y-4">
                    <FileText className="h-16 w-16 text-primary" />
                    <CardTitle className="text-lg">{report.filename}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="text-center">
                  <Button asChild className="w-full">
                    <a href={`/reports/${report.filename}`} download>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reports;