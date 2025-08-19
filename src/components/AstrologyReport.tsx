import React from 'react';
import { Star, Sparkles } from 'lucide-react';

interface AstrologyReportProps {
  report: string;
  name: string;
}

export const AstrologyReport: React.FC<AstrologyReportProps> = ({ report, name }) => {
  const formatReport = (text: string) => {
    // Split by numbered sections or headers
    const sections = text.split(/(?=\d+\.\s\*\*|\*\*\d+\.)/);
    
    return sections.map((section, index) => {
      if (section.trim()) {
        // Check if it's a header section
        const headerMatch = section.match(/(\d+\.\s)?\*\*([^*]+)\*\*:?\s*(.*)/s);
        if (headerMatch) {
          const [, number, title, content] = headerMatch;
          return (
            <div key={index} className="mb-6">
              <h3 className="text-xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                {number}{title}
              </h3>
              <div className="text-orange-100 leading-relaxed pl-4 border-l-2 border-orange-500/30">
                {content.trim()}
              </div>
            </div>
          );
        } else {
          return (
            <div key={index} className="mb-4 text-orange-100 leading-relaxed">
              {section.trim()}
            </div>
          );
        }
      }
      return null;
    });
  };

  return (
    <div className="bg-gradient-to-br from-black/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-orange-500/20 shadow-2xl">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <Star className="w-12 h-12 text-yellow-400" />
            <div className="absolute -top-1 -right-1">
              <Sparkles className="w-6 h-6 text-orange-400 animate-pulse" />
            </div>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Vedic Reading</h2>
        <p className="text-orange-200 text-lg">Cosmic insights for {name}</p>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
        {formatReport(report)}
      </div>
    </div>
  );
};