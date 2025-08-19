'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { t, getChapterName, getChapterDescription, getQuestionText, getAnswerText, getExplanationText } from '@/lib/i18n';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

interface Chapter {
  id: string;
  name: string;
  description: string;
  questionCount: number;
}

const chapters: Chapter[] = [
  { id: 'traffic-signs', name: 'traffic-signs', description: 'traffic-signs', questionCount: 50 },
  { id: 'traffic-rules', name: 'traffic-rules', description: 'traffic-rules', questionCount: 80 },
  { id: 'safety-driving', name: 'safety-driving', description: 'safety-driving', questionCount: 60 },
  { id: 'emergency', name: 'emergency', description: 'emergency', questionCount: 40 },
  { id: 'vehicle-knowledge', name: 'vehicle-knowledge', description: 'vehicle-knowledge', questionCount: 30 },
];

const sampleQuestions: Question[] = [
  {
    id: 1,
    question: 'questionTrafficSign',
    options: ['answerProhibited', 'answerCaution', 'answerSlowDown', 'answerStopAndYield'],
    correctAnswer: 2,
    explanation: 'explanationTrafficSign',
    category: 'traffic-signs'
  },
  {
    id: 2,
    question: 'questionTrafficLight',
    options: ['answerRightTurn', 'answerMustStop', 'answerGoStraight', 'answerLeftTurn'],
    correctAnswer: 1,
    explanation: 'explanationTrafficLight',
    category: 'traffic-rules'
  },
  {
    id: 3,
    question: 'questionRainyDriving',
    options: ['answerSpeedUp', 'answerNormalSpeed', 'answerSlowDown', 'answerTurnOffWipers'],
    correctAnswer: 2,
    explanation: 'explanationRainyDriving',
    category: 'safety-driving'
  }
];

export default function PracticePage() {
  const { language } = useLanguage();
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    if (selectedChapter) {
      // 根据选择的章节筛选题目
      const filteredQuestions = sampleQuestions.filter(q => q.category === selectedChapter);
      setQuestions(filteredQuestions);
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  }, [selectedChapter]);

  // Add safety check for questions array
  useEffect(() => {
    if (questions.length === 0 && selectedChapter) {
      // If no questions found for the selected chapter, reset to chapter selection
      setSelectedChapter(null);
    }
  }, [questions, selectedChapter]);

  // Add safety check for currentQuestionIndex bounds
  useEffect(() => {
    if (questions.length > 0 && currentQuestionIndex >= questions.length) {
      setCurrentQuestionIndex(0);
    }
  }, [questions, currentQuestionIndex]);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null || !questions[currentQuestionIndex]) return;

    if (selectedAnswer === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }

    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1 && questions[currentQuestionIndex + 1]) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const handleFinishPractice = () => {
    setSelectedChapter(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
  };

  if (!selectedChapter) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Link 
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4"
            >
              {t(language, 'backToHome')}
            </Link>
            <h1 className="text-3xl font-bold text-gray-800">{t(language, 'practiceTitle')}</h1>
            <p className="text-gray-600 mt-2">{t(language, 'practiceSubtitle')}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapters.map((chapter) => (
              <div 
                key={chapter.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => setSelectedChapter(chapter.id)}
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {getChapterName(language, chapter.name)}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {getChapterDescription(language, chapter.name)}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-medium">{chapter.questionCount} {t(language, 'questionsCount')}</span>
                  <span className="text-green-600 text-sm">{t(language, 'clickToStart')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const chapterName = getChapterName(language, selectedChapter);

  // Add safety check
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <button 
              onClick={handleFinishPractice}
              className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4"
            >
              {t(language, 'backToChapterSelection')}
            </button>
            <h1 className="text-3xl font-bold text-gray-800">{chapterName} - {t(language, 'practice')}</h1>
            <div className="text-center py-8">
              <p className="text-gray-600">{t(language, 'noQuestionsMessage')}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button 
            onClick={handleFinishPractice}
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4"
          >
            {t(language, 'backToChapterSelection')}
          </button>
          <h1 className="text-3xl font-bold text-gray-800">{chapterName} - {t(language, 'practice')}</h1>
          <div className="flex justify-between items-center mt-4">
            <span className="text-gray-600">
              {t(language, 'practiceProgress', { current: currentQuestionIndex + 1, total: questions.length })}
            </span>
            <span className="text-green-600 font-medium">
              {t(language, 'score')}: {score} / {questions.length}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              {getQuestionText(language, currentQuestion.question)}
            </h2>
            
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showExplanation}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedAnswer === index
                      ? index === currentQuestion.correctAnswer
                        ? 'border-green-500 bg-green-50'
                        : 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-blue-300'
                  } ${showExplanation ? 'cursor-default' : 'cursor-pointer hover:bg-gray-50'}`}
                >
                  <span className="font-medium text-gray-700">
                    {String.fromCharCode(65 + index)}. {getAnswerText(language, option)}
                  </span>
                  {showExplanation && index === currentQuestion.correctAnswer && (
                    <span className="ml-2 text-green-600 font-semibold">✓ {t(language, 'correct')}</span>
                  )}
                  {showExplanation && selectedAnswer === index && index !== currentQuestion.correctAnswer && (
                    <span className="ml-2 text-red-600 font-semibold">✗ {t(language, 'incorrect')}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {showExplanation && (
            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">{t(language, 'explanation')}：</h3>
              <p className="text-blue-700">{getExplanationText(language, currentQuestion.explanation)}</p>
            </div>
          )}

          <div className="flex justify-between">
            {!showExplanation ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                {t(language, 'submitAnswer')}
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                {currentQuestionIndex < questions.length - 1 ? t(language, 'nextQuestion') : t(language, 'finishPractice')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 