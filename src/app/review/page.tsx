'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface WrongQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  userAnswer: number;
  explanation: string;
  category: string;
  wrongCount: number;
  lastWrongDate: string;
}

const sampleWrongQuestions: WrongQuestion[] = [
  {
    id: 1,
    question: '这个交通标志表示什么意思？',
    options: ['禁止通行', '注意危险', '减速慢行', '停车让行'],
    correctAnswer: 2,
    userAnswer: 0,
    explanation: '这个标志表示前方道路需要减速慢行，注意安全。',
    category: 'traffic-signs',
    wrongCount: 3,
    lastWrongDate: '2024-01-15'
  },
  {
    id: 2,
    question: '在交叉路口遇到红灯时，应该怎么做？',
    options: ['可以右转', '必须停车等待', '可以直行', '可以左转'],
    correctAnswer: 1,
    userAnswer: 3,
    explanation: '遇到红灯时必须停车等待，直到绿灯亮起。',
    category: 'traffic-rules',
    wrongCount: 2,
    lastWrongDate: '2024-01-14'
  },
  {
    id: 3,
    question: '雨天行车时，应该注意什么？',
    options: ['加快车速', '保持正常车速', '减速慢行', '关闭雨刷'],
    correctAnswer: 2,
    userAnswer: 1,
    explanation: '雨天路面湿滑，应该减速慢行，保持安全距离。',
    category: 'safety-driving',
    wrongCount: 1,
    lastWrongDate: '2024-01-13'
  }
];

const categories = [
  { id: 'all', name: '全部错题', color: 'bg-gray-100 text-gray-700' },
  { id: 'traffic-signs', name: '交通标志', color: 'bg-blue-100 text-blue-700' },
  { id: 'traffic-rules', name: '交通规则', color: 'bg-green-100 text-green-700' },
  { id: 'safety-driving', name: '安全驾驶', color: 'bg-yellow-100 text-yellow-700' },
  { id: 'emergency', name: '应急处置', color: 'bg-red-100 text-red-700' },
  { id: 'vehicle-knowledge', name: '车辆知识', color: 'bg-purple-100 text-purple-700' }
];

export default function ReviewPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [wrongQuestions, setWrongQuestions] = useState<WrongQuestion[]>(sampleWrongQuestions);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const filteredQuestions = selectedCategory === 'all' 
    ? wrongQuestions 
    : wrongQuestions.filter(q => q.category === selectedCategory);

  // Add safety check for currentQuestionIndex bounds
  useEffect(() => {
    if (filteredQuestions.length > 0 && currentQuestionIndex >= filteredQuestions.length) {
      setCurrentQuestionIndex(0);
    }
  }, [filteredQuestions, currentQuestionIndex]);

  const startReview = () => {
    if (filteredQuestions.length === 0 || !filteredQuestions[0]) return;
    setReviewMode(true);
    setCurrentQuestionIndex(0);
    setShowExplanation(false);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1 && filteredQuestions[currentQuestionIndex + 1]) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowExplanation(false);
    } else {
      setReviewMode(false);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0 && filteredQuestions[currentQuestionIndex - 1]) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setShowExplanation(false);
    }
  };

  const markAsCorrect = (questionId: number) => {
    setWrongQuestions(prev => prev.filter(q => q.id !== questionId));
  };

  const getCategoryName = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.name || categoryId;
  };

  const getCategoryColor = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.color || 'bg-gray-100 text-gray-700';
  };

  if (reviewMode && filteredQuestions.length > 0) {
    const currentQuestion = filteredQuestions[currentQuestionIndex];

    // Add safety check
    if (!currentQuestion) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <button 
                onClick={() => setReviewMode(false)}
                className="inline-flex items-center text-purple-600 hover:text-purple-800 mb-4"
              >
                ← 返回错题列表
              </button>
              <h1 className="text-3xl font-bold text-gray-800">错题复习</h1>
              <div className="text-center py-8">
                <p className="text-gray-600">没有找到题目，请返回错题列表。</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Additional safety check for currentQuestionIndex bounds
    if (currentQuestionIndex >= filteredQuestions.length) {
      setCurrentQuestionIndex(0);
      return null;
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <button 
              onClick={() => setReviewMode(false)}
              className="inline-flex items-center text-purple-600 hover:text-purple-800 mb-4"
            >
              ← 返回错题列表
            </button>
            <h1 className="text-3xl font-bold text-gray-800">错题复习</h1>
            <div className="flex justify-between items-center mt-4">
              <span className="text-gray-600">
                题目 {currentQuestionIndex + 1} / {filteredQuestions.length}
              </span>
              <span className="text-purple-600 font-medium">
                错题次数: {currentQuestion.wrongCount}
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="mb-6">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(currentQuestion.category)}`}>
                {getCategoryName(currentQuestion.category)}
              </span>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                {currentQuestion.question}
              </h2>
              
              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <div
                    key={index}
                    className={`w-full p-4 rounded-lg border-2 ${
                      index === currentQuestion.correctAnswer
                        ? 'border-green-500 bg-green-50'
                        : index === currentQuestion.userAnswer
                        ? 'border-red-500 bg-red-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <span className="font-medium text-gray-700">
                      {String.fromCharCode(65 + index)}. {option}
                    </span>
                    {index === currentQuestion.correctAnswer && (
                      <span className="ml-2 text-green-600 font-semibold">✓ 正确答案</span>
                    )}
                    {index === currentQuestion.userAnswer && index !== currentQuestion.correctAnswer && (
                      <span className="ml-2 text-red-600 font-semibold">✗ 你的答案</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {showExplanation && (
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">解析：</h3>
                <p className="text-blue-700">{currentQuestion.explanation}</p>
              </div>
            )}

            <div className="flex justify-between">
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                {showExplanation ? '隐藏解析' : '显示解析'}
              </button>
              
              <div className="space-x-4">
                <button
                  onClick={() => markAsCorrect(currentQuestion.id)}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  标记为已掌握
                </button>
                <button
                  onClick={handleNextQuestion}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  {currentQuestionIndex < filteredQuestions.length - 1 ? '下一题' : '完成复习'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link 
            href="/"
            className="inline-flex items-center text-purple-600 hover:text-purple-800 mb-4"
          >
            ← 返回首页
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">📊 错题复习</h1>
          <p className="text-gray-600 mt-2">重点复习错题，查漏补缺</p>
        </div>

        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 text-white'
                    : category.color + ' hover:opacity-80'
                }`}
              >
                {category.name}
                <span className="ml-2 text-sm">
                  ({selectedCategory === category.id ? filteredQuestions.length : wrongQuestions.filter(q => q.category === category.id).length})
                </span>
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">太棒了！</h2>
            <p className="text-gray-600 mb-6">
              {selectedCategory === 'all' 
                ? '目前没有错题需要复习，继续保持！' 
                : `在${categories.find(c => c.id === selectedCategory)?.name}方面表现很好！`
              }
            </p>
            <Link 
              href="/practice"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              继续练习
            </Link>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">复习统计</h2>
                  <p className="text-gray-600">
                    共 {filteredQuestions.length} 道错题需要复习
                  </p>
                </div>
                <button
                  onClick={startReview}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  开始复习
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {filteredQuestions.map((question) => (
                <div key={question.id} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(question.category)}`}>
                      {getCategoryName(question.category)}
                    </span>
                    <div className="text-right text-sm text-gray-500">
                      <div>错题次数: {question.wrongCount}</div>
                      <div>最后错误: {question.lastWrongDate}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    {question.question}
                  </h3>
                  
                  <div className="space-y-2 mb-4">
                    {question.options.map((option, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${
                          index === question.correctAnswer
                            ? 'border-green-300 bg-green-50'
                            : index === question.userAnswer
                            ? 'border-red-300 bg-red-50'
                            : 'border-gray-200'
                        }`}
                      >
                        <span className="text-gray-700">
                          {String.fromCharCode(65 + index)}. {option}
                        </span>
                        {index === question.correctAnswer && (
                          <span className="ml-2 text-green-600 font-semibold">✓</span>
                        )}
                        {index === question.userAnswer && index !== question.correctAnswer && (
                          <span className="ml-2 text-red-600 font-semibold">✗</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => markAsCorrect(question.id)}
                      className="text-green-600 hover:text-green-800 font-medium"
                    >
                      标记为已掌握
                    </button>
                    <span className="text-sm text-gray-500">
                      解析: {question.explanation.substring(0, 50)}...
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
} 