import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, User, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const register = useAuthStore((state) => state.register);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const success = register(name, email, password);
      if (success) {
        toast.success('Account created successfully!');
        navigate('/dashboard');
      }
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F4F2] px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-block">
            <span className="font-['Space_Grotesk'] text-2xl font-bold text-[#111114]">
              RecruitPro
            </span>
          </Link>
          <h1 className="mt-6 heading-lg text-2xl text-[#111114]">
            GET STARTED
          </h1>
          <p className="mt-2 text-sm text-[#6D6D70]">
            Create your account to start applying
          </p>
        </div>

        <div className="rounded-2xl border border-[#111114]/10 bg-white p-6 md:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#111114]">
                Full Name
              </label>
              <div className="relative">
                <User
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6D6D70]"
                />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-full border border-[#111114]/15 bg-[#F4F4F2] py-3 pl-12 pr-5 text-sm text-[#111114] outline-none transition-all focus:border-[#2F8E92]/40"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#111114]">
                Email
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6D6D70]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-full border border-[#111114]/15 bg-[#F4F4F2] py-3 pl-12 pr-5 text-sm text-[#111114] outline-none transition-all focus:border-[#2F8E92]/40"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#111114]">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6D6D70]"
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full rounded-full border border-[#111114]/15 bg-[#F4F4F2] py-3 pl-12 pr-5 text-sm text-[#111114] outline-none transition-all focus:border-[#2F8E92]/40"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary mt-2 flex w-full items-center justify-center gap-2"
            >
              {isLoading ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <UserPlus size={16} />
                  Create Account
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#6D6D70]">
              Already have an account?{' '}
              <Link
                to="/login"
                className="inline-flex items-center gap-1 font-medium text-[#2F8E92] hover:text-[#267a7d]"
              >
                Sign in
                <ArrowRight size={14} />
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#6D6D70]">
          Demo: Use any details to create an account
        </p>
      </div>
    </div>
  );
}
