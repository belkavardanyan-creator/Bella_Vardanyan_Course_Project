import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp } from 'lucide-react';
import { SkillsExplorerModal } from './SkillsExplorerModal';

interface TrendingSkill {
  name: string;
  category: string;
  growthRate: string;
  professionals: number;
}

const trendingSkills: TrendingSkill[] = [
  { name: 'AI/Machine Learning', category: 'Technology', growthRate: '+185%', professionals: 12450 },
  { name: 'Cloud Architecture', category: 'Technology', growthRate: '+142%', professionals: 9830 },
  { name: 'Product Management', category: 'Business', growthRate: '+98%', professionals: 15670 },
  { name: 'Data Analytics', category: 'Technology', growthRate: '+87%', professionals: 18920 },
  { name: 'Digital Marketing', category: 'Marketing', growthRate: '+76%', professionals: 14230 },
  { name: 'UX Research', category: 'Design', growthRate: '+65%', professionals: 7540 },
];

export function TrendingSkills() {
  const [showExplorer, setShowExplorer] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-blue-600" />
        <h3 className="text-slate-900">Trending Skills</h3>
      </div>
      
      <p className="text-slate-600 text-sm mb-6">
        Most in-demand skills in your network
      </p>
      
      <div className="space-y-3">
        {trendingSkills.map((skill, index) => (
          <div 
            key={skill.name} 
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            onClick={() => {
              setSelectedSkill(skill.name);
              setShowExplorer(true);
            }}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center flex-shrink-0">
                <span className="text-sm">#{index + 1}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-900 truncate">{skill.name}</p>
                <p className="text-xs text-slate-500">{skill.professionals.toLocaleString()} professionals</p>
              </div>
            </div>
            
            <Badge variant="secondary" className="ml-2 bg-green-50 text-green-700 hover:bg-green-100">
              {skill.growthRate}
            </Badge>
          </div>
        ))}
      </div>
      
      <button
        type="button"
        className="w-full text-center text-sm text-blue-600 hover:text-blue-700 mt-4 py-2"
        onClick={() => {
          setSelectedSkill(null);
          setShowExplorer(true);
        }}
      >
        Explore all skills
      </button>

      {showExplorer && (
        <SkillsExplorerModal onClose={() => setShowExplorer(false)} initialSkill={selectedSkill} />
      )}
    </Card>
  );
}
