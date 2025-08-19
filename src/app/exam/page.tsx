'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

const examQuestions: Question[] = [
  {
    id: 1,
    question: '这个交通标志表示什么意思？',
    options: ['禁止通行', '注意危险', '减速慢行', '停车让行'],
    correctAnswer: 2,
    explanation: '这个标志表示前方道路需要减速慢行，注意安全。',
    category: 'traffic-signs'
  },
  {
    id: 2,
    question: '在交叉路口遇到红灯时，应该怎么做？',
    options: ['可以右转', '必须停车等待', '可以直行', '可以左转'],
    correctAnswer: 1,
    explanation: '遇到红灯时必须停车等待，直到绿灯亮起。',
    category: 'traffic-rules'
  },
  {
    id: 3,
    question: '雨天行车时，应该注意什么？',
    options: ['加快车速', '保持正常车速', '减速慢行', '关闭雨刷'],
    correctAnswer: 2,
    explanation: '雨天路面湿滑，应该减速慢行，保持安全距离。',
    category: 'safety-driving'
  },
  {
    id: 4,
    question: '夜间行车时，应该如何使用灯光？',
    options: ['关闭所有灯光', '使用远光灯', '使用近光灯', '随意使用'],
    correctAnswer: 2,
    explanation: '夜间行车应该使用近光灯，避免影响其他车辆。',
    category: 'safety-driving'
  },
  {
    id: 5,
    question: '遇到紧急情况时，应该怎么做？',
    options: ['立即停车', '加速通过', '按喇叭', '打开双闪灯'],
    correctAnswer: 0,
    explanation: '遇到紧急情况应该立即停车，确保安全。',
    category: 'emergency'
  }
];

export default function ExamPage() {
  const [examStarted, setExamStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(1800); // 30分钟
  const [examFinished, setExamFinished] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (examStarted && !examFinished && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setExamFinished(true);
            calculateScore();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [examStarted, examFinished, timeLeft]);

  useEffect(() => {
    if (examStarted) {
      setSelectedAnswers(new Array(examQuestions.length).fill(null));
    }
  }, [examStarted]);

  // Add safety check for currentQuestionIndex bounds
  useEffect(() => {
    if (examQuestions.length > 0 && currentQuestionIndex >= examQuestions.length) {
      setCurrentQuestionIndex(0);
    }
  }, [examQuestions, currentQuestionIndex]);

  const startExam = () => {
    setExamStarted(true);
    setTimeLeft(1800);
    setCurrentQuestionIndex(0);
    setSelectedAnswers(new Array(examQuestions.length).fill(null));
    setExamFinished(false);
    setScore(0);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (examFinished || !examQuestions[currentQuestionIndex]) return;
    
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < examQuestions.length - 1 && examQuestions[currentQuestionIndex + 1]) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0 && examQuestions[currentQuestionIndex - 1]) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleFinishExam = () => {
    setExamFinished(true);
    calculateScore();
  };

  const calculateScore = () => {
    let correctCount = 0;
    selectedAnswers.forEach((answer, index) => {
      if (answer === examQuestions[index].correctAnswer) {
        correctCount++;
      }
    });
    setScore(correctCount);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getQuestionStatus = (index: number) => {
    if (selectedAnswers[index] !== null) {
      return 'answered';
    }
    return 'unanswered';
  };

  if (!examStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Link 
              href="/"
              className="inline-flex items-center text-green-600 hover:text-green-800 mb-4"
            >
              ← 返回首页
            </Link>
            <h1 className="text-3xl font-bold text-gray-800">🎯 模拟考试</h1>
            <p className="text-gray-600 mt-2">真实考试环境，检验学习效果</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">考试说明</h2>
              <div className="space-y-4 text-left max-w-2xl mx-auto">
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">1</span>
                  <span className="text-gray-700">考试时间：30分钟</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">2</span>
                  <span className="text-gray-700">题目数量：{examQuestions.length} 题</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">3</span>
                  <span className="text-gray-700">及格分数：{Math.ceil(examQuestions.length * 0.6)} 分</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">4</span>
                  <span className="text-gray-700">可以返回修改答案</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={startExam}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-xl text-lg transition-colors duration-200"
              >
                开始考试
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (examFinished) {
    const passScore = Math.ceil(examQuestions.length * 0.6);
    const isPassed = score >= passScore;

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Link 
              href="/"
              className="inline-flex items-center text-green-600 hover:text-green-800 mb-4"
            >
              ← 返回首页
            </Link>
            <h1 className="text-3xl font-bold text-gray-800">考试结果</h1>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className={`text-6xl mb-4 ${isPassed ? 'text-green-500' : 'text-red-500'}`}>
              {isPassed ? '🎉' : '😔'}
            </div>
            <h2 className={`text-2xl font-bold mb-4 ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
              {isPassed ? '恭喜通过！' : '继续加油！'}
            </h2>
            
            <div className="mb-8">
              <div className="text-4xl font-bold text-gray-800 mb-2">
                {score} / {examQuestions.length}
              </div>
              <div className="text-gray-600">
                得分率：{((score / examQuestions.length) * 100).toFixed(1)}%
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8 text-left">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">答题情况</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>正确：</span>
                    <span className="text-green-600 font-semibold">{score} 题</span>
                  </div>
                  <div className="flex justify-between">
                    <span>错误：</span>
                    <span className="text-red-600 font-semibold">{examQuestions.length - score} 题</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">考试要求</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>及格分数：</span>
                    <span className="text-blue-600 font-semibold">{passScore} 分</span>
                  </div>
                  <div className="flex justify-between">
                    <span>状态：</span>
                    <span className={`font-semibold ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
                      {isPassed ? '通过' : '未通过'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => {
                  setExamStarted(false);
                  setExamFinished(false);
                }}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                重新考试
              </button>
              <div>
                <Link 
                  href="/practice"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 mr-4"
                >
                  继续练习
                </Link>
                <Link 
                  href="/"
                  className="inline-block bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                >
                  返回首页
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = examQuestions[currentQuestionIndex];

  // Add safety check
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800">模拟考试</h1>
            <div className="text-center py-8">
              <p className="text-gray-600">没有找到题目，请检查考试配置。</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-gray-800">模拟考试</h1>
            <div className="text-right">
              <div className="text-2xl font-bold text-red-600 mb-1">
                {formatTime(timeLeft)}
              </div>
              <div className="text-sm text-gray-600">剩余时间</div>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">
              题目 {currentQuestionIndex + 1} / {examQuestions.length}
            </span>
            <div className="flex space-x-2">
              {examQuestions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                    index === currentQuestionIndex
                      ? 'bg-blue-600 text-white'
                      : getQuestionStatus(index) === 'answered'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              {currentQuestion.question}
            </h2>
            
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedAnswers[currentQuestionIndex] === index
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <span className="font-medium text-gray-700">
                    {String.fromCharCode(65 + index)}. {option}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={handlePreviousQuestion}
              disabled={currentQuestionIndex === 0}
              className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              上一题
            </button>
            
            <div className="space-x-4">
              {currentQuestionIndex < examQuestions.length - 1 ? (
                <button
                  onClick={handleNextQuestion}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  下一题
                </button>
              ) : (
                <button
                  onClick={handleFinishExam}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  完成考试
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 