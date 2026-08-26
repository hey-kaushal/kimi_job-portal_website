export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  type: 'Remote' | 'Hybrid' | 'On-site';
  category: string;
  salary: string;
  description: string;
  requirements: string[];
  postedAt: string;
  featured?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  title?: string;
  location?: string;
  bio?: string;
  resume?: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  status: 'applied' | 'reviewing' | 'interview' | 'offer' | 'rejected';
  appliedAt: string;
  coverLetter?: string;
}

export interface SavedJob {
  jobId: string;
  savedAt: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  count: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}
