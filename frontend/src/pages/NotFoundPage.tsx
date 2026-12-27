import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Section3DBackdrop } from '../components/Section3DBackdrop';
import { Tilt3DCard } from '../components/Tilt3DCard';

export const NotFoundPage: React.FC = () => {
  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden z-10">
      <Section3DBackdrop variant="neural" accent="orange" />
      <div className="relative z-10 w-full max-w-md">
        <Tilt3DCard intensity={7} pedestal className="rounded-3xl">
          <div className="text-center rounded-3xl studio-hairline bg-[#140c0b] p-8 shadow-2xl">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/15 border border-orange-400/40 flex items-center justify-center mx-auto mb-4">
              <Compass className="w-7 h-7 text-red-400" />
            </div>
            <div className="text-4xl font-display font-bold text-white mb-2 tabular-numerals">
              404
            </div>
            <h1 className="text-lg font-display font-bold text-orange-300 mb-2">
              Neural Coordinates Not Found
            </h1>
            <p className="text-xs text-stone-300 leading-relaxed mb-6">
              The requested route does not exist in Saurav Kumar&apos;s portfolio
              architecture.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-xl bg-gradient-to-r from-orange-600 to-red-600 hover:brightness-110 text-xs font-semibold text-white transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Main Portfolio</span>
            </Link>
          </div>
        </Tilt3DCard>
      </div>
    </main>
  );
};
