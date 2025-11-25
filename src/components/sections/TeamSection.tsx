import { Linkedin, Users, GraduationCap, Star, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TeamMember {
  name: string;
  role: string;
  linkedin?: string;
  image: string;
  category: "faculty" | "student";
  achievements?: string[];
  expertise?: string[];
}

const teamMembers: TeamMember[] = [
  // Faculty & Management
  {
    name: "Dr. K.K. Singh",
    role: "Director, Delhi Technical Campus",
    linkedin: "https://www.linkedin.com/in/kkmpec",
  image: "/images/Dr. K.K. Singh.png",
    category: "faculty",
    achievements: ["15+ Years Experience", "Industry Expert"],
    expertise: ["Leadership", "Strategic Planning"]
  },
  {
    name: "Dr. Piyush Yadav", 
    role: "Dean, Delhi Technical Campus",
    linkedin: "https://www.linkedin.com/in/dr-piyush-yadav-553189107/",
  image: "/images/Dr. Piyush Yadav.png",
    category: "faculty",
    achievements: ["Academic Excellence", "Research Leader"],
    expertise: ["Academic Management", "Research"]
  },
  {
    name: "Dr. Seema Verma",
    role: "Faculty Coordinator",
    linkedin: "https://www.linkedin.com/in/dr-seema-verma-16774145/", 
  image: "/images/Dr. Seema Verma.png",
    category: "faculty",
    achievements: ["Student Mentor", "IEEE Champion"],
    expertise: ["Student Development", "IEEE Activities"]
  },
  {
    name: "Madhumita Mahapatra",
    role: "Faculty Coordinator",
    linkedin: "https://www.linkedin.com/in/dr-madhumita-mahapatra-46950363/",
  image: "/images/Dr. Madhumita Mahaptra.png",
    category: "faculty",
    achievements: ["Technical Expert", "Innovation Leader"],
    expertise: ["Technical Education", "Innovation"]
  },
  {
    name: "Dr. Rachna Sharma",
    role: "Faculty Coordinator", 
    linkedin: "https://www.linkedin.com/in/rachana-sharma-b1633971/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  image: "/assets(1)/Rachna Sharma.png",
    category: "faculty",
    achievements: ["Research Scholar", "Academic Leader"],
    expertise: ["Research", "Academic Excellence"]
  },
  // Student Core Team
  {
    name: "Arjun Gaur",
    role: "Chairperson",
    linkedin: "https://www.linkedin.com/in/arjungaur2727/",
  image: "/images/Arjun_Gaur.png",
    category: "student",
    achievements: ["Leadership Excellence", "IEEE Champion"],
    expertise: ["Leadership", "Strategic Planning"]
  },
  {
    name: "Om Gupta",
    role: "Vice Chairperson", 
    linkedin: "https://www.linkedin.com/in/om-gupta-600143291/",
  image: "/images/Om Gupta.png",
    category: "student",
    achievements: ["Team Leader", "Innovation Champion"],
    expertise: ["Team Management", "Innovation"]
  },
  {
    name: "Sanya Puri",
    role: "Secretary",
    linkedin: "https://www.linkedin.com/in/sanya-puri-a24a44321/",
  image: "/images/Sanya Puri.png",
    category: "student",
    achievements: ["Organizational Skills", "Event Coordinator"],
    expertise: ["Organization", "Event Management"]
  },
  {
    name: "Sarthak Jain", 
    role: "Web Master",
    linkedin: "https://www.linkedin.com/in/oksarthak/",
  image: "/images/Sarthak Jain.png",
    category: "student",
    achievements: ["Technical Expert", "Digital Innovator"],
    expertise: ["Web Development", "Digital Technology"]
  },
  {
    name: "Raghav Jindal",
    role: "Digital Media & Outreach Lead",
    linkedin: "https://www.linkedin.com/in/raghav-jindal-a12bab226/",
  image: "/images/Raghav Jindal.png",
    category: "student",
    achievements: ["Digital Marketing", "Outreach Expert"],
    expertise: ["Digital Media", "Outreach"]
  },
  {
    name: "Shourya Chetan",
    role: "Social Media Lead",
    linkedin: "https://www.linkedin.com/in/shourya-chetan-a73247260/", 
  image: "/images/Shourya Chetan.png",
    category: "student",
    achievements: ["Social Media Expert", "Content Creator"],
    expertise: ["Social Media", "Content Creation"]
  }
];

const facultyMembers = teamMembers.filter(member => member.category === "faculty");
const facultyLeadership = facultyMembers.filter(member =>
  member.role.toLowerCase().includes("director") || member.role.toLowerCase().includes("dean")
);
const facultyCoordinators = facultyMembers.filter(member => !facultyLeadership.includes(member));
const leadershipGridPositions = ["lg:col-span-2 lg:col-start-2", "lg:col-span-2 lg:col-start-4"];
const coordinatorGridPositions = ["lg:col-span-2", "lg:col-span-2 lg:col-start-3", "lg:col-span-2 lg:col-start-5"];
const studentMembers = teamMembers.filter(member => member.category === "student");

interface TeamCardProps {
  member: TeamMember;
  index: number;
}

const TeamCard = ({ member, index }: TeamCardProps) => {
  return (
    <div
      data-reveal
      data-reveal-direction="up"
      data-reveal-delay={`${200 + index * 100}`}
      className="group relative p-6 rounded-2xl bg-slate-800/80 backdrop-blur-md border border-slate-600/30 hover:border-primary/50 hover:bg-slate-700/80 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/25 flex flex-col h-full"
    >
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="relative z-10 text-center flex-1 flex flex-col">
      {/* Enhanced Profile Image */}
      <div className="relative mb-6">
        <div className="relative w-36 h-36 mx-auto">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full rounded-full object-cover border-4 border-primary/20 group-hover:border-primary/40 transition-all duration-300"
            style={{ objectPosition: 'center 20%' }}
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category Badge */}
          <div className="absolute -top-2 -right-2">
            <div className={`p-2 rounded-full ${member.category === 'faculty' ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gradient-to-r from-blue-500 to-cyan-500'} shadow-lg`}>
              {member.category === 'faculty' ? (
                <GraduationCap className="h-4 w-4 text-white" />
              ) : (
                <Users className="h-4 w-4 text-white" />
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Member Info */}
      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors duration-300">
        {member.name}
      </h3>
      <p className="text-primary font-medium mb-4 text-sm leading-relaxed">
        {member.role}
      </p>
      
      {/* Achievements */}
      {member.achievements && (
        <div className="mb-4">
          <div className="flex flex-wrap justify-center gap-2">
            {member.achievements.map((achievement, idx) => (
              <span 
                key={idx}
                className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full border border-primary/30"
              >
                {achievement}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {/* Expertise */}
      {member.expertise && (
        <div className="mb-4">
          <div className="text-xs text-slate-400 mb-2">Expertise</div>
          <div className="flex flex-wrap justify-center gap-1">
            {member.expertise.map((skill, idx) => (
              <span 
                key={idx}
                className="px-2 py-1 text-xs bg-white/10 text-slate-300 rounded-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {/* LinkedIn Button - anchored to bottom */}
      {member.linkedin && (
        <div className="mt-4">
          <Button
            variant="outline" 
            size="sm"
            className="group/btn border-primary/30 hover:bg-primary hover:text-white hover:border-primary shadow-lg hover:shadow-primary/25 transform hover:-translate-y-1 transition-all duration-300"
            asChild
          >
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-full">
              <Linkedin className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform duration-300" />
              Connect
            </a>
          </Button>
        </div>
      )}
    </div>
  </div>
  );
};

export const TeamSection = () => {
  return (
    <section id="team" className="py-24 scroll-offset relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.05),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.05),transparent_50%)]" />
        </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Enhanced Header */}
        <div data-reveal data-reveal-direction="up" className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-6 py-3 mb-6">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary font-medium text-sm">Meet Our Team</span>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          </div>
          
          <h2 data-reveal data-reveal-direction="up" className="text-5xl lg:text-6xl font-display font-bold text-white mb-6">Our <span className="text-primary">Core Team</span></h2>
          <p data-reveal data-reveal-direction="up" className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">Meet the dedicated individuals who drive IEEE-DTC Student Branch forward with passion, expertise, and commitment to excellence</p>
        </div>

        {/* Faculty & Management */}
        <div className="mb-20">
          <div className="flex items-center justify-center mb-16" data-reveal data-reveal-direction="up" data-reveal-delay="200">
            <div className="flex items-center space-x-4 bg-gradient-to-r from-primary/20 to-blue-600/20 border border-primary/30 rounded-2xl px-8 py-4 backdrop-blur-md">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl shadow-lg">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <h3 data-reveal data-reveal-direction="up" data-reveal-delay="300" className="text-3xl font-display font-bold text-white">
                  Faculty & Management
                </h3>
                <p data-reveal data-reveal-direction="up" data-reveal-delay="350" className="text-slate-300 text-sm">Guiding our journey with expertise and vision</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
              {facultyLeadership.map((member, index) => (
                <div key={member.name} className={`flex justify-center ${leadershipGridPositions[index] ?? "lg:col-span-2"}`}>
                  <TeamCard member={member} index={index} />
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {facultyCoordinators.map((member, index) => (
                <TeamCard key={member.name} member={member} index={index + facultyLeadership.length} />
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Divider */}
        <div className="flex items-center justify-center mb-20" data-reveal data-reveal-direction="up" data-reveal-delay="400">
          <div className="flex items-center space-x-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/30"></div>
            <div className="p-2 bg-primary/20 rounded-full">
              <Star className="h-4 w-4 text-primary" />
            </div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/30"></div>
          </div>
        </div>

        {/* Student Core Team */}
        <div>
          <div className="flex items-center justify-center mb-16" data-reveal data-reveal-direction="up" data-reveal-delay="500">
            <div className="flex items-center space-x-4 bg-gradient-to-r from-blue-600/20 to-primary/20 border border-primary/30 rounded-2xl px-8 py-4 backdrop-blur-md">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-lg">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <h3 data-reveal data-reveal-direction="up" data-reveal-delay="600" className="text-3xl font-display font-bold text-white">
                  Student Core Team
                </h3>
                <p data-reveal data-reveal-direction="up" data-reveal-delay="650" className="text-slate-300 text-sm">Leading innovation with passion and creativity</p>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {studentMembers.map((member, index) => (
              <TeamCard key={index} member={member} index={index + facultyMembers.length} />
            ))}
          </div>
        </div>

        {/* Team Stats */}
        <div className="mt-20 text-center" data-reveal data-reveal-direction="up" data-reveal-delay="1000">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "5", label: "Faculty Members", icon: GraduationCap },
              { number: "6", label: "Student Leaders", icon: Users },
              { number: "11", label: "Total Team Size", icon: Award }
            ].map((stat, index) => (
              <div 
                key={index}
                className="group p-6 rounded-2xl bg-slate-800/80 backdrop-blur-md border border-slate-600/30 hover:border-primary/50 hover:bg-slate-700/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/25"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-primary/20 rounded-xl group-hover:bg-primary/30 transition-colors duration-300">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div className="text-4xl font-bold text-white mb-2 group-hover:text-primary transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-slate-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};