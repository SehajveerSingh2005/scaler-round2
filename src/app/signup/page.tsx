"use client";
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register, isLoading } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      router.push('/');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-[calc(100vh-130px)] bg-[#f1f3f6] flex items-center justify-center py-12 px-4">
      <div className="bg-white w-full max-w-[850px] flex shadow-lg rounded-sm overflow-hidden min-h-[520px]">
        {/* Left Side: Info */}
        <div className="bg-[#2874f0] w-[40%] p-10 flex flex-col justify-between text-white relative overflow-hidden">
          <div>
            <h1 className="text-[28px] font-bold mb-4">Looks like you're new here!</h1>
            <p className="text-[18px] text-[#dbdbdb] leading-relaxed">Sign up with your email to get started</p>
          </div>
          <div className="relative z-10">
            <svg width="200" height="150" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-50">
               <path d="M100 20C50 20 20 60 20 100H180C180 60 150 20 100 20Z" fill="white" fillOpacity="0.1" />
               <circle cx="100" cy="70" r="30" fill="white" fillOpacity="0.2" />
            </svg>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-[60%] p-10 flex flex-col justify-between">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
             <div className="relative border-b border-[#e0e0e0] focus-within:border-[#2874f0] transition-colors">
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full py-2 outline-none text-[14px] bg-transparent peer pt-5"
                required
                placeholder=" "
              />
              <label className="absolute left-0 top-5 text-[#878787] text-[14px] transition-all duration-200 peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-[#2874f0] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[12px]">Enter Name</label>
            </div>
            <div className="relative border-b border-[#e0e0e0] focus-within:border-[#2874f0] transition-colors">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full py-2 outline-none text-[14px] bg-transparent peer pt-5"
                required
                placeholder=" "
              />
              <label className="absolute left-0 top-5 text-[#878787] text-[14px] transition-all duration-200 peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-[#2874f0] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[12px]">Enter Email/Mobile number</label>
            </div>
            <div className="relative border-b border-[#e0e0e0] focus-within:border-[#2874f0] transition-colors">
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full py-2 outline-none text-[14px] bg-transparent peer pt-5"
                required
                placeholder=" "
              />
              <label className="absolute left-0 top-5 text-[#878787] text-[14px] transition-all duration-200 peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-[#2874f0] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[12px]">Enter Password</label>
            </div>

            <p className="text-[12px] text-[#878787]">By continuing, you agree to Flipkart's <span className="text-[#2874f0]">Terms of Use</span> and <span className="text-[#2874f0]">Privacy Policy</span>.</p>

            <button 
              type="submit" 
              disabled={isLoading}
              className="bg-[#fb641b] text-white font-bold py-3.5 rounded-sm shadow-md hover:bg-[#f4511e] transition-colors disabled:opacity-50 mt-4 uppercase text-[15px]"
            >
              {isLoading ? 'Processing...' : 'Continue'}
            </button>

            <button type="button" className="bg-white text-[#2874f0] font-bold py-3 rounded-sm shadow-md hover:shadow-lg transition-all border border-[#f0f0f0] uppercase text-[14px]">
              Existing User? Log in
            </button>
          </form>

          <Link href="/login" className="mt-auto text-center text-[#2874f0] font-bold text-[14px] py-4">
            Already have an account? Login
          </Link>
        </div>
      </div>
    </div>
  );
}
