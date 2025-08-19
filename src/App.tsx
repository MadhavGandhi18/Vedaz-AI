import React, { useState } from 'react';
import { Moon, Stars, Sparkles } from 'lucide-react';
import { BirthDetailsForm } from './components/BirthDetailsForm';
import { AstrologyReport } from './components/AstrologyReport';
import { QuestionChat } from './components/QuestionChat';
import { BirthDetails, generateAstrologyReport } from './services/geminiApi';

function App() {
  const [birthDetails, setBirthDetails] = useState<BirthDetails | null>(null);
  const [astrologyReport, setAstrologyReport] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleFormSubmit = async (data: BirthDetails) => {
    setLoading(true);
    setError('');
    
    try {
      const report = await generateAstrologyReport(data);
      setBirthDetails(data);
      setAstrologyReport(report);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setBirthDetails(null);
    setAstrologyReport('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-indigo-950">
      {/* Cosmic Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-3/4 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="relative">
              <Moon className="w-16 h-16 text-yellow-400" />
              <Stars className="absolute -top-2 -right-2 w-8 h-8 text-purple-400 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <div className="text-left">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                Vedaz AI
              </h1>
              <p className="text-xl text-orange-200 mt-2">Ancient Wisdom • Modern AI</p>
            </div>
          </div>
          <p className="text-lg text-purple-300 max-w-2xl mx-auto leading-relaxed">
            Discover your cosmic blueprint through the sacred science of Vedic astrology. 
            Let the stars reveal your destiny, purpose, and path to enlightenment.
          </p>
        </header>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          {!birthDetails ? (
            <div className="max-w-md mx-auto">
              <BirthDetailsForm onSubmit={handleFormSubmit} loading={loading} />
              {error && (
                <div className="mt-4 p-4 bg-red-900/50 border border-red-500/50 rounded-xl text-red-200">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    <span>{error}</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Stars className="w-6 h-6 text-yellow-400" />
                  Cosmic Analysis for {birthDetails.name}
                </h2>
                <button
                  onClick={handleReset}
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  New Reading
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-8">
                  <AstrologyReport report={astrologyReport} name={birthDetails.name} />
                </div>
                <div>
                  <QuestionChat birthDetails={birthDetails} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 py-6 border-t border-orange-500/20 bg-black/40 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <p className="text-orange-300 text-sm font-medium">
                  ✨ Powered by Ancient Vedic Wisdom & Modern AI Technology ✨
                </p>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-orange-200">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Madhav Gandhi</span>
                </div>
                <div className="flex items-center gap-4">
                  <a href="mailto:madhavgandhi99@gmail.com" className="hover:text-yellow-400 transition-colors">
                    📧 madhavgandhi99@gmail.com
                  </a>
                  <a href="tel:+919355790690" className="hover:text-yellow-400 transition-colors">
                    📞 +91 9355790690
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;