import { ProfessionalCard } from './ProfessionalCard';
import { Professional } from '../App';

interface ProfessionalGridProps {
  onViewProfile: (professional: Professional) => void;
  onMessage: (professional: Professional) => void;
}

const mockProfessionals: Professional[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    profession: 'Software Engineering',
    title: 'Senior Software Engineer',
    location: 'San Francisco, CA',
    bio: 'Passionate about building scalable systems and mentoring junior developers. 10+ years in full-stack development.',
    skills: ['React', 'Node.js', 'AWS', 'Python', 'System Design'],
    experience: '10+ years',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    connections: 1250,
    isConnected: false,
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    profession: 'Marketing',
    title: 'Marketing Director',
    location: 'New York, NY',
    bio: 'Strategic marketing leader with expertise in digital marketing and brand development.',
    skills: ['Digital Marketing', 'SEO', 'Brand Strategy', 'Analytics', 'Content Marketing'],
    experience: '8 years',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    connections: 890,
    isConnected: true,
  },
  {
    id: '3',
    name: 'Emily Watson',
    profession: 'Healthcare',
    title: 'Clinical Psychologist',
    location: 'Boston, MA',
    bio: 'Specialized in cognitive behavioral therapy and mental health advocacy.',
    skills: ['CBT', 'Mental Health', 'Counseling', 'Research', 'Patient Care'],
    experience: '12 years',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    connections: 650,
    isConnected: false,
  },
  {
    id: '4',
    name: 'David Kim',
    profession: 'Design',
    title: 'UX/UI Designer',
    location: 'Seattle, WA',
    bio: 'Creating beautiful and intuitive user experiences. Love collaborating with developers.',
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'UI/UX'],
    experience: '6 years',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    connections: 1100,
    isConnected: false,
  },
  {
    id: '5',
    name: 'Jessica Thompson',
    profession: 'Finance',
    title: 'Financial Analyst',
    location: 'Chicago, IL',
    bio: 'Helping businesses make data-driven financial decisions. CFA Level III candidate.',
    skills: ['Financial Modeling', 'Excel', 'Data Analysis', 'Forecasting', 'Risk Management'],
    experience: '7 years',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400',
    connections: 780,
    isConnected: true,
  },
  {
    id: '6',
    name: 'Robert Johnson',
    profession: 'Education',
    title: 'High School Math Teacher',
    location: 'Austin, TX',
    bio: 'Making math accessible and fun for students. Educational technology enthusiast.',
    skills: ['Mathematics', 'Curriculum Design', 'EdTech', 'Mentoring', 'Assessment'],
    experience: '15 years',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    connections: 420,
    isConnected: false,
  },
  {
    id: '7',
    name: 'Priya Sharma',
    profession: 'Legal',
    title: 'Corporate Attorney',
    location: 'Los Angeles, CA',
    bio: 'Specializing in corporate law and intellectual property. Advocate for startup legal education.',
    skills: ['Corporate Law', 'IP Law', 'Contract Negotiation', 'Compliance', 'Legal Research'],
    experience: '9 years',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    connections: 950,
    isConnected: false,
  },
  {
    id: '8',
    name: 'James Anderson',
    profession: 'Engineering',
    title: 'Mechanical Engineer',
    location: 'Detroit, MI',
    bio: 'Innovative engineer focused on sustainable manufacturing and automation.',
    skills: ['CAD', 'Manufacturing', 'Automation', 'Project Management', 'Quality Control'],
    experience: '11 years',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    connections: 530,
    isConnected: false,
  },
];

export function ProfessionalGrid({ onViewProfile, onMessage }: ProfessionalGridProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8 text-center">
        <h2 className="text-slate-900 mb-2">Join Our Professional Community</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Register now to search and connect with thousands of professionals from various industries. 
          Build meaningful connections and grow your network.
        </p>
        <div className="mt-6">
          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Register to Start Networking
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 mb-8">
        <h3 className="text-slate-900 mb-4 text-center">Preview: Meet Our Professionals</h3>
        <p className="text-slate-600 text-center mb-6 text-sm">
          Here's a glimpse of the diverse professionals waiting to connect with you
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockProfessionals.slice(0, 4).map(professional => (
            <ProfessionalCard 
              key={professional.id}
              professional={professional}
              onViewProfile={onViewProfile}
              onMessage={onMessage}
            />
          ))}
        </div>
        <div className="text-center mt-6">
          <p className="text-slate-500 text-sm">
            And {mockProfessionals.length - 4}+ more professionals across {new Set(mockProfessionals.map(p => p.profession)).size} different industries
          </p>
        </div>
      </div>
    </div>
  );
}
