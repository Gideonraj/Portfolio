import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { Download, Mail, MapPin, GraduationCap } from 'lucide-react';

export const About = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProfile()
      .then(res => setProfile(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#222831] flex items-center justify-center font-sans">
        <Loader text="Loading Profile..." />
      </div>
    );
  }

  const resumeUrl = profile?.resume_path || '/Portfolie/backend/uploads/profile/Gideon_Raj_Resume.pdf';

  return (
    <div className="pt-32 pb-24 dark-technical-grid text-white min-h-screen">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <SectionHeading
            badge="About Me"
            title="Get to know me."
            subtitle="Software Developer | Web & Mobile Applications"
            theme="dark"
          />

          <div className="p-8 sm:p-12 bg-[#393E46] border border-[#4E5561] shadow-card rounded-3xl space-y-8 text-white">
            <div className="flex flex-col sm:flex-row items-center gap-8 pb-8 border-b border-[#4E5561]">
              {profile?.profile_image ? (
                <img
                  src={profile.profile_image}
                  alt={profile.name}
                  className="w-28 h-28 rounded-3xl object-cover border-2 border-[#FFD369] shadow-md"
                />
              ) : (
                <div className="w-28 h-28 rounded-3xl bg-[#222831] text-[#FFD369] flex items-center justify-center font-heading text-4xl font-black shadow-md border border-[#4E5561]">
                  {profile?.name ? profile.name.charAt(0) : 'G'}
                </div>
              )}

              <div className="space-y-2 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#222831] text-[#FFD369] text-xs font-mono font-bold border border-[#4E5561]">
                  <span className="w-2 h-2 rounded-full bg-[#FFD369] animate-pulse" />
                  Available for Opportunities
                </div>
                <h1 className="text-3xl sm:text-4xl font-heading font-black text-white">
                  {profile?.name || 'Gideon Raj'}
                </h1>
                <p className="text-sm font-heading font-bold text-[#FFD369]">
                  {profile?.role || 'Software Developer | Web & Mobile Developer'}
                </p>
                <p className="text-xs text-[#D5D8DC] font-mono flex items-center justify-center sm:justify-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FFD369]" />
                  <span>{profile?.location || 'Hyderabad, India'}</span>
                </p>
              </div>
            </div>

            <div className="space-y-5 text-[#D5D8DC] text-base leading-relaxed font-sans">
              <p>
                {profile?.about ||
                  'I am a Software Developer passionate about building responsive web applications, developing scalable backend architectures, and engineering modern cross-platform mobile solutions.'}
              </p>
              <p>
                With hands-on experience in <strong className="text-white">React.js</strong>, <strong className="text-white">PHP</strong>, <strong className="text-white">Laravel</strong>, <strong className="text-white">MySQL</strong>, <strong className="text-white">Flutter</strong>, <strong className="text-white">Dart</strong>, and <strong className="text-white">Vite</strong>, I focus on engineering clean architectures, modular backend endpoints, responsive user experiences, and data integrity.
              </p>
              <p>
                I am continuously improving my technical skills and looking for opportunities to contribute to real-world projects, collaborate with cross-functional development teams, and grow as a software professional.
              </p>
            </div>

            {/* Education Box */}
            <div className="p-6 rounded-2xl bg-[#222831] border border-[#4E5561] space-y-2">
              <div className="flex items-center gap-2 text-xs font-heading font-black text-[#FFD369] uppercase tracking-wider">
                <GraduationCap className="w-4 h-4 text-[#FFD369]" />
                <span>Education Foundation</span>
              </div>
              <p className="text-sm font-heading font-bold text-white">
                B.Tech in Computer Science &amp; Data Science &bull; 2024 &ndash; Present
              </p>
              <p className="text-xs text-[#D5D8DC]">
                Guru Nanak Institutions Technical Campus, JNTUH
              </p>
            </div>

            <div className="pt-6 border-t border-[#4E5561] flex flex-wrap gap-4">
              <a href={resumeUrl} target="_blank" rel="noreferrer">
                <Button variant="primary" icon={Download}>
                  Download Resume (PDF)
                </Button>
              </a>
              <a href="/#contact">
                <Button variant="secondary" icon={Mail}>
                  Contact Gideon
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
