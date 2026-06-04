import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';

interface FilterBarProps {
  onFilter: (profession: string, searchQuery: string) => void;
}

const professions = [
  'All Professions',
  'Software Engineering',
  'Marketing',
  'Healthcare',
  'Design',
  'Finance',
  'Education',
  'Legal',
  'Engineering',
];

export function FilterBar({ onFilter }: FilterBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfession, setSelectedProfession] = useState('all');

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onFilter(selectedProfession, value);
  };

  const handleProfessionChange = (value: string) => {
    setSelectedProfession(value);
    onFilter(value, searchQuery);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="Search by name, skills, or keywords..." 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <Select value={selectedProfession} onValueChange={handleProfessionChange}>
            <SelectTrigger className="w-[200px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by profession" />
            </SelectTrigger>
            <SelectContent>
              {professions.map((profession, index) => (
                <SelectItem 
                  key={index} 
                  value={index === 0 ? 'all' : profession}
                >
                  {profession}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
