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
  // =========================================================
  // FACULTY & MANAGEMENT
  // =========================================================

  {
    name: "Dr. Rajeev Agrawal",
    role: "CEO & Director, Delhi Technical Campus",
    linkedin: "https://in.linkedin.com/in/profrajeevagrawal",
    image: "/images/Dr. Rajeev Agrawal.png",
    category: "faculty",
    achievements: ["Academic Leadership", "Research & Innovation"],
    expertise: ["Higher Education", "Academic Management"],
  },

  {
    name: "Dr. Piyush Yadav",
    role: "Director, Delhi Technical Campus",
    linkedin: "https://www.linkedin.com/in/dr-piyush-yadav-553189107/",
    image: "/images/Dr. Piyush Yadav.png",
    category: "faculty",
    achievements: ["Academic Excellence", "Research Leader"],
    expertise: ["Academic Management", "Research"],
  },

  {
    name: "Dr. Madhumita Mahapatra",
    role: "Faculty Coordinator",
    linkedin:
      "https://www.linkedin.com/in/dr-madhumita-mahapatra-46950363/",
    image: "/images/Dr. Madhumita Mahaptra.png",
    category: "faculty",
    achievements: ["Technical Expert", "Innovation Leader"],
    expertise: ["Technical Education", "Innovation"],
  },

  // =========================================================
  // STUDENT CORE TEAM
  // =========================================================

  {
    name: "Sanya Puri",
    role: "Chairperson",
    linkedin: "https://www.linkedin.com/in/sanya-puri-a24a44321/",
    image: "/images/Sanya Puri.png",
    category: "student",
    achievements: ["Organizational Skills", "Event Coordinator"],
    expertise: ["Organization", "Event Management"],
  },

  {
    name: "Sarthak Jain",
    role: "Vice-Chairperson",
    linkedin: "https://www.linkedin.com/in/oksarthak/",
    image: "/images/Sarthak Jain.png",
    category: "student",
    achievements: ["Technical Expert", "Digital Innovator"],
    expertise: ["Web Development", "Digital Technology"],
  },

  {
    name: "Snigdh Bhatia",
    role: "Secretary",
    linkedin: "https://in.linkedin.com/in/snigdhbhatia",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Management", "IEEE Activities"],
  },

  {
    name: "Vedang Goel",
    role: "Webmaster",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Web Development", "UI/UX"],
  },

  {
    name: "Vaibhav Sharma",
    role: "Tech Lead",
    linkedin: "https://in.linkedin.com/in/vaibhavsharmadev2005",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Technical Strategy", "Software Engineering"],
  },

  {
    name: "Apurva Kumar Yadav",
    role: "Tech Co-Lead",
    linkedin: "https://in.linkedin.com/in/apurva-yadav-b38b91372",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Technical Support", "Development"],
  },

  {
    name: "Anisha Dubey",
    role: "Tech Co-Lead",
    linkedin: "https://in.linkedin.com/in/anisha-dubey-396b0b381",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Technical Support", "Development"],
  },

  {
    name: "Aditya Anand",
    role: "Social Media Head",
    linkedin: "https://in.linkedin.com/in/aditya-anand-6abb82296",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Social Media", "Content Strategy"],
  },

  {
    name: "Cherry Gupta",
    role: "PR and Outreach",
    linkedin: "https://in.linkedin.com/in/cherry-gupta-a344a0327",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Public Relations", "Outreach"],
  },

  {
    name: "Vaishnavi Bansal",
    role: "PR and Outreach",
    linkedin: "https://in.linkedin.com/in/vaishnavi-bansal-95896b384",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Public Relations", "Outreach"],
  },

  {
    name: "Vaibhav Chaturvedi",
    role: "Joint Secretary",
    linkedin: "https://in.linkedin.com/in/vaibhav-chaturvedi-5872a131b",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Management", "Coordination"],
  },

  {
    name: "Ketan Arora",
    role: "Joint Secretary",
    linkedin: "https://in.linkedin.com/in/ketan-arora-028961325",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Management", "Coordination"],
  },

  {
    name: "Bhavya Bhushan Sharma",
    role: "Treasurer",
    linkedin: "https://in.linkedin.com/in/bhavya-b-sharma",
    image: "/images/placeholder.png",
    category: "student",
    expertise: ["Finance", "Budget Management"],
  },
];

/* =========================================================
   FACULTY FILTERS
   ========================================================= */

const facultyMembers = teamMembers.filter(
  (member) => member.category === "faculty"
);

/*
 * Explicit ordering:
 * LEFT  -> Dr. Rajeev Agrawal
 * RIGHT -> Dr. Piyush Yadav
 */
const facultyLeadership = [
  teamMembers.find((member) => member.name === "Dr. Rajeev Agrawal"),
  teamMembers.find((member) => member.name === "Dr. Piyush Yadav"),
].filter((member): member is TeamMember => Boolean(member));

/*
 * Dr. Madhumita Mahapatra goes centered below them.
 */
const facultyCoordinators = teamMembers.filter(
  (member) => member.name === "Dr. Madhumita Mahapatra"
);

const studentMembers = teamMembers.filter(
  (member) => member.category === "student"
);

/* =========================================================
   TEAM CARD
   ========================================================= */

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
      className="
        group
        relative
        flex
        h-full
        w-full
        flex-col
        rounded-2xl
        border
        border-slate-600/30
        bg-slate-800/80
        p-6
        backdrop-blur-md
        transition-all
        duration-500
        hover:-translate-y-3
        hover:border-primary/50
        hover:bg-slate-700/80
        hover:shadow-2xl
        hover:shadow-primary/25
      "
    >
      {/* Hover overlay */}
      <div
        className="
          absolute
          inset-0
          rounded-2xl
          bg-gradient-to-br
          from-primary/5
          to-transparent
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      <div className="relative z-10 flex flex-1 flex-col text-center">

        {/* Profile Image */}
        <div className="relative mb-6">
          <div className="relative mx-auto h-36 w-36">

            <img
              src={member.image}
              alt={member.name}
              className="
                h-full
                w-full
                rounded-full
                border-4
                border-primary/20
                object-cover
                transition-all
                duration-300
                group-hover:border-primary/40
              "
              style={{ objectPosition: "center 20%" }}
            />

            <div
              className="
                absolute
                inset-0
                rounded-full
                bg-gradient-to-t
                from-primary/20
                via-transparent
                to-transparent
                opacity-0
                transition-opacity
                duration-300
                group-hover:opacity-100
              "
            />

            {/* Category Badge */}
            <div className="absolute -right-2 -top-2">
              <div
                className={`
                  rounded-full
                  p-2
                  shadow-lg
                  ${
                    member.category === "faculty"
                      ? "bg-gradient-to-r from-orange-500 to-red-500"
                      : "bg-gradient-to-r from-blue-500 to-cyan-500"
                  }
                `}
              >
                {member.category === "faculty" ? (
                  <GraduationCap className="h-4 w-4 text-white" />
                ) : (
                  <Users className="h-4 w-4 text-white" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Name */}
        <h3
          className="
            mb-2
            text-xl
            font-semibold
            text-white
            transition-colors
            duration-300
            group-hover:text-primary
          "
        >
          {member.name}
        </h3>

        {/* Role */}
        <p
          className="
            mb-4
            text-sm
            font-medium
            leading-relaxed
            text-primary
          "
        >
          {member.role}
        </p>

        {/* Achievements */}
        {member.achievements && (
          <div className="mb-4">
            <div className="flex flex-wrap justify-center gap-2">
              {member.achievements.map((achievement, idx) => (
                <span
                  key={idx}
                  className="
                    rounded-full
                    border
                    border-primary/30
                    bg-primary/20
                    px-2
                    py-1
                    text-xs
                    font-medium
                    text-primary
                  "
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
            <div className="mb-2 text-xs text-slate-400">
              Expertise
            </div>

            <div className="flex flex-wrap justify-center gap-1">
              {member.expertise.map((skill, idx) => (
                <span
                  key={idx}
                  className="
                    rounded-md
                    bg-white/10
                    px-2
                    py-1
                    text-xs
                    text-slate-300
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* LinkedIn Button */}
        <div className="mt-auto pt-4">
          <Button
            variant="outline"
            size="sm"
            className="
              group/btn
              w-full
              border-primary/30
              shadow-lg
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-primary
              hover:bg-primary
              hover:text-white
              hover:shadow-primary/25
            "
            asChild
          >
            <a
              href={
                member.linkedin ||
                "https://www.linkedin.com/"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                w-full
                items-center
                justify-center
              "
            >
              <Linkedin
                className="
                  mr-2
                  h-4
                  w-4
                  transition-transform
                  duration-300
                  group-hover/btn:scale-110
                "
              />

              Connect
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   TEAM SECTION
   ========================================================= */

export const TeamSection = () => {
  return (
    <section
      id="team"
      className="
        relative
        overflow-hidden
        py-24
        scroll-offset
      "
    >
      {/* Background */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-slate-900
          via-slate-800
          to-slate-900
        "
      >
        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.05),transparent_50%)]
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.05),transparent_50%)]
          "
        />
      </div>

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-6
          lg:px-8
        "
      >

        {/* =====================================================
            HEADER
            ===================================================== */}

        <div
          data-reveal
          data-reveal-direction="up"
          className="mb-20 text-center"
        >
          <div
            className="
              mb-6
              inline-flex
              items-center
              space-x-2
              rounded-full
              border
              border-primary/20
              bg-primary/10
              px-6
              py-3
            "
          >
            <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />

            <span className="text-sm font-medium text-primary">
              Meet Our Team
            </span>

            <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          </div>

          <h2
            data-reveal
            data-reveal-direction="up"
            className="
              mb-6
              text-5xl
              font-display
              font-bold
              text-white
              lg:text-6xl
            "
          >
            Our <span className="text-primary">Core Team</span>
          </h2>

          <p
            data-reveal
            data-reveal-direction="up"
            className="
              mx-auto
              max-w-3xl
              text-xl
              leading-relaxed
              text-slate-300
            "
          >
            Meet the dedicated individuals who drive IEEE-DTC
            Student Branch forward with passion, expertise, and
            commitment to excellence
          </p>
        </div>

        {/* =====================================================
            FACULTY & MANAGEMENT
            ===================================================== */}

        <div className="mb-20">

          {/* Section Heading */}
          <div
            className="
              mb-16
              flex
              items-center
              justify-center
            "
            data-reveal
            data-reveal-direction="up"
            data-reveal-delay="200"
          >
            <div
              className="
                flex
                items-center
                space-x-4
                rounded-2xl
                border
                border-primary/30
                bg-gradient-to-r
                from-primary/20
                to-blue-600/20
                px-8
                py-4
                backdrop-blur-md
              "
            >
              <div
                className="
                  rounded-xl
                  bg-gradient-to-r
                  from-orange-500
                  to-red-500
                  p-3
                  shadow-lg
                "
              >
                <GraduationCap className="h-8 w-8 text-white" />
              </div>

              <div className="text-left">
                <h3 className="text-3xl font-display font-bold text-white">
                  Faculty & Management
                </h3>

                <p className="text-sm text-slate-300">
                  Guiding our journey with expertise and vision
                </p>
              </div>
            </div>
          </div>

          {/* ===================================================
              TOP ROW
              Rajeev LEFT | Piyush RIGHT
              =================================================== */}

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {facultyLeadership.map((member, index) => (
              <div
                key={member.name}
                className="flex justify-center"
              >
                <div className="w-full max-w-md">
                  <TeamCard
                    member={member}
                    index={index}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* ===================================================
              BOTTOM ROW
              Madhumita CENTERED
              =================================================== */}

          <div className="mt-8 flex justify-center">
            <div className="w-full max-w-md">
              {facultyCoordinators.map((member, index) => (
                <TeamCard
                  key={member.name}
                  member={member}
                  index={
                    index +
                    facultyLeadership.length
                  }
                />
              ))}
            </div>
          </div>
        </div>

        {/* =====================================================
            DIVIDER
            ===================================================== */}

        <div
          className="
            mb-20
            flex
            items-center
            justify-center
          "
          data-reveal
          data-reveal-direction="up"
          data-reveal-delay="400"
        >
          <div className="flex items-center space-x-4">

            <div
              className="
                h-px
                w-16
                bg-gradient-to-r
                from-transparent
                to-primary/30
              "
            />

            <div className="rounded-full bg-primary/20 p-2">
              <Star className="h-4 w-4 text-primary" />
            </div>

            <div
              className="
                h-px
                w-16
                bg-gradient-to-l
                from-transparent
                to-primary/30
              "
            />
          </div>
        </div>

        {/* =====================================================
            STUDENT CORE TEAM
            ===================================================== */}

        <div>
          <div
            className="
              mb-16
              flex
              items-center
              justify-center
            "
            data-reveal
            data-reveal-direction="up"
            data-reveal-delay="500"
          >
            <div
              className="
                flex
                items-center
                space-x-4
                rounded-2xl
                border
                border-primary/30
                bg-gradient-to-r
                from-blue-600/20
                to-primary/20
                px-8
                py-4
                backdrop-blur-md
              "
            >
              <div
                className="
                  rounded-xl
                  bg-gradient-to-r
                  from-blue-500
                  to-cyan-500
                  p-3
                  shadow-lg
                "
              >
                <Users className="h-8 w-8 text-white" />
              </div>

              <div className="text-left">
                <h3 className="text-3xl font-display font-bold text-white">
                  Student Core Team
                </h3>

                <p className="text-sm text-slate-300">
                  Leading innovation with passion and creativity
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {studentMembers.map((member, index) => (
              <TeamCard
                key={index}
                member={member}
                index={
                  index +
                  facultyMembers.length
                }
              />
            ))}
          </div>
        </div>

        {/* =====================================================
            TEAM STATS
            ===================================================== */}

        <div
          className="mt-20 text-center"
          data-reveal
          data-reveal-direction="up"
          data-reveal-delay="1000"
        >
          <div
            className="
              flex
              flex-col
              flex-wrap
              justify-center
              gap-6
              sm:flex-row
              sm:gap-8
            "
          >
            {[
              {
                number: String(facultyMembers.length),
                label: "Faculty Members",
                icon: GraduationCap,
              },
              {
                number: String(teamMembers.length),
                label: "Team Size",
                icon: Award,
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="
                  group
                  w-full
                  rounded-2xl
                  border
                  border-slate-600/30
                  bg-slate-800/80
                  p-6
                  backdrop-blur-md
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-primary/50
                  hover:bg-slate-700/80
                  hover:shadow-xl
                  hover:shadow-primary/25
                  sm:min-w-[320px]
                  sm:max-w-[400px]
                  sm:flex-1
                  sm:p-8
                "
              >
                <div className="mb-4 flex justify-center">
                  <div
                    className="
                      rounded-xl
                      bg-primary/20
                      p-4
                      transition-colors
                      duration-300
                      group-hover:bg-primary/30
                    "
                  >
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>

                <div
                  className="
                    mb-2
                    text-4xl
                    font-bold
                    text-white
                    transition-colors
                    duration-300
                    group-hover:text-primary
                  "
                >
                  {stat.number}
                </div>

                <div className="font-medium text-slate-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};