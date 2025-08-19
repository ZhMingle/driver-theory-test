'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface StudyStats {
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  accuracy: number;
  studyTime: number; // 分钟
  examCount: number;
  passCount: number;
  currentStreak: number;
  bestStreak: number;
}

interface CategoryStats {
  category: string;
  name: string;
  total: number;
  correct: number;
  accuracy: number;
  color: string;
}

interface ExamHistory {
  id: number;
  date: string;
  score: number;
  total: number;
  passed: boolean;
  timeUsed: number; // 分钟
}

const sampleStats: StudyStats = {
  totalQuestions: 150,
  correctAnswers: 120,
  wrongAnswers: 30,
  accuracy: 80,
  studyTime: 480,
  examCount: 8,
  passCount: 6,
  currentStreak: 5,
  bestStreak: 12
};

const sampleCategoryStats: CategoryStats[] = [
  { category: 'traffic-signs', name: '交通标志', total: 50, correct: 42, accuracy: 84, color: 'bg-blue-500' },
  { category: 'traffic-rules', name: '交通规则', total: 80, correct: 65, accuracy: 81.25, color: 'bg-green-500' },
  { category: 'safety-driving', name: '安全驾驶', total: 60, correct: 48, accuracy: 80, color: 'bg-yellow-500' },
  { category: 'emergency', name: '应急处置', total: 40, correct: 32, accuracy: 80, color: 'bg-red-500' },
  { category: 'vehicle-knowledge', name: '车辆知识', total: 30, correct: 24, accuracy: 80, color: 'bg-purple-500' }
];

const sampleExamHistory: ExamHistory[] = [
  { id: 1, date: '2024-01-15', score: 85, total: 100, passed: true, timeUsed: 25 },
  { id: 2, date: '2024-01-12', score: 78, total: 100, passed: true, timeUsed: 28 },
  { id: 3, date: '2024-01-09', score: 72, total: 100, passed: true, timeUsed: 30 },
  { id: 4, date: '2024-01-06', score: 65, total: 100, passed: false, timeUsed: 30 },
  { id: 5, date: '2024-01-03', score: 80, total: 100, passed: true, timeUsed: 26 },
  { id: 6, date: '2023-12-30', score: 75, total: 100, passed: true, timeUsed: 29 },
  { id: 7, date: '2023-12-27', score: 68, total: 100, passed: false, timeUsed: 30 },
  { id: 8, date: '2023-12-24', score: 82, total: 100, passed: true, timeUsed: 27 }
];

export default function StatsPage() {
  const [stats] = useState<StudyStats>(sampleStats);
  const [categoryStats] = useState<CategoryStats[]>(sampleCategoryStats);
  const [examHistory] = useState<ExamHistory[]>(sampleExamHistory);

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}小时${mins}分钟`;
    }
    return `${mins}分钟`;
  };

  const getProgressColor = (accuracy: number) => {
    if (accuracy >= 90) return 'text-green-600';
    if (accuracy >= 80) return 'text-blue-600';
    if (accuracy >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProgressBarColor = (accuracy: number) => {
    if (accuracy >= 90) return 'bg-green-500';
    if (accuracy >= 80) return 'bg-blue-500';
    if (accuracy >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link 
            href="/"
            className="inline-flex items-center text-orange-600 hover:text-orange-800 mb-4"
          >
            ← 返回首页
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">📈 学习统计</h1>
          <p className="text-gray-600 mt-2">跟踪学习进度，科学备考</p>
        </div>

        {/* 总体统计 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{stats.accuracy}%</div>
            <div className="text-gray-600">正确率</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{stats.totalQuestions}</div>
            <div className="text-gray-600">总题数</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">{stats.currentStreak}</div>
            <div className="text-gray-600">连续正确</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">{formatTime(stats.studyTime)}</div>
            <div className="text-gray-600">学习时长</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* 分类统计 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">分类学习情况</h2>
            <div className="space-y-4">
              {categoryStats.map((category) => (
                <div key={category.category} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">{category.name}</span>
                    <span className={`font-semibold ${getProgressColor(category.accuracy)}`}>
                      {category.accuracy}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getProgressBarColor(category.accuracy)}`}
                      style={{ width: `${category.accuracy}%` }}
                    ></div>
                  </div>
                  <div className="text-sm text-gray-500">
                    {category.correct} / {category.total} 题
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 考试统计 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">考试统计</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stats.examCount}</div>
                <div className="text-gray-600">总考试次数</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">{stats.passCount}</div>
                <div className="text-gray-600">通过次数</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {((stats.passCount / stats.examCount) * 100).toFixed(1)}%
                </div>
                <div className="text-gray-600">通过率</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">{stats.bestStreak}</div>
                <div className="text-gray-600">最佳连续</div>
              </div>
            </div>
          </div>
        </div>

        {/* 考试历史 */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">考试历史</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">日期</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">得分</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">用时</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">状态</th>
                </tr>
              </thead>
              <tbody>
                {examHistory.map((exam) => (
                  <tr key={exam.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-700">{exam.date}</td>
                    <td className="py-3 px-4">
                      <span className="font-medium">{exam.score}/{exam.total}</span>
                      <span className="ml-2 text-sm text-gray-500">
                        ({((exam.score / exam.total) * 100).toFixed(1)}%)
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{exam.timeUsed}分钟</td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                        exam.passed 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {exam.passed ? '通过' : '未通过'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 学习建议 */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">💡 学习建议</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">1</span>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">重点复习</h3>
                  <p className="text-gray-600 text-sm">根据错题统计，重点复习正确率较低的章节</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-semibold">2</span>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">模拟考试</h3>
                  <p className="text-gray-600 text-sm">定期进行模拟考试，检验学习效果</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center text-sm font-semibold">3</span>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">错题整理</h3>
                  <p className="text-gray-600 text-sm">及时整理错题，避免重复犯错</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm font-semibold">4</span>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">坚持练习</h3>
                  <p className="text-gray-600 text-sm">保持每日练习，巩固知识点</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 行动按钮 */}
        <div className="text-center mt-8">
          <div className="space-x-4">
            <Link 
              href="/practice"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              继续练习
            </Link>
            <Link 
              href="/exam"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              模拟考试
            </Link>
            <Link 
              href="/review"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              错题复习
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
} 