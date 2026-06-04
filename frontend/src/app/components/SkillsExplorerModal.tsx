import { X } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const allSkills = [
  { name: 'AI/Machine Learning', category: 'Technology', growthRate: '+185%', professionals: 12450, description: 'Building intelligent systems, models, and automation pipelines.' },
  { name: 'Cloud Architecture', category: 'Technology', growthRate: '+142%', professionals: 9830, description: 'Designing scalable, secure cloud infrastructure on AWS, Azure, and GCP.' },
  { name: 'Product Management', category: 'Business', growthRate: '+98%', professionals: 15670, description: 'Leading product strategy, roadmaps, and cross-functional delivery.' },
  { name: 'Data Analytics', category: 'Technology', growthRate: '+87%', professionals: 18920, description: 'Turning data into actionable business insights.' },
  { name: 'Digital Marketing', category: 'Marketing', growthRate: '+76%', professionals: 14230, description: 'SEO, content, paid media, and growth marketing.' },
  { name: 'UX Research', category: 'Design', growthRate: '+65%', professionals: 7540, description: 'User interviews, usability testing, and design validation.' },
];

interface SkillsExplorerModalProps {
  onClose: () => void;
  initialSkill?: string | null;
}

export function SkillsExplorerModal({ onClose, initialSkill }: SkillsExplorerModalProps) {
  const selected = allSkills.find((s) => s.name === initialSkill) || allSkills[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-slate-900 text-lg font-semibold">Explore skills</h3>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-4 rounded-lg mb-6" style={{ backgroundColor: '#eaeaea' }}>
          <h4 className="text-slate-900 font-medium mb-1">{selected.name}</h4>
          <p className="text-sm text-slate-600 mb-2">{selected.description}</p>
          <div className="flex gap-2 flex-wrap">
            <Badge>{selected.category}</Badge>
            <Badge variant="secondary">{selected.growthRate} growth</Badge>
            <Badge variant="outline">{selected.professionals.toLocaleString()} professionals</Badge>
          </div>
        </div>

        <div className="space-y-2">
          {allSkills.map((skill) => (
            <div key={skill.name} className="p-3 border border-slate-200 rounded-lg hover:bg-slate-50">
              <p className="text-slate-900 font-medium">{skill.name}</p>
              <p className="text-xs text-slate-500">{skill.category} · {skill.professionals.toLocaleString()} members</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
