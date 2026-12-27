import React from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { Certification, ProfileConfig } from '../types/portfolio';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { Section3DBackdrop } from '../components/Section3DBackdrop';

interface EducationCertificationsSectionProps {
  profile: ProfileConfig;
  certifications: Certification[];
}

export const EducationCertificationsSection: React.FC<
  EducationCertificationsSectionProps
> = ({ profile, certifications }) => {
  return (
    <section id="education" className="relative py-24 overflow-hidden">
      <Section3DBackdrop variant="prism" accent="orange" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/12 border border-orange-400/30 text-xs font-mono text-orange-200 mb-3">
            <span>06 // ACADEMIC FOUNDATION &amp; CREDENTIALS</span>
          </div>
          <h2 className="font-display-section font-bold text-white">
            Education &amp;{' '}
            <span className="section-gradient-text">
              Verified Certifications Gallery
            </span>
          </h2>
        </div>

        {/* Education Featured Card */}
        <div className="mb-14">
          <Tilt3DCard
            intensity={6}
            pedestal
            glowColor="rgba(249, 115, 22, 0.22)"
            className="rounded-3xl"
          >
            <div className="relative rounded-3xl studio-hairline bg-gradient-to-br from-[#1d0f0a] via-[#140c0b] to-[#0b0707] p-6 sm:p-8 shadow-2xl overflow-hidden">
              <GraduationCap
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -bottom-6 w-40 h-40 -rotate-12 opacity-[0.06] text-orange-400"
              />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="depth-z-md w-14 h-14 rounded-2xl bg-orange-500/15 border border-orange-400/40 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-7 h-7 text-orange-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-wider text-red-300 mb-1">
                      Undergraduate Engineering Degree
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                      {profile.education_degree}
                    </h3>
                    <div className="text-sm sm:text-base font-medium text-orange-300 mt-0.5">
                      {profile.education_institution}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-stone-200">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <BookOpen className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        Academic Focus: {profile.education_focus}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                        Pune, Maharashtra, India
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-xl bg-white/10 border border-white/25 text-xs font-mono font-semibold text-white tabular-numerals">
                    <Calendar className="w-4 h-4 text-orange-300 shrink-0" />
                    {profile.education_duration}
                  </span>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>

        {/* Certifications Gallery Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h3 className="text-lg font-display font-bold text-white flex items-center gap-2 tabular-numerals">
            <Award className="w-5 h-5 text-red-400 shrink-0" />
            <span>Professional Certifications ({certifications.length})</span>
          </h3>

          {profile.certifications_drive_url && (
            <a
              href={profile.certifications_drive_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-xl bg-white hover:bg-orange-50 border border-white text-xs font-semibold text-[#140a08] transition"
            >
              <span>Open Official Certificate Verification Drive</span>
              <ExternalLink className="w-3.5 h-3.5 text-red-600 shrink-0" />
            </a>
          )}
        </div>

        {/* 6 Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <Tilt3DCard
              key={cert.id}
              intensity={7.5}
              glowColor="rgba(239, 68, 68, 0.2)"
              className="h-full rounded-2xl min-w-0"
            >
              <div className="relative h-full rounded-2xl studio-hairline hover:border-orange-400/45 bg-[#140c0b] p-5 flex flex-col justify-between transition overflow-hidden">
                <Award
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -bottom-4 w-24 h-24 -rotate-12 opacity-[0.055] text-red-400"
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-red-500/14 text-red-200 border border-red-400/35 truncate">
                      {cert.domain}
                    </span>
                    <Award className="w-4 h-4 text-orange-400 shrink-0" />
                  </div>

                  <h4 className="text-base font-display font-bold text-white mb-2 min-h-[2.75rem]">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-stone-300 leading-relaxed mb-4">
                    {cert.description}
                  </p>
                </div>

                <div className="relative z-10">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cert.skills_covered.map((sk) => (
                      <span
                        key={sk}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.12] text-stone-200"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>

                  {cert.verification_url && (
                    <a
                      href={cert.verification_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pt-3 border-t border-white/[0.1] flex items-center justify-between text-xs font-mono text-orange-300 hover:text-white transition min-h-[36px]"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
};
