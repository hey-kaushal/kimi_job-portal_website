import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Building2,
  Clock,
  DollarSign,
  Bookmark,
  BookmarkCheck,
  Send,
} from 'lucide-react';
import { jobs } from '@/store/data';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';
import { useState } from 'react';

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, saveJob, unsaveJob, isJobSaved, applyToJob, hasApplied } =
    useAuthStore();
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  const job = jobs.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F4F2]">
        <div className="text-center">
          <h2 className="mb-2 text-xl font-semibold text-[#111114]">
            Job not found
          </h2>
          <button onClick={() => navigate('/jobs')} className="btn-primary">
            Browse Jobs
          </button>
        </div>
      </div>
    );
  }

  const handleSaveJob = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to save jobs');
      navigate('/login');
      return;
    }
    if (isJobSaved(job.id)) {
      unsaveJob(job.id);
      toast.success('Job removed from saved');
    } else {
      saveJob(job.id);
      toast.success('Job saved!');
    }
  };

  const handleApply = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to apply');
      navigate('/login');
      return;
    }
    if (hasApplied(job.id)) {
      toast.info('You have already applied for this job');
      return;
    }
    setShowApplyForm(true);
  };

  const submitApplication = () => {
    applyToJob(job.id, job.title, job.company, coverLetter);
    toast.success('Application submitted successfully!');
    setShowApplyForm(false);
    setCoverLetter('');
  };

  const alreadyApplied = hasApplied(job.id);

  return (
    <div className="min-h-screen bg-[#F4F4F2] pt-20">
      <div className="mx-auto max-w-4xl px-6 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/jobs')}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-[#6D6D70] transition-colors hover:text-[#111114]"
        >
          <ArrowLeft size={16} />
          Back to jobs
        </button>

        {/* Job Header */}
        <div className="mb-8 rounded-2xl border border-[#111114]/10 bg-white p-6 md:p-8">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h1 className="heading-lg mb-2 text-2xl text-[#111114] md:text-3xl">
                {job.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-[#6D6D70]">
                <span className="flex items-center gap-1">
                  <Building2 size={14} />
                  {job.company}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {job.postedAt}
                </span>
              </div>
            </div>
            <button
              onClick={handleSaveJob}
              className="rounded-full p-2 text-[#6D6D70] transition-all hover:bg-[#F4F4F2] hover:text-[#2F8E92]"
            >
              {isJobSaved(job.id) ? (
                <BookmarkCheck size={22} className="text-[#2F8E92]" />
              ) : (
                <Bookmark size={22} />
              )}
            </button>
          </div>

          <div className="mb-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-[#2F8E92]/10 px-4 py-1.5 text-sm font-medium text-[#2F8E92]">
              {job.type}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-[#F4F4F2] px-4 py-1.5 text-sm font-medium text-[#111114]">
              <DollarSign size={14} />
              {job.salary}
            </span>
            <span className="rounded-full bg-[#F4F4F2] px-4 py-1.5 text-sm font-medium text-[#111114]">
              {job.category}
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleApply}
              disabled={alreadyApplied}
              className={`btn-primary flex items-center gap-2 ${
                alreadyApplied ? 'opacity-60 cursor-not-allowed' : ''
              }`}
            >
              <Send size={16} />
              {alreadyApplied ? 'Applied' : 'Apply Now'}
            </button>
            <button
              onClick={handleSaveJob}
              className="btn-secondary"
            >
              {isJobSaved(job.id) ? 'Saved' : 'Save Job'}
            </button>
          </div>
        </div>

        {/* Apply Form */}
        {showApplyForm && (
          <div className="mb-8 rounded-2xl border border-[#2F8E92]/30 bg-white p-6 shadow-lg">
            <h3 className="mb-4 text-lg font-semibold text-[#111114]">
              Submit Your Application
            </h3>
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-[#111114]">
                Cover Letter (optional)
              </label>
              <textarea
                rows={5}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Tell us why you're a great fit for this role..."
                className="w-full rounded-xl border border-[#111114]/15 bg-[#F4F4F2] p-4 text-sm text-[#111114] outline-none transition-all focus:border-[#2F8E92]/40"
              />
            </div>
            <div className="flex gap-3">
              <button onClick={submitApplication} className="btn-primary">
                Submit Application
              </button>
              <button
                onClick={() => setShowApplyForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Job Description */}
        <div className="rounded-2xl border border-[#111114]/10 bg-white p-6 md:p-8">
          <h2 className="mb-4 text-xl font-semibold text-[#111114]">
            About this role
          </h2>
          <p className="mb-6 leading-relaxed text-[#6D6D70]">
            {job.description}
          </p>

          <h3 className="mb-4 text-lg font-semibold text-[#111114]">
            Requirements
          </h3>
          <ul className="space-y-3">
            {job.requirements.map((req, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#2F8E92]" />
                <span className="text-[#6D6D70]">{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
