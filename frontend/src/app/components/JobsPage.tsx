import { useEffect, useState } from 'react';
import { Search, MapPin, Briefcase, DollarSign, Clock, Bookmark, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { apiGet, apiPost } from '../lib/api';
import { toast } from 'sonner@2.0.3';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Freelance';
  salary: string;
  postedDate: string;
  description: string;
  requirements: string[];
  experience: 'Entry' | 'Mid' | 'Senior';
  industry: string;
  isNew: boolean;
  isSaved: boolean;
  companyLogo: string;
}

export function JobsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedExperience, setSelectedExperience] = useState<string>('All');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [sortBy, setSortBy] = useState('Most Recent');

  const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Freelance'];
  const experienceLevels = ['All', 'Entry', 'Mid', 'Senior'];
  const industries = ['All', 'Technology', 'Design', 'Marketing', 'Media'];

  const filteredJobs = [...jobs].sort((a, b) => {
    if (sortBy === 'Salary: High to Low') {
      return b.salary.localeCompare(a.salary);
    }
    if (sortBy === 'Salary: Low to High') {
      return a.salary.localeCompare(b.salary);
    }
    return 0;
  });

  const loadJobs = async () => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    if (selectedType !== 'All') params.set('type', selectedType);
    if (selectedExperience !== 'All') params.set('experience', selectedExperience);
    if (selectedIndustry !== 'All') params.set('industry', selectedIndustry);

    const query = params.toString();
    const res = await apiGet<Job[]>(`/api/jobs.php${query ? `?${query}` : ''}`);
    if (!res.ok) {
      toast.error(res.error || 'Could not load jobs');
      return;
    }
    setJobs(res.data);
  };

  useEffect(() => {
    void loadJobs();
  }, [searchQuery, selectedType, selectedExperience, selectedIndustry]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedType('All');
    setSelectedExperience('All');
    setSelectedIndustry('All');
  };

  const toggleSaveJob = (jobId: string) => {
    void (async () => {
      const res = await apiPost<{ jobId: string; isSaved: boolean }>('/api/toggle_saved_job.php', { jobId: Number(jobId) });
      if (!res.ok) {
        toast.error(res.error || 'Could not update saved job');
        return;
      }

      setJobs((prev) => prev.map((job) => (job.id === res.data.jobId ? { ...job, isSaved: res.data.isSaved } : job)));
      toast.success(res.data.isSaved ? 'Job saved' : 'Job removed from saved');
    })();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-slate-900 mb-4">Find Your Next Opportunity</h1>
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                placeholder="Search jobs, companies, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-50"
              />
            </div>
            <Button style={{ backgroundColor: '#2e4556' }} className="text-white" onClick={() => void loadJobs()}>
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h3 className="text-slate-900 mb-4">Filters</h3>
              
              {/* Job Type Filter */}
              <div className="mb-6">
                <h4 className="text-slate-700 mb-3">Job Type</h4>
                <div className="space-y-2">
                  {jobTypes.map(type => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedType === type
                          ? 'bg-slate-900 text-white'
                          : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Level Filter */}
              <div className="mb-6">
                <h4 className="text-slate-700 mb-3">Experience Level</h4>
                <div className="space-y-2">
                  {experienceLevels.map(level => (
                    <button
                      key={level}
                      onClick={() => setSelectedExperience(level)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedExperience === level
                          ? 'bg-slate-900 text-white'
                          : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Industry Filter */}
              <div className="mb-6">
                <h4 className="text-slate-700 mb-3">Industry</h4>
                <div className="space-y-2">
                  {industries.map(industry => (
                    <button
                      key={industry}
                      onClick={() => setSelectedIndustry(industry)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedIndustry === industry
                          ? 'bg-slate-900 text-white'
                          : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      {industry}
                    </button>
                  ))}
                </div>
              </div>

              <Button variant="outline" className="w-full" onClick={resetFilters}>
                Reset Filters
              </Button>
            </Card>
          </div>

          {/* Job Listings */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-slate-600">
                {filteredJobs.length} jobs found
              </p>
              <select
                className="px-4 py-2 border border-slate-300 rounded-lg bg-white text-slate-700"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option>Most Recent</option>
                <option>Salary: High to Low</option>
                <option>Salary: Low to High</option>
              </select>
            </div>

            <div className="space-y-4">
              {filteredJobs.map(job => (
                <Card 
                  key={job.id} 
                  className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedJob(job)}
                >
                  <div className="flex gap-4">
                    <ImageWithFallback
                      src={job.companyLogo}
                      alt={job.company}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-slate-900">{job.title}</h3>
                            {job.isNew && (
                              <Badge className="bg-green-500 text-white">New</Badge>
                            )}
                          </div>
                          <p className="text-slate-600">{job.company}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSaveJob(job.id);
                          }}
                          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                        >
                          <Bookmark 
                            className={`w-5 h-5 ${job.isSaved ? 'fill-blue-600 text-blue-600' : 'text-slate-400'}`}
                          />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-4 mb-3 text-sm text-slate-600">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {job.type}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {job.salary}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.postedDate}
                        </div>
                      </div>

                      <p className="text-slate-700 mb-3">{job.description}</p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {job.requirements.slice(0, 4).map((req, index) => (
                          <Badge key={index} variant="secondary">
                            {req}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          style={{ backgroundColor: '#2e4556' }}
                          className="text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedJob(job);
                          }}
                        >
                          Apply Now
                        </Button>
                        <Button
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedJob(job);
                          }}
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <Card className="p-12 text-center">
                <Briefcase className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-slate-900 mb-2">No jobs found</h3>
                <p className="text-slate-600">
                  Try adjusting your filters or search criteria
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>

      {selectedJob && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedJob(null)}
        >
          <Card
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-4">
                <ImageWithFallback
                  src={selectedJob.companyLogo}
                  alt={selectedJob.company}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <h2 className="text-slate-900 text-xl font-semibold">{selectedJob.title}</h2>
                  <p className="text-slate-600">{selectedJob.company}</p>
                  {selectedJob.isNew && (
                    <Badge className="mt-2 bg-green-500 text-white">New</Badge>
                  )}
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedJob(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-500" />
                {selectedJob.location}
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-slate-500" />
                {selectedJob.type}
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-slate-500" />
                {selectedJob.salary}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-500" />
                Posted {selectedJob.postedDate}
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-slate-900 font-medium mb-2">Job description</h3>
              <p className="text-slate-700">{selectedJob.description}</p>
            </div>

            <div className="mb-4">
              <h3 className="text-slate-900 font-medium mb-2">Requirements</h3>
              <div className="flex flex-wrap gap-2">
                {selectedJob.requirements.map((req, index) => (
                  <Badge key={index} variant="secondary">
                    {req}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
              <Badge variant="outline">Experience: {selectedJob.experience}</Badge>
              <Badge variant="outline">Industry: {selectedJob.industry}</Badge>
            </div>

            <div className="flex gap-2">
              <Button
                style={{ backgroundColor: '#2e4556' }}
                className="text-white"
                onClick={() => {
                  toast.success(`Application started for ${selectedJob.title}`);
                }}
              >
                Apply Now
              </Button>
              <Button variant="outline" onClick={() => setSelectedJob(null)}>
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
