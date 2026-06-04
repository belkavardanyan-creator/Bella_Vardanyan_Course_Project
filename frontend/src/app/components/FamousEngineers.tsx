import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Rocket, Code, Cpu, Globe } from 'lucide-react';

const famousEngineers = [
  {
    name: 'Elon Musk',
    title: 'CEO of SpaceX & Tesla',
    field: 'Aerospace & Automotive Engineering',
    icon: <Rocket className="w-6 h-6 text-orange-600" />,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800',
    story: 'Revolutionary entrepreneur who transformed electric vehicles and space exploration. Founded SpaceX with the vision of making humanity multi-planetary and led Tesla to accelerate the world\'s transition to sustainable energy. His engineering approach combines ambitious goals with practical execution.',
    achievements: [
      'First private company to send humans to space',
      'Revolutionized electric vehicle industry',
      'Advanced reusable rocket technology',
      'Pioneering autonomous driving systems',
    ],
  },
  {
    name: 'Tim Berners-Lee',
    title: 'Inventor of the World Wide Web',
    field: 'Computer Science & Software Engineering',
    icon: <Globe className="w-6 h-6 text-blue-600" />,
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800',
    story: 'Created the World Wide Web in 1989, fundamentally changing how humanity communicates and shares information. His vision of an open, accessible internet has shaped the digital age. Continues to advocate for web standards and digital rights.',
    achievements: [
      'Invented HTML, HTTP, and URLs',
      'Created the first web browser',
      'Founded the World Wide Web Consortium (W3C)',
      'Knighted for services to the internet',
    ],
  },
  {
    name: 'Sundar Pichai',
    title: 'CEO of Google & Alphabet',
    field: 'Engineering & Technology Leadership',
    icon: <Code className="w-6 h-6 text-green-600" />,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    story: 'Led the development of Google Chrome and Chrome OS before becoming CEO. Under his leadership, Google has advanced AI technology, cloud computing, and quantum computing. His engineering background drives Google\'s innovation in search, AI, and infrastructure.',
    achievements: [
      'Developed Google Chrome browser',
      'Led Google\'s AI transformation',
      'Expanded cloud computing services',
      'Advanced quantum computing research',
    ],
  },
  {
    name: 'Jensen Huang',
    title: 'CEO & Co-Founder of NVIDIA',
    field: 'Computer Graphics & AI Engineering',
    icon: <Cpu className="w-6 h-6 text-purple-600" />,
    image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800',
    story: 'Pioneered GPU technology that revolutionized gaming, AI, and scientific computing. Founded NVIDIA in 1993 and transformed it into a leader in AI computing. His vision made GPUs essential for machine learning and autonomous systems.',
    achievements: [
      'Pioneered GPU computing technology',
      'Enabled modern AI and deep learning',
      'Advanced autonomous vehicle technology',
      'Revolutionized data center computing',
    ],
  },
  {
    name: 'Fei-Fei Li',
    title: 'AI Pioneer & Computer Scientist',
    field: 'Artificial Intelligence & Computer Vision',
    icon: <Award className="w-6 h-6 text-pink-600" />,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
    story: 'Created ImageNet, the dataset that launched the deep learning revolution. Former VP and Chief Scientist of AI at Google Cloud. Her work in computer vision and AI ethics has shaped how machines understand visual data and how we think about responsible AI.',
    achievements: [
      'Created ImageNet dataset',
      'Advanced computer vision research',
      'Co-founded AI4ALL for diversity in AI',
      'Leading advocate for human-centered AI',
    ],
  },
];

export function FamousEngineers({ onNavigateToRegister }: { onNavigateToRegister?: () => void }) {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-slate-900 mb-4">Famous Engineers of the 21st Century</h2>
          <p className="text-slate-600 max-w-3xl mx-auto">
            Get inspired by the stories of visionary engineers who are shaping our world through innovation, 
            perseverance, and groundbreaking technological advances.
          </p>
        </div>

        <div className="space-y-8">
          {famousEngineers.map((engineer, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="relative h-80 lg:h-auto">
                  <ImageWithFallback 
                    src={engineer.image}
                    alt={engineer.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="bg-white rounded-full p-3 shadow-lg">
                      {engineer.icon}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2 p-6 lg:p-8">
                  <div className="mb-4">
                    <h3 className="text-slate-900 mb-2">{engineer.name}</h3>
                    <p className="text-blue-600 mb-2">{engineer.title}</p>
                    <Badge variant="secondary">{engineer.field}</Badge>
                  </div>

                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {engineer.story}
                  </p>

                  <div>
                    <h4 className="text-slate-900 mb-3">Key Achievements</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {engineer.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                          <span className="text-slate-600 text-sm">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="p-8 inline-block" style={{ backgroundColor: '#eaeaea' }}>
            <p className="text-slate-700 mb-4">
              Want to connect with inspiring engineers and professionals?
            </p>
            <button 
              className="px-8 py-3 text-white rounded-lg hover:opacity-90 transition-colors"
              style={{ backgroundColor: '#2e4556' }}
              onClick={onNavigateToRegister}
            >
              Register Now to Start Networking
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}