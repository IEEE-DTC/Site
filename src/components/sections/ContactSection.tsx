import { useCallback, useState } from "react";
import { Mail, Instagram, MapPin, Clock, Phone, Globe, Send, ArrowRight, CheckCircle, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AnimatedHeading } from "@/components/AnimatedHeading";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    content: "ieee.dtc@gmail.com",
    gradient: "from-blue-500 to-cyan-500",
    description: "Send us an email for any inquiries"
  },
  {
    icon: Instagram,
    title: "Follow Us",
    content: "@ieee.dtc",
    link: "https://instagram.com/ieee.dtc",
    gradient: "from-purple-500 to-pink-500",
    description: "Stay updated with our latest activities"
  },
  {
    icon: MapPin,
    title: "Visit Us", 
    content: "Delhi Technical Campus, Greater Noida",
    link: "#",
    gradient: "from-green-500 to-emerald-500",
    description: "Come visit our campus location"
  },
  // Office Hours card removed
];

const memberBenefits = [
  "Access to IEEE digital library and resources",
  "Professional development workshops",
  "Networking with industry professionals",
  "Leadership and volunteer opportunities",
  "Exclusive IEEE publications and journals",
  "Career development programs",
  "International conference opportunities",
  "Technical skill certifications"
];

export const ContactSection = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const buildMailContent = () => {
    const subject = `Query from ${senderName || "IEEE-DTC website"}`;
    const bodyLines = [
      senderName ? `Name: ${senderName}` : null,
      senderEmail ? `Email: ${senderEmail}` : null,
      "",
      message || ""
    ].filter(Boolean);

    return {
      subject: encodeURIComponent(subject),
      body: encodeURIComponent(bodyLines.join("\n"))
    };
  };

  const handleSendMessage = useCallback(() => {
    const { subject, body } = buildMailContent();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ieee.dtc@gmail.com&su=${subject}&body=${body}`;
    const mailtoUrl = `mailto:ieee.dtc@gmail.com?subject=${subject}&body=${body}`;

    const gmailWindow = window.open(gmailUrl, "_blank", "noopener,noreferrer");

    if (!gmailWindow) {
      window.location.href = mailtoUrl;
    }

    setIsDialogOpen(false);
  }, [senderName, senderEmail, message]);

  return (
    <section id="contact" className="py-24 scroll-offset relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.05),transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Enhanced Header */}
        <AnimatedHeading className="text-center mb-20" />
        <div data-reveal data-reveal-direction="up" className="text-center mb-20" style={{ transitionDelay: '0.1s' }}>
          <div data-reveal data-reveal-direction="up" className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-6 py-3 mb-6" style={{ transitionDelay: '0.2s' }}>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary font-medium text-sm">Get In Touch</span>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          </div>
          
          <h2 data-reveal data-reveal-direction="up" className="text-5xl lg:text-6xl font-display font-bold text-white mb-6" style={{ transitionDelay: '0.3s' }}>
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p data-reveal data-reveal-direction="up" className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed" style={{ transitionDelay: '0.4s' }}>
            Ready to join our community? Have questions about our events? We'd love to hear from you! 
            Connect with IEEE-DTC and become part of something extraordinary.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Enhanced Contact Information */}
          <div className="space-y-8">
            <div data-reveal data-reveal-direction="up" className="space-y-6" style={{ transitionDelay: '0.5s' }}>
              <h3 data-reveal data-reveal-direction="up" className="text-3xl font-display font-bold text-white mb-6" style={{ transitionDelay: '0.6s' }}>
                Connect With <span className="text-primary">IEEE-DTC</span>
              </h3>
              <p data-reveal data-reveal-direction="up" className="text-lg text-slate-300 leading-relaxed max-w-xl" style={{ transitionDelay: '0.7s' }}>
                Whether you're a current student interested in joining, a faculty member wanting to 
                collaborate, or an industry professional looking to engage with our community, 
                we're here to help you connect with the world of IEEE.
              </p>
            </div>

            <div className="grid gap-6">
              {contactInfo.map((info, index) => (
                <Card 
                  key={index} 
                  data-reveal 
                  data-reveal-direction="left" 
                  data-reveal-delay={`${300 + index * 100}`}
                  className="group relative overflow-hidden bg-slate-800/80 backdrop-blur-md border border-slate-600/30 hover:border-primary/50 hover:bg-slate-700/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/25"
                  style={{ transitionDelay: `${0.8 + index * 0.15}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-start space-x-4">
                      <div className={`p-4 rounded-xl bg-gradient-to-br ${info.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <info.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white mb-2 text-lg group-hover:text-primary transition-colors duration-300">
                          {info.title}
                        </h4>
                        <p className="text-slate-400 text-sm mb-2">{info.description}</p>
                        {info.title === "Email Us" ? (
                          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                            <DialogTrigger asChild>
                              <Button className="mt-2" variant="secondary">
                                Send a Message
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-lg">
                              <DialogHeader>
                                <DialogTitle>Send us your query</DialogTitle>
                                <DialogDescription>
                                  Fill in your details and message. We'll open your email client with everything ready to send to ieee.dtc@gmail.com.
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 py-2">
                                <Input
                                  placeholder="Your name"
                                  value={senderName}
                                  onChange={(event) => setSenderName(event.target.value)}
                                />
                                <Input
                                  type="email"
                                  placeholder="Your email"
                                  value={senderEmail}
                                  onChange={(event) => setSenderEmail(event.target.value)}
                                />
                                <Textarea
                                  rows={4}
                                  placeholder="How can we help?"
                                  value={message}
                                  onChange={(event) => setMessage(event.target.value)}
                                />
                              </div>
                              <DialogFooter className="flex justify-end gap-2">
                                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                                  Cancel
                                </Button>
                                <Button onClick={handleSendMessage} disabled={!message.trim()}>
                                  Compose Email
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        ) : info.link && info.link !== "#" ? (
                          <a 
                            href={info.link}
                            className="text-primary hover:text-blue-400 transition-colors duration-300 font-medium"
                            target={info.link.startsWith("http") ? "_blank" : "_self"}
                            rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-slate-300 font-medium">{info.content}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Contact Stats removed */}
          </div>

          {/* Enhanced Call-to-Action Section */}
          <div className="space-y-8">
            <div data-reveal data-reveal-direction="up" data-reveal-delay="600" className="relative p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 hover:border-primary/30 hover:bg-white/20 transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/25">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10">
                <h3 className="text-3xl font-display font-bold text-white mb-6">
                  Join <span className="text-primary">IEEE-DTC</span> Student Branch
                </h3>
                <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
                  Be part of a global community that's shaping the future of technology. 
                  Gain access to exclusive resources, networking opportunities, and career development programs.
                </p>

                {/* Enhanced Benefits List */}
                <div className="space-y-4 mb-8">
                  {memberBenefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3 group">
                      <div className="p-1 bg-primary/20 rounded-full group-hover:bg-primary/30 transition-colors duration-300">
                        <CheckCircle className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-slate-300 group-hover:text-white transition-colors duration-300 text-sm">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Enhanced CTA Buttons */}
                <div className="space-y-4">
                  <Button 
                    className="w-full group relative overflow-hidden bg-gradient-to-r from-primary to-blue-600 text-white hover:from-blue-600 hover:to-primary shadow-xl hover:shadow-primary/25 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl px-8 py-4 text-lg font-semibold" 
                    size="lg"
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      Become a Member
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full group border-2 border-primary/30 text-primary hover:bg-primary hover:text-white hover:border-primary shadow-xl hover:shadow-primary/25 transform hover:-translate-y-1 transition-all duration-300 rounded-2xl px-8 py-4 text-lg font-semibold backdrop-blur-sm" 
                    size="lg"
                  >
                    <span className="flex items-center justify-center">
                      Learn More About IEEE
                      <Globe className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                    </span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form Preview removed */}
          </div>
        </div>

        {/* Enhanced Footer */}
        <div data-reveal data-reveal-direction="up" data-reveal-delay="1000" className="mt-20 pt-8 border-t border-primary/20 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 bg-gradient-to-r from-primary/20 to-blue-600/20 border border-primary/30 rounded-2xl px-6 sm:px-8 py-4 sm:py-6 backdrop-blur-md">
            <div className="p-3 bg-primary rounded-full">
              <Globe className="h-6 w-6 text-white" />
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-xl font-semibold text-white">IEEE-DTC Student Branch</h4>
              <p className="text-slate-300">Delhi Technical Campus • Advancing Technology for Humanity</p>
            </div>
          </div>
          
          <div className="mt-8 text-slate-300">
            <p className="text-lg mb-2">Empowering Future Leaders • Building Tomorrow's Technology</p>
            <p className="text-sm">© 2025 IEEE-DTC Student Branch. All rights reserved.</p>
          </div>
        </div>
      </div>
    </section>
  );
};