'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';

export default function Home() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {t(language, 'appTitle')}
          </h1>
          <p className="text-lg text-gray-600">
            {t(language, 'appSubtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">
              📚 {t(language, 'practice')}
            </h3>
            <p className="text-blue-600">
              {t(language, 'practiceDescription')}
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-green-800 mb-3">
              🎯 {t(language, 'exam')}
            </h3>
            <p className="text-green-600">
              {t(language, 'examDescription')}
            </p>
          </div>
          <div className="bg-purple-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-purple-800 mb-3">
              📊 {t(language, 'review')}
            </h3>
            <p className="text-purple-600">
              {t(language, 'reviewDescription')}
            </p>
          </div>
          <div className="bg-orange-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-orange-800 mb-3">
              📈 {t(language, 'stats')}
            </h3>
            <p className="text-orange-600">
              {t(language, 'statsDescription')}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <Link 
            href="/practice"
            className="inline-block w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl text-lg transition-colors duration-200"
          >
            {t(language, 'startPractice')}
          </Link>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/exam"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              {t(language, 'startExam')}
            </Link>
            <Link 
              href="/review"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              {t(language, 'startReview')}
            </Link>
            <Link 
              href="/stats"
              className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              {t(language, 'viewStats')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
