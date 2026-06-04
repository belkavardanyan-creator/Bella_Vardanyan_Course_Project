import { Card } from "./ui/card";
import {
  Users,
  Target,
  Heart,
  Zap,
  Award,
  Globe,
  Briefcase,
  Calendar,
  MapPin,
  Clock,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

const values = [
  {
    icon: <Users className="w-8 h-8 text-blue-600" />,
    title: "Community First",
    description:
      "We believe in the power of meaningful connections and building a supportive professional community.",
  },
  {
    icon: <Target className="w-8 h-8 text-blue-600" />,
    title: "Purposeful Networking",
    description:
      "Every connection should have purpose. We help professionals find the right people at the right time.",
  },
  {
    icon: <Heart className="w-8 h-8 text-blue-600" />,
    title: "Authentic Relationships",
    description:
      "We encourage genuine interactions that lead to lasting professional relationships.",
  },
  {
    icon: <Zap className="w-8 h-8 text-blue-600" />,
    title: "Innovation Driven",
    description:
      "Constantly evolving our platform to meet the changing needs of modern professionals.",
  },
];

const stats = [
  { number: "50,000+", label: "Active Professionals" },
  { number: "120+", label: "Industries Represented" },
  { number: "1M+", label: "Connections Made" },
  { number: "150+", label: "Countries Worldwide" },
];

const team = [
  {
    name: "Sarah Mitchell",
    role: "CEO & Co-Founder",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    bio: "Former tech executive passionate about building communities",
  },
  {
    name: "David Park",
    role: "CTO & Co-Founder",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    bio: "Software architect with 15 years of experience in networking platforms",
  },
  {
    name: "Maria Garcia",
    role: "Head of Community",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    bio: "Community builder dedicated to fostering meaningful connections",
  },
  {
    name: "James Wilson",
    role: "Head of Product",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    bio: "Product strategist focused on user-centric design",
  },
];

export function AboutUs() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <div
        className="text-white py-20"
        style={{
          background:
            "linear-gradient(135deg, #2e4556 0%, #1a2a38 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-white mb-6">About ProConnect</h1>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto">
            We're on a mission to connect professionals across
            industries, foster collaboration, and create
            opportunities for growth and learning worldwide.
          </p>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-slate-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-slate-600">
              <p>
                ProConnect was founded in 2020 with a simple yet
                powerful vision: to break down the barriers that
                prevent professionals from connecting with the
                right people at the right time.
              </p>
              <p>
                We noticed that despite the digital age,
                meaningful professional connections were still
                hard to come by. Traditional networking felt
                forced, and online platforms often prioritized
                quantity over quality.
              </p>
              <p>
                So we built ProConnect—a platform designed to
                facilitate authentic, purposeful connections
                between professionals across all industries.
                Today, we're proud to serve over 50,000
                professionals from 120+ different fields
                worldwide.
              </p>
            </div>
          </div>
          <div className="relative">
            <Card className="overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
                alt="Team collaboration"
                className="w-full h-[400px] object-cover"
              />
            </Card>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <Card
            className="p-8 border-2"
            style={{ borderColor: "#2e4556" }}
          >
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: "#eaeaea" }}
            >
              <Target
                className="w-6 h-6"
                style={{ color: "#2e4556" }}
              />
            </div>
            <h3 className="text-slate-900 mb-4">Our Mission</h3>
            <p className="text-slate-600">
              To empower professionals worldwide by creating
              meaningful connections that drive collaboration,
              learning, and career growth. We strive to make
              professional networking accessible, authentic, and
              valuable for everyone.
            </p>
          </Card>

          <Card
            className="p-8 border-2"
            style={{ borderColor: "#2e4556" }}
          >
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: "#eaeaea" }}
            >
              <Globe
                className="w-6 h-6"
                style={{ color: "#2e4556" }}
              />
            </div>
            <h3 className="text-slate-900 mb-4">Our Vision</h3>
            <p className="text-slate-600">
              To become the world's most trusted platform for
              professional connections, where every member can
              find mentors, collaborators, and opportunities
              that accelerate their career journey and
              contribute to their success.
            </p>
          </Card>
        </div>

        {/* Stats */}
        <div
          className="rounded-2xl p-12 mb-20 text-white"
          style={{
            background:
              "linear-gradient(135deg, #2e4556 0%, #1a2a38 100%)",
          }}
        >
          <h2 className="text-white text-center mb-12">
            Our Impact
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-200">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-slate-900 mb-4">Our Values</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape
              how we build our platform and community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-shadow"
              >
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-slate-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-slate-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              A diverse group of passionate individuals
              dedicated to transforming professional networking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <ImageWithFallback
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-slate-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 text-sm mb-3">
                    {member.role}
                  </p>
                  <p className="text-slate-600 text-sm">
                    {member.bio}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Jobs Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Briefcase className="w-8 h-8" style={{ color: "#2e4556" }} />
              <h2 className="text-slate-900">Career Opportunities</h2>
            </div>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Explore job openings from our community members and partner companies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0" style={{ backgroundColor: "#eaeaea" }}>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=100&h=100&fit=crop"
                    alt="Company"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-slate-900 mb-1">Senior Software Engineer</h3>
                  <p className="text-slate-600 text-sm">TechCorp Solutions</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="w-4 h-4" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Briefcase className="w-4 h-4" />
                  <span>Full-time</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="w-4 h-4" />
                  <span>Posted 2 days ago</span>
                </div>
              </div>
              <Badge style={{ backgroundColor: "#eaeaea" }}>Technology</Badge>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0" style={{ backgroundColor: "#eaeaea" }}>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop"
                    alt="Company"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-slate-900 mb-1">Product Designer</h3>
                  <p className="text-slate-600 text-sm">Creative Studio Inc</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="w-4 h-4" />
                  <span>New York, NY</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Briefcase className="w-4 h-4" />
                  <span>Full-time</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="w-4 h-4" />
                  <span>Posted 1 week ago</span>
                </div>
              </div>
              <Badge style={{ backgroundColor: "#eaeaea" }}>Design</Badge>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0" style={{ backgroundColor: "#eaeaea" }}>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&h=100&fit=crop"
                    alt="Company"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-slate-900 mb-1">Marketing Manager</h3>
                  <p className="text-slate-600 text-sm">Growth Partners</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="w-4 h-4" />
                  <span>Austin, TX</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Briefcase className="w-4 h-4" />
                  <span>Full-time</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="w-4 h-4" />
                  <span>Posted 3 days ago</span>
                </div>
              </div>
              <Badge style={{ backgroundColor: "#eaeaea" }}>Marketing</Badge>
            </Card>
          </div>

          <div className="text-center mt-8">
            <p className="text-slate-600 mb-4">Sign up to see all job opportunities</p>
          </div>
        </div>

        {/* Upcoming Events Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Calendar className="w-8 h-8" style={{ color: "#2e4556" }} />
              <h2 className="text-slate-900">Upcoming Events</h2>
            </div>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Join our community events to network, learn, and grow together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=300&fit=crop"
                alt="Event"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <Badge className="mb-3" style={{ backgroundColor: "#2e4556", color: "white" }}>Webinar</Badge>
                <h3 className="text-slate-900 mb-3">Future of AI in Professional Networking</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span>Dec 15, 2024</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span>2:00 PM - 3:30 PM EST</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4" />
                    <span>Online</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users className="w-4 h-4" />
                    <span>234 registered</span>
                  </div>
                </div>
                <p className="text-slate-600 text-sm">
                  Join industry leaders as they discuss the transformative impact of AI on professional networking.
                </p>
              </div>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=300&fit=crop"
                alt="Event"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <Badge className="mb-3" style={{ backgroundColor: "#2e4556", color: "white" }}>Networking</Badge>
                <h3 className="text-slate-900 mb-3">Startup Founders Networking Mixer</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span>Dec 20, 2024</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span>6:00 PM - 9:00 PM PST</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4" />
                    <span>San Francisco, CA</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users className="w-4 h-4" />
                    <span>156 registered</span>
                  </div>
                </div>
                <p className="text-slate-600 text-sm">
                  Connect with fellow startup founders, share experiences, and build valuable relationships.
                </p>
              </div>
            </Card>
          </div>

          <div className="text-center mt-8">
            <p className="text-slate-600 mb-4">Sign up to see all events and register</p>
          </div>
        </div>

        {/* Join Us Section */}
        <Card
          className="p-12 text-center"
          style={{ backgroundColor: "#eaeaea" }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: "#2e4556" }}
          >
            <Award className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-slate-900 mb-4">
            Join Our Growing Community
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Whether you're looking to expand your network, find
            collaborators, or advance your career, ProConnect is
            here to help you make meaningful professional
            connections.
          </p>
        </Card>
      </div>
    </div>
  );
}