import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, MapPin, Building2, Filter, X, Bookmark, BookmarkCheck } from 'lucide-react';
import { jobs, categories } from '@/store/data';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';

const jobTypes = ['All', 'Remote', 'Hybrid', 'On-site'];

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, saveJob, unsaveJob, isJobSaved } = useAuthStore();

  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'All';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedType, setSelectedType] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const params: Record<string, string> = {};
    if (searchQuery) params.search = searchQuery;
    if (selectedCategory !== 'All') params.category = selectedCategory;
    setSearchParams(params);
  }, [searchQuery, selectedCategory, setSearchParams]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        !searchQuery ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' ||
        job.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesType =
        selectedType === 'All' || job.type === selectedType;

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [searchQuery, selectedCategory, selectedType]);

  const handleSaveJob = (jobId: string) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to save jobs');
      navigate('/login');
      return;
    }
    if (isJobSaved(jobId)) {
      unsaveJob(jobId);
      toast.success('Job removed from saved');
    } else {
      saveJob(jobId);
      toast.success('Job saved!');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F2] pt-20">
      <div className="mx-auto max-w-6xl px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="heading-lg mb-2 text-3xl text-[#111114] md:text-4xl">
            BROWSE JOBS
          </h1>
          <p className="text-[#6D6D70]">
            {filteredJobs.length} open roles matching your criteria
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-6">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6D6D70]"
              />
              <input
                type="text"
                placeholder="Job title, keyword, or company"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-[#111114]/15 bg-white py-3.5 pl-12 pr-5 text-sm text-[#111114] outline-none transition-all focus:border-[#2F8E92]/40 focus:shadow-md"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6D6D70] hover:text-[#111114]"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-all ${
                showFilters
                  ? 'border-[#2F8E92] bg-[#2F8E92] text-white'
                  : 'border-[#111114]/15 bg-white text-[#111114] hover:border-[#2F8E92]'
              }`}
            >
              <Filter size={16} />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-4 rounded-2xl border border-[#111114]/10 bg-white p-5">
              <div className="mb-4">
                <h3 className="text-micro mb-3 text-[#6D6D70]">Category</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={
                      selectedCategory === 'All' ? 'pill-active' : 'pill-outline'
                    }
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.name)}
                      className={
                        selectedCategory === cat.name
                          ? 'pill-active'
                          : 'pill-outline'
                      }
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-micro mb-3 text-[#6D6D70]">Job Type</h3>
                <div className="flex flex-wrap gap-2">
                  {jobTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={
                        selectedType === type ? 'pill-active' : 'pill-outline'
                      }
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Job Cards */}
        <div className="flex flex-col gap-4">
          {filteredJobs.length === 0 ? (
            <div className="rounded-2xl border border-[#111114]/10 bg-white p-12 text-center">
              <p className="text-lg font-medium text-[#111114]">No jobs found</p>
              <p className="mt-2 text-sm text-[#6D6D70]">
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => navigate(`/jobs/${job.id}`)}
                className="group cursor-pointer rounded-2xl border border-[#111114]/10 bg-white p-5 transition-all hover:border-[#2F8E92]/30 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-1 flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-[#111114] group-hover:text-[#2F8E92] transition-colors">
                        {job.title}
                      </h3>
                      {job.featured && (
                        <span className="rounded-full bg-[#2F8E92]/10 px-2.5 py-0.5 text-xs font-medium text-[#2F8E92]">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="mb-3 flex flex-wrap items-center gap-4 text-sm text-[#6D6D70]">
                      <span className="flex items-center gap-1">
                        <Building2 size={14} />
                        {job.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {job.location}
                      </span>
                      <span className="rounded-full bg-[#F4F4F2] px-3 py-0.5 text-xs">
                        {job.type}
                      </span>
                    </div>
                    <p className="mb-3 text-sm leading-relaxed text-[#6D6D70] line-clamp-2">
                      {job.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#111114]">
                        {job.salary}
                      </span>
                      <span className="text-xs text-[#6D6D70]">
                        {job.postedAt}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSaveJob(job.id);
                    }}
                    className="ml-4 rounded-full p-2 text-[#6D6D70] transition-all hover:bg-[#F4F4F2] hover:text-[#2F8E92]"
                  >
                    {isJobSaved(job.id) ? (
                      <BookmarkCheck size={20} className="text-[#2F8E92]" />
                    ) : (
                      <Bookmark size={20} />
                    )}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
