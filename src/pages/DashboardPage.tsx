import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Bookmark,
  User,

  LogOut,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  MapPin,
  Building2,
  ChevronRight,
  Edit3,
  Save,
  X,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { jobs } from '@/store/data';
import { toast } from 'sonner';

type Tab = 'overview' | 'applications' | 'saved' | 'profile';

const statusConfig = {
  applied: { label: 'Applied', color: 'bg-blue-100 text-blue-700', icon: Clock },
  reviewing: { label: 'Under Review', color: 'bg-yellow-100 text-yellow-700', icon: Eye },
  interview: { label: 'Interview', color: 'bg-purple-100 text-purple-700', icon: Eye },
  offer: { label: 'Offer', color: 'bg-green-100 text-green-700', icon: CheckCircle },
  rejected: { label: 'Not Selected', color: 'bg-red-100 text-red-700', icon: XCircle },
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const navigate = useNavigate();

  const {
    user,
    logout,
    applications,
    savedJobs,
    unsaveJob,
    updateProfile,
  } = useAuthStore();

  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    title: user?.title || '',
    location: user?.location || '',
    bio: user?.bio || '',
  });

  const savedJobDetails = savedJobs
    .map((sj) => jobs.find((j) => j.id === sj.jobId))
    .filter(Boolean);

  const tabs = [
    { id: 'overview' as Tab, label: 'Overview', icon: LayoutDashboard },
    { id: 'applications' as Tab, label: 'Applications', icon: Briefcase },
    { id: 'saved' as Tab, label: 'Saved Jobs', icon: Bookmark },
    { id: 'profile' as Tab, label: 'Profile', icon: User },
  ];

  const handleSaveProfile = () => {
    updateProfile(editForm);
    setIsEditingProfile(false);
    toast.success('Profile updated successfully');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Signed out successfully');
  };

  return (
    <div className="min-h-screen bg-[#F4F4F2] pt-20">
      <div className="mx-auto max-w-6xl px-6 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="heading-lg text-2xl text-[#111114] md:text-3xl">
              DASHBOARD
            </h1>
            <p className="mt-1 text-sm text-[#6D6D70]">
              Welcome back, {user?.name}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-full border border-[#111114]/15 px-4 py-2 text-sm font-medium text-[#111114] transition-all hover:border-red-300 hover:text-red-600"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar */}
          <aside className="w-full shrink-0 lg:w-64">
            <div className="rounded-2xl border border-[#111114]/10 bg-white p-4">
              {/* User Card */}
              <div className="mb-6 flex items-center gap-3 border-b border-[#111114]/10 pb-4">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="h-12 w-12 rounded-full"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#111114]">
                    {user?.name}
                  </p>
                  <p className="truncate text-xs text-[#6D6D70]">{user?.email}</p>
                </div>
              </div>

              {/* Nav */}
              <nav className="flex flex-col gap-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#2F8E92]/10 text-[#2F8E92]'
                        : 'text-[#6D6D70] hover:bg-[#F4F4F2] hover:text-[#111114]'
                    }`}
                  >
                    <tab.icon size={18} />
                    {tab.label}
                    {tab.id === 'applications' && applications.length > 0 && (
                      <span className="ml-auto rounded-full bg-[#2F8E92]/10 px-2 py-0.5 text-xs text-[#2F8E92]">
                        {applications.length}
                      </span>
                    )}
                    {tab.id === 'saved' && savedJobs.length > 0 && (
                      <span className="ml-auto rounded-full bg-[#2F8E92]/10 px-2 py-0.5 text-xs text-[#2F8E92]">
                        {savedJobs.length}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="flex flex-col gap-6">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  <div className="rounded-2xl border border-[#111114]/10 bg-white p-5">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#2F8E92]/10">
                      <Briefcase size={18} className="text-[#2F8E92]" />
                    </div>
                    <p className="text-2xl font-bold text-[#111114]">
                      {applications.length}
                    </p>
                    <p className="text-xs text-[#6D6D70]">Applications</p>
                  </div>
                  <div className="rounded-2xl border border-[#111114]/10 bg-white p-5">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                      <Eye size={18} className="text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-[#111114]">
                      {applications.filter((a) => a.status === 'reviewing' || a.status === 'interview').length}
                    </p>
                    <p className="text-xs text-[#6D6D70]">In Review</p>
                  </div>
                  <div className="rounded-2xl border border-[#111114]/10 bg-white p-5">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                      <CheckCircle size={18} className="text-green-600" />
                    </div>
                    <p className="text-2xl font-bold text-[#111114]">
                      {applications.filter((a) => a.status === 'offer').length}
                    </p>
                    <p className="text-xs text-[#6D6D70]">Offers</p>
                  </div>
                  <div className="rounded-2xl border border-[#111114]/10 bg-white p-5">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
                      <Bookmark size={18} className="text-purple-600" />
                    </div>
                    <p className="text-2xl font-bold text-[#111114]">
                      {savedJobs.length}
                    </p>
                    <p className="text-xs text-[#6D6D70]">Saved</p>
                  </div>
                </div>

                {/* Recent Applications */}
                <div className="rounded-2xl border border-[#111114]/10 bg-white p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-[#111114]">
                      Recent Applications
                    </h3>
                    <button
                      onClick={() => setActiveTab('applications')}
                      className="flex items-center gap-1 text-sm font-medium text-[#2F8E92] hover:text-[#267a7d]"
                    >
                      View all
                      <ChevronRight size={16} />
                    </button>
                  </div>
                  {applications.length === 0 ? (
                    <div className="py-8 text-center">
                      <Briefcase size={32} className="mx-auto mb-3 text-[#6D6D70]/40" />
                      <p className="text-sm text-[#6D6D70]">
                        No applications yet. Start applying to jobs!
                      </p>
                      <button
                        onClick={() => navigate('/jobs')}
                        className="btn-primary mt-4"
                      >
                        Browse Jobs
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {applications.slice(0, 3).map((app) => {
                        const status = statusConfig[app.status];
                        return (
                          <div
                            key={app.id}
                            className="flex items-center justify-between rounded-xl bg-[#F4F4F2] p-4"
                          >
                            <div>
                              <p className="text-sm font-medium text-[#111114]">
                                {app.jobTitle}
                              </p>
                              <p className="text-xs text-[#6D6D70]">
                                {app.company}
                              </p>
                            </div>
                            <span
                              className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${status.color}`}
                            >
                              <status.icon size={12} />
                              {status.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="rounded-2xl border border-[#111114]/10 bg-white p-6">
                  <h3 className="mb-4 text-lg font-semibold text-[#111114]">
                    Quick Actions
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => navigate('/jobs')}
                      className="btn-primary"
                    >
                      Find Jobs
                    </button>
                    <button
                      onClick={() => setActiveTab('profile')}
                      className="btn-secondary"
                    >
                      Edit Profile
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Applications Tab */}
            {activeTab === 'applications' && (
              <div className="rounded-2xl border border-[#111114]/10 bg-white p-6">
                <h3 className="mb-6 text-lg font-semibold text-[#111114]">
                  My Applications
                </h3>
                {applications.length === 0 ? (
                  <div className="py-12 text-center">
                    <Briefcase size={40} className="mx-auto mb-4 text-[#6D6D70]/40" />
                    <p className="mb-2 text-lg font-medium text-[#111114]">
                      No applications yet
                    </p>
                    <p className="mb-6 text-sm text-[#6D6D70]">
                      Start applying to jobs and track your progress here
                    </p>
                    <button
                      onClick={() => navigate('/jobs')}
                      className="btn-primary"
                    >
                      Browse Jobs
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {applications.map((app) => {
                      const status = statusConfig[app.status];
                      return (
                        <div
                          key={app.id}
                          className="flex flex-col gap-3 rounded-xl border border-[#111114]/10 p-4 transition-all hover:border-[#2F8E92]/30 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div>
                            <p className="text-base font-semibold text-[#111114]">
                              {app.jobTitle}
                            </p>
                            <div className="mt-1 flex items-center gap-3 text-sm text-[#6D6D70]">
                              <span>{app.company}</span>
                              <span>Applied {app.appliedAt}</span>
                            </div>
                          </div>
                          <span
                            className={`flex w-fit items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium ${status.color}`}
                          >
                            <status.icon size={12} />
                            {status.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Saved Jobs Tab */}
            {activeTab === 'saved' && (
              <div className="rounded-2xl border border-[#111114]/10 bg-white p-6">
                <h3 className="mb-6 text-lg font-semibold text-[#111114]">
                  Saved Jobs
                </h3>
                {savedJobDetails.length === 0 ? (
                  <div className="py-12 text-center">
                    <Bookmark size={40} className="mx-auto mb-4 text-[#6D6D70]/40" />
                    <p className="mb-2 text-lg font-medium text-[#111114]">
                      No saved jobs
                    </p>
                    <p className="mb-6 text-sm text-[#6D6D70]">
                      Save jobs you're interested in and come back to them later
                    </p>
                    <button
                      onClick={() => navigate('/jobs')}
                      className="btn-primary"
                    >
                      Browse Jobs
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {savedJobDetails.map(
                      (job) =>
                        job && (
                          <div
                            key={job.id}
                            className="flex flex-col gap-3 rounded-xl border border-[#111114]/10 p-4 transition-all hover:border-[#2F8E92]/30 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div
                              className="cursor-pointer"
                              onClick={() => navigate(`/jobs/${job.id}`)}
                            >
                              <p className="text-base font-semibold text-[#111114]">
                                {job.title}
                              </p>
                              <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-[#6D6D70]">
                                <span className="flex items-center gap-1">
                                  <Building2 size={14} />
                                  {job.company}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin size={14} />
                                  {job.location}
                                </span>
                                <span>{job.salary}</span>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => navigate(`/jobs/${job.id}`)}
                                className="btn-primary py-2 text-xs"
                              >
                                Apply
                              </button>
                              <button
                                onClick={() => {
                                  unsaveJob(job.id);
                                  toast.success('Removed from saved');
                                }}
                                className="rounded-full border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition-all hover:bg-red-50"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        )
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="rounded-2xl border border-[#111114]/10 bg-white p-6">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-[#111114]">
                    My Profile
                  </h3>
                  {!isEditingProfile ? (
                    <button
                      onClick={() => setIsEditingProfile(true)}
                      className="flex items-center gap-2 rounded-full border border-[#111114]/15 px-4 py-2 text-sm font-medium text-[#111114] transition-all hover:border-[#2F8E92] hover:text-[#2F8E92]"
                    >
                      <Edit3 size={14} />
                      Edit
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveProfile}
                        className="flex items-center gap-2 rounded-full bg-[#2F8E92] px-4 py-2 text-sm font-medium text-white transition-all hover:bg-[#267a7d]"
                      >
                        <Save size={14} />
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setIsEditingProfile(false);
                          setEditForm({
                            name: user?.name || '',
                            title: user?.title || '',
                            location: user?.location || '',
                            bio: user?.bio || '',
                          });
                        }}
                        className="flex items-center gap-2 rounded-full border border-[#111114]/15 px-4 py-2 text-sm font-medium text-[#111114] transition-all hover:bg-[#F4F4F2]"
                      >
                        <X size={14} />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-6">
                  {/* Avatar & Name */}
                  <div className="flex items-center gap-4">
                    <img
                      src={user?.avatar}
                      alt={user?.name}
                      className="h-20 w-20 rounded-full"
                    />
                    <div>
                      {isEditingProfile ? (
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) =>
                            setEditForm({ ...editForm, name: e.target.value })
                          }
                          className="mb-1 rounded-lg border border-[#111114]/15 bg-[#F4F4F2] px-3 py-2 text-lg font-semibold text-[#111114] outline-none focus:border-[#2F8E92]/40"
                        />
                      ) : (
                        <p className="text-lg font-semibold text-[#111114]">
                          {user?.name}
                        </p>
                      )}
                      <p className="text-sm text-[#6D6D70]">{user?.email}</p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-micro mb-1 block text-[#6D6D70]">
                        Job Title
                      </label>
                      {isEditingProfile ? (
                        <input
                          type="text"
                          value={editForm.title}
                          onChange={(e) =>
                            setEditForm({ ...editForm, title: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#111114]/15 bg-[#F4F4F2] px-3 py-2 text-sm text-[#111114] outline-none focus:border-[#2F8E92]/40"
                        />
                      ) : (
                        <p className="text-sm text-[#111114]">
                          {user?.title || 'Not set'}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-micro mb-1 block text-[#6D6D70]">
                        Location
                      </label>
                      {isEditingProfile ? (
                        <input
                          type="text"
                          value={editForm.location}
                          onChange={(e) =>
                            setEditForm({ ...editForm, location: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#111114]/15 bg-[#F4F4F2] px-3 py-2 text-sm text-[#111114] outline-none focus:border-[#2F8E92]/40"
                        />
                      ) : (
                        <p className="text-sm text-[#111114]">
                          {user?.location || 'Not set'}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-micro mb-1 block text-[#6D6D70]">
                      Bio
                    </label>
                    {isEditingProfile ? (
                      <textarea
                        rows={4}
                        value={editForm.bio}
                        onChange={(e) =>
                          setEditForm({ ...editForm, bio: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#111114]/15 bg-[#F4F4F2] px-3 py-2 text-sm text-[#111114] outline-none focus:border-[#2F8E92]/40"
                      />
                    ) : (
                      <p className="text-sm leading-relaxed text-[#111114]">
                        {user?.bio || 'No bio added yet.'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
