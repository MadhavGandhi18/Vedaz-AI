import React from 'react';
import { useForm } from 'react-hook-form';
import { Star, Calendar, Clock, MapPin } from 'lucide-react';
import { BirthDetails } from '../services/geminiApi';

interface BirthDetailsFormProps {
  onSubmit: (data: BirthDetails) => void;
  loading: boolean;
}

export const BirthDetailsForm: React.FC<BirthDetailsFormProps> = ({ onSubmit, loading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<BirthDetails>();

  return (
    <div className="bg-gradient-to-br from-black/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-orange-500/20 shadow-2xl">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <Star className="w-12 h-12 text-yellow-400 animate-pulse" />
            <div className="absolute inset-0 w-12 h-12 text-yellow-400/30 animate-ping">
              <Star className="w-12 h-12" />
            </div>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Birth Details</h2>
        <p className="text-orange-200 text-lg">Enter your sacred birth information for cosmic insights</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-orange-200 font-medium">
            <Star className="w-4 h-4" />
            Full Name
          </label>
          <input
            {...register('name', { required: 'Name is required' })}
            type="text"
            className="w-full px-4 py-3 bg-black/60 border border-orange-500/30 rounded-xl text-white placeholder-orange-300/50 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 focus:outline-none transition-all"
            placeholder="Enter your full name"
          />
          {errors.name && <p className="text-red-400 text-sm">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-orange-200 font-medium">
            <Calendar className="w-4 h-4" />
            Date of Birth
          </label>
          <input
            {...register('date', { required: 'Birth date is required' })}
            type="date"
            className="w-full px-4 py-3 bg-black/60 border border-orange-500/30 rounded-xl text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 focus:outline-none transition-all"
          />
          {errors.date && <p className="text-red-400 text-sm">{errors.date.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-orange-200 font-medium">
            <Clock className="w-4 h-4" />
            Time of Birth
          </label>
          <input
            {...register('time', { required: 'Birth time is required' })}
            type="time"
            className="w-full px-4 py-3 bg-black/60 border border-orange-500/30 rounded-xl text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 focus:outline-none transition-all"
          />
          {errors.time && <p className="text-red-400 text-sm">{errors.time.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-orange-200 font-medium">
            <MapPin className="w-4 h-4" />
            Place of Birth
          </label>
          <input
            {...register('place', { required: 'Birth place is required' })}
            type="text"
            className="w-full px-4 py-3 bg-black/60 border border-orange-500/30 rounded-xl text-white placeholder-orange-300/50 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 focus:outline-none transition-all"
            placeholder="City, State, Country"
          />
          {errors.place && <p className="text-red-400 text-sm">{errors.place.message}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-orange-500/25"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              Consulting the Stars...
            </span>
          ) : (
            'Generate Vedic Reading'
          )}
        </button>
      </form>
    </div>
  );
};