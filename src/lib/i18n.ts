export type Language = 'en' | 'zh';

export interface Translations {
  // Common
  backToHome: string;
  backToChapterSelection: string;
  backToQuestionList: string;
  continue: string;
  next: string;
  previous: string;
  submit: string;
  finish: string;
  start: string;
  score: string;
  correct: string;
  incorrect: string;
  total: string;
  accuracy: string;
  timeLeft: string;
  remainingTime: string;
  passed: string;
  failed: string;
  congratulations: string;
  keepGoing: string;
  question: string;
  questions: string;
  answer: string;
  answers: string;
  explanation: string;
  category: string;
  all: string;
  none: string;
  loading: string;
  error: string;
  success: string;
  warning: string;
  info: string;

  // Navigation
  home: string;
  practice: string;
  exam: string;
  review: string;
  stats: string;

  // Home page
  appTitle: string;
  appSubtitle: string;
  practiceDescription: string;
  examDescription: string;
  reviewDescription: string;
  statsDescription: string;
  startPractice: string;
  startExam: string;
  startReview: string;
  viewStats: string;

  // Practice page
  practiceTitle: string;
  practiceSubtitle: string;
  selectChapter: string;
  chapterTrafficSigns: string;
  chapterTrafficRules: string;
  chapterSafetyDriving: string;
  chapterEmergency: string;
  chapterVehicleKnowledge: string;
  chapterTrafficSignsDesc: string;
  chapterTrafficRulesDesc: string;
  chapterSafetyDrivingDesc: string;
  chapterEmergencyDesc: string;
  chapterVehicleKnowledgeDesc: string;
  questionsCount: string;
  clickToStart: string;
  practiceProgress: string;
  submitAnswer: string;
  nextQuestion: string;
  finishPractice: string;
  noQuestionsFound: string;
  noQuestionsMessage: string;

  // Exam page
  examTitle: string;
  examSubtitle: string;
  examInstructions: string;
  examTime: string;
  examQuestionsCount: string;
  passingScore: string;
  canModifyAnswers: string;
  examStartExam: string;
  examResults: string;
  examPassed: string;
  examFailed: string;
  examScore: string;
  examAccuracy: string;
  examStatus: string;
  examCorrect: string;
  examWrong: string;
  examPassingScore: string;
  retakeExam: string;
  examContinuePractice: string;
  noExamQuestionsFound: string;
  noExamQuestionsMessage: string;

  // Review page
  reviewTitle: string;
  reviewSubtitle: string;
  reviewMode: string;
  wrongQuestionsCount: string;
  wrongCount: string;
  lastWrongDate: string;
  showExplanation: string;
  hideExplanation: string;
  markAsMastered: string;
  reviewStartReview: string;
  finishReview: string;
  noWrongQuestions: string;
  noWrongQuestionsMessage: string;
  noWrongQuestionsCategory: string;
  reviewStats: string;
  reviewStatsDesc: string;
  reviewNoQuestionsFound: string;
  reviewNoQuestionsMessage: string;

  // Stats page
  statsTitle: string;
  statsSubtitle: string;
  overallStats: string;
  categoryStats: string;
  examStats: string;
  examHistory: string;
  studyAdvice: string;
  studyTime: string;
  currentStreak: string;
  bestStreak: string;
  totalExams: string;
  passedExams: string;
  passRate: string;
  bestStreakLabel: string;
  focusReview: string;
  focusReviewDesc: string;
  mockExams: string;
  mockExamsDesc: string;
  wrongQuestionReview: string;
  wrongQuestionReviewDesc: string;
  keepPracticing: string;
  keepPracticingDesc: string;
  continuePractice: string;
  takeMockExam: string;
  reviewWrongQuestions: string;

  // Question categories
  categoryTrafficSigns: string;
  categoryTrafficRules: string;
  categorySafetyDriving: string;
  categoryEmergency: string;
  categoryVehicleKnowledge: string;

  // Sample questions
  questionTrafficSign: string;
  questionTrafficLight: string;
  questionRainyDriving: string;
  questionNightDriving: string;
  questionEmergency: string;

  // Sample answers
  answerProhibited: string;
  answerCaution: string;
  answerSlowDown: string;
  answerStopAndYield: string;
  answerRightTurn: string;
  answerMustStop: string;
  answerGoStraight: string;
  answerLeftTurn: string;
  answerSpeedUp: string;
  answerNormalSpeed: string;
  answerTurnOffWipers: string;
  answerTurnOffLights: string;
  answerHighBeam: string;
  answerLowBeam: string;
  answerRandomUse: string;
  answerImmediateStop: string;
  answerAccelerate: string;
  answerHonk: string;
  answerHazards: string;

  // Explanations
  explanationTrafficSign: string;
  explanationTrafficLight: string;
  explanationRainyDriving: string;
  explanationNightDriving: string;
  explanationEmergency: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Common
    backToHome: '← Back to Home',
    backToChapterSelection: '← Back to Chapter Selection',
    backToQuestionList: '← Back to Question List',
    continue: 'Continue',
    next: 'Next',
    previous: 'Previous',
    submit: 'Submit',
    finish: 'Finish',
    start: 'Start',
    score: 'Score',
    correct: 'Correct',
    incorrect: 'Incorrect',
    total: 'Total',
    accuracy: 'Accuracy',
    timeLeft: 'Time Left',
    remainingTime: 'Remaining Time',
    passed: 'Passed',
    failed: 'Failed',
    congratulations: 'Congratulations!',
    keepGoing: 'Keep Going!',
    question: 'Question',
    questions: 'Questions',
    answer: 'Answer',
    answers: 'Answers',
    explanation: 'Explanation',
    category: 'Category',
    all: 'All',
    none: 'None',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Info',

    // Navigation
    home: 'Home',
    practice: 'Practice',
    exam: 'Exam',
    review: 'Review',
    stats: 'Statistics',

    // Home page
    appTitle: '🚗 Driver Theory Test',
    appSubtitle: 'Efficient practice for driver theory test success',
    practiceDescription: 'Practice by chapter to strengthen knowledge points',
    examDescription: 'Real exam environment to test learning effectiveness',
    reviewDescription: 'Focus on wrong questions to fill gaps',
    statsDescription: 'Track learning progress for scientific preparation',
    startPractice: 'Start Practice',
    startExam: 'Start Exam',
    startReview: 'Start Review',
    viewStats: 'View Statistics',

    // Practice page
    practiceTitle: '📚 Question Practice',
    practiceSubtitle: 'Select a chapter to start practicing',
    selectChapter: 'Select Chapter',
    chapterTrafficSigns: 'Traffic Signs',
    chapterTrafficRules: 'Traffic Rules',
    chapterSafetyDriving: 'Safe Driving',
    chapterEmergency: 'Emergency Response',
    chapterVehicleKnowledge: 'Vehicle Knowledge',
    chapterTrafficSignsDesc: 'Learn the meaning of various traffic signs',
    chapterTrafficRulesDesc: 'Master basic traffic rules',
    chapterSafetyDrivingDesc: 'Safe driving knowledge and skills',
    chapterEmergencyDesc: 'Emergency situation handling methods',
    chapterVehicleKnowledgeDesc: 'Basic vehicle construction and maintenance',
    questionsCount: 'questions',
    clickToStart: 'Click to Start',
    practiceProgress: 'Question {current} / {total}',
    submitAnswer: 'Submit Answer',
    nextQuestion: 'Next Question',
    finishPractice: 'Finish Practice',
    noQuestionsFound: 'No Questions Found',
    noQuestionsMessage: 'No questions found for this chapter. Please select another chapter.',

    // Exam page
    examTitle: '🎯 Mock Exam',
    examSubtitle: 'Real exam environment to test learning effectiveness',
    examInstructions: 'Exam Instructions',
    examTime: 'Exam Time: 30 minutes',
    examQuestionsCount: 'Question Count: {count} questions',
    passingScore: 'Passing Score: {score} points',
    canModifyAnswers: 'Can modify answers',
    examStartExam: 'Start Exam',
    examResults: 'Exam Results',
    examPassed: 'Congratulations!',
    examFailed: 'Keep Going!',
    examScore: 'Score: {score} / {total}',
    examAccuracy: 'Accuracy: {accuracy}%',
    examStatus: 'Status',
    examCorrect: 'Correct',
    examWrong: 'Wrong',
    examPassingScore: 'Passing Score',
    retakeExam: 'Retake Exam',
    examContinuePractice: 'Continue Practice',
    noExamQuestionsFound: 'No Exam Questions Found',
    noExamQuestionsMessage: 'No exam questions found. Please check exam configuration.',

    // Review page
    reviewTitle: '📊 Wrong Question Review',
    reviewSubtitle: 'Focus on wrong questions to fill gaps',
    reviewMode: 'Review Mode',
    wrongQuestionsCount: 'Wrong Questions: {count}',
    wrongCount: 'Wrong Count',
    lastWrongDate: 'Last Wrong',
    showExplanation: 'Show Explanation',
    hideExplanation: 'Hide Explanation',
    markAsMastered: 'Mark as Mastered',
    reviewStartReview: 'Start Review',
    finishReview: 'Finish Review',
    noWrongQuestions: 'Excellent!',
    noWrongQuestionsMessage: 'No wrong questions to review. Keep it up!',
    noWrongQuestionsCategory: 'Great performance in {category}!',
    reviewStats: 'Review Statistics',
    reviewStatsDesc: 'Total {count} wrong questions to review',
    reviewNoQuestionsFound: 'No Questions Found',
    reviewNoQuestionsMessage: 'No questions found. Please return to question list.',

    // Stats page
    statsTitle: '📈 Learning Statistics',
    statsSubtitle: 'Track learning progress for scientific preparation',
    overallStats: 'Overall Statistics',
    categoryStats: 'Category Learning Status',
    examStats: 'Exam Statistics',
    examHistory: 'Exam History',
    studyAdvice: '💡 Study Advice',
    studyTime: 'Study Time',
    currentStreak: 'Current Streak',
    bestStreak: 'Best Streak',
    totalExams: 'Total Exams',
    passedExams: 'Passed',
    passRate: 'Pass Rate',
    bestStreakLabel: 'Best Streak',
    focusReview: 'Focus Review',
    focusReviewDesc: 'Focus on chapters with lower accuracy based on wrong question statistics',
    mockExams: 'Mock Exams',
    mockExamsDesc: 'Take regular mock exams to test learning effectiveness',
    wrongQuestionReview: 'Wrong Question Review',
    wrongQuestionReviewDesc: 'Organize wrong questions promptly to avoid repeated mistakes',
    keepPracticing: 'Keep Practicing',
    keepPracticingDesc: 'Maintain daily practice to consolidate knowledge points',
    continuePractice: 'Continue Practice',
    takeMockExam: 'Take Mock Exam',
    reviewWrongQuestions: 'Review Wrong Questions',

    // Question categories
    categoryTrafficSigns: 'Traffic Signs',
    categoryTrafficRules: 'Traffic Rules',
    categorySafetyDriving: 'Safe Driving',
    categoryEmergency: 'Emergency Response',
    categoryVehicleKnowledge: 'Vehicle Knowledge',

    // Sample questions
    questionTrafficSign: 'What does this traffic sign mean?',
    questionTrafficLight: 'What should you do when encountering a red light at an intersection?',
    questionRainyDriving: 'What should you pay attention to when driving in the rain?',
    questionNightDriving: 'How should you use lights when driving at night?',
    questionEmergency: 'What should you do in an emergency situation?',

    // Sample answers
    answerProhibited: 'Prohibited',
    answerCaution: 'Caution',
    answerSlowDown: 'Slow Down',
    answerStopAndYield: 'Stop and Yield',
    answerRightTurn: 'Can turn right',
    answerMustStop: 'Must stop and wait',
    answerGoStraight: 'Can go straight',
    answerLeftTurn: 'Can turn left',
    answerSpeedUp: 'Speed up',
    answerNormalSpeed: 'Maintain normal speed',
    answerTurnOffWipers: 'Turn off wipers',
    answerTurnOffLights: 'Turn off all lights',
    answerHighBeam: 'Use high beam',
    answerLowBeam: 'Use low beam',
    answerRandomUse: 'Use randomly',
    answerImmediateStop: 'Stop immediately',
    answerAccelerate: 'Accelerate through',
    answerHonk: 'Honk horn',
    answerHazards: 'Turn on hazard lights',

    // Explanations
    explanationTrafficSign: 'This sign indicates that the road ahead requires slowing down for safety.',
    explanationTrafficLight: 'When encountering a red light, you must stop and wait until the green light comes on.',
    explanationRainyDriving: 'Roads are slippery in the rain, so you should slow down and maintain a safe distance.',
    explanationNightDriving: 'When driving at night, you should use low beam lights to avoid affecting other vehicles.',
    explanationEmergency: 'In emergency situations, you should stop immediately to ensure safety.',
  },
  zh: {
    // Common
    backToHome: '← 返回首页',
    backToChapterSelection: '← 返回章节选择',
    backToQuestionList: '← 返回错题列表',
    continue: '继续',
    next: '下一题',
    previous: '上一题',
    submit: '提交',
    finish: '完成',
    start: '开始',
    score: '得分',
    correct: '正确',
    incorrect: '错误',
    total: '总计',
    accuracy: '正确率',
    timeLeft: '剩余时间',
    remainingTime: '剩余时间',
    passed: '通过',
    failed: '未通过',
    congratulations: '恭喜通过！',
    keepGoing: '继续加油！',
    question: '题目',
    questions: '题目',
    answer: '答案',
    answers: '答案',
    explanation: '解析',
    category: '分类',
    all: '全部',
    none: '无',
    loading: '加载中...',
    error: '错误',
    success: '成功',
    warning: '警告',
    info: '信息',

    // Navigation
    home: '首页',
    practice: '练习',
    exam: '考试',
    review: '复习',
    stats: '统计',

    // Home page
    appTitle: '🚗 驾照理论考试刷题',
    appSubtitle: '高效刷题，轻松通过驾照理论考试',
    practiceDescription: '按章节练习，巩固知识点',
    examDescription: '真实考试环境，检验学习效果',
    reviewDescription: '重点复习错题，查漏补缺',
    statsDescription: '跟踪学习进度，科学备考',
    startPractice: '开始练习',
    startExam: '模拟考试',
    startReview: '错题复习',
    viewStats: '学习统计',

    // Practice page
    practiceTitle: '📚 题库练习',
    practiceSubtitle: '选择章节开始练习',
    selectChapter: '选择章节',
    chapterTrafficSigns: '交通标志',
    chapterTrafficRules: '交通规则',
    chapterSafetyDriving: '安全驾驶',
    chapterEmergency: '应急处置',
    chapterVehicleKnowledge: '车辆知识',
    chapterTrafficSignsDesc: '学习各种交通标志的含义',
    chapterTrafficRulesDesc: '掌握基本交通规则',
    chapterSafetyDrivingDesc: '安全驾驶知识和技巧',
    chapterEmergencyDesc: '紧急情况处理方法',
    chapterVehicleKnowledgeDesc: '车辆基本构造和维护',
    questionsCount: '题',
    clickToStart: '点击开始',
    practiceProgress: '题目 {current} / {total}',
    submitAnswer: '提交答案',
    nextQuestion: '下一题',
    finishPractice: '完成练习',
    noQuestionsFound: '没有找到题目',
    noQuestionsMessage: '没有找到题目，请返回选择其他章节。',

    // Exam page
    examTitle: '🎯 模拟考试',
    examSubtitle: '真实考试环境，检验学习效果',
    examInstructions: '考试说明',
    examTime: '考试时间：30分钟',
    examQuestionsCount: '题目数量：{count} 题',
    passingScore: '及格分数：{score} 分',
    canModifyAnswers: '可以返回修改答案',
    examStartExam: '开始考试',
    examResults: '考试结果',
    examPassed: '恭喜通过！',
    examFailed: '继续加油！',
    examScore: '得分：{score} / {total}',
    examAccuracy: '得分率：{accuracy}%',
    examStatus: '状态',
    examCorrect: '正确',
    examWrong: '错误',
    examPassingScore: '及格分数',
    retakeExam: '重新考试',
    examContinuePractice: '继续练习',
    noExamQuestionsFound: '没有找到考试题目',
    noExamQuestionsMessage: '没有找到题目，请检查考试配置。',

    // Review page
    reviewTitle: '📊 错题复习',
    reviewSubtitle: '重点复习错题，查漏补缺',
    reviewMode: '复习模式',
    wrongQuestionsCount: '错题：{count} 道',
    wrongCount: '错题次数',
    lastWrongDate: '最后错误',
    showExplanation: '显示解析',
    hideExplanation: '隐藏解析',
    markAsMastered: '标记为已掌握',
    reviewStartReview: '开始复习',
    finishReview: '完成复习',
    noWrongQuestions: '太棒了！',
    noWrongQuestionsMessage: '目前没有错题需要复习，继续保持！',
    noWrongQuestionsCategory: '在{category}方面表现很好！',
    reviewStats: '复习统计',
    reviewStatsDesc: '共 {count} 道错题需要复习',
    reviewNoQuestionsFound: '没有找到题目',
    reviewNoQuestionsMessage: '没有找到题目，请返回错题列表。',

    // Stats page
    statsTitle: '📈 学习统计',
    statsSubtitle: '跟踪学习进度，科学备考',
    overallStats: '总体统计',
    categoryStats: '分类学习情况',
    examStats: '考试统计',
    examHistory: '考试历史',
    studyAdvice: '💡 学习建议',
    studyTime: '学习时长',
    currentStreak: '连续正确',
    bestStreak: '最佳连续',
    totalExams: '总考试次数',
    passedExams: '通过次数',
    passRate: '通过率',
    bestStreakLabel: '最佳连续',
    focusReview: '重点复习',
    focusReviewDesc: '根据错题统计，重点复习正确率较低的章节',
    mockExams: '模拟考试',
    mockExamsDesc: '定期进行模拟考试，检验学习效果',
    wrongQuestionReview: '错题整理',
    wrongQuestionReviewDesc: '及时整理错题，避免重复犯错',
    keepPracticing: '坚持练习',
    keepPracticingDesc: '保持每日练习，巩固知识点',
    continuePractice: '继续练习',
    takeMockExam: '模拟考试',
    reviewWrongQuestions: '错题复习',

    // Question categories
    categoryTrafficSigns: '交通标志',
    categoryTrafficRules: '交通规则',
    categorySafetyDriving: '安全驾驶',
    categoryEmergency: '应急处置',
    categoryVehicleKnowledge: '车辆知识',

    // Sample questions
    questionTrafficSign: '这个交通标志表示什么意思？',
    questionTrafficLight: '在交叉路口遇到红灯时，应该怎么做？',
    questionRainyDriving: '雨天行车时，应该注意什么？',
    questionNightDriving: '夜间行车时，应该如何使用灯光？',
    questionEmergency: '遇到紧急情况时，应该怎么做？',

    // Sample answers
    answerProhibited: '禁止通行',
    answerCaution: '注意危险',
    answerSlowDown: '减速慢行',
    answerStopAndYield: '停车让行',
    answerRightTurn: '可以右转',
    answerMustStop: '必须停车等待',
    answerGoStraight: '可以直行',
    answerLeftTurn: '可以左转',
    answerSpeedUp: '加快车速',
    answerNormalSpeed: '保持正常车速',
    answerTurnOffWipers: '关闭雨刷',
    answerTurnOffLights: '关闭所有灯光',
    answerHighBeam: '使用远光灯',
    answerLowBeam: '使用近光灯',
    answerRandomUse: '随意使用',
    answerImmediateStop: '立即停车',
    answerAccelerate: '加速通过',
    answerHonk: '按喇叭',
    answerHazards: '打开双闪灯',

    // Explanations
    explanationTrafficSign: '这个标志表示前方道路需要减速慢行，注意安全。',
    explanationTrafficLight: '遇到红灯时必须停车等待，直到绿灯亮起。',
    explanationRainyDriving: '雨天路面湿滑，应该减速慢行，保持安全距离。',
    explanationNightDriving: '夜间行车应该使用近光灯，避免影响其他车辆。',
    explanationEmergency: '遇到紧急情况应该立即停车，确保安全。',
  },
};

export function t(lang: Language, key: keyof Translations, params?: Record<string, string | number>): string {
  let text = translations[lang][key];
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      text = text.replace(`{${key}}`, String(value));
    });
  }
  
  return text;
}

// Helper functions for chapter names and descriptions
export function getChapterName(lang: Language, chapterId: string): string {
  const chapterMap: Record<string, keyof Translations> = {
    'traffic-signs': 'chapterTrafficSigns',
    'traffic-rules': 'chapterTrafficRules',
    'safety-driving': 'chapterSafetyDriving',
    'emergency': 'chapterEmergency',
    'vehicle-knowledge': 'chapterVehicleKnowledge',
  };
  
  const key = chapterMap[chapterId];
  return key ? t(lang, key) : chapterId;
}

export function getChapterDescription(lang: Language, chapterId: string): string {
  const chapterMap: Record<string, keyof Translations> = {
    'traffic-signs': 'chapterTrafficSignsDesc',
    'traffic-rules': 'chapterTrafficRulesDesc',
    'safety-driving': 'chapterSafetyDrivingDesc',
    'emergency': 'chapterEmergencyDesc',
    'vehicle-knowledge': 'chapterVehicleKnowledgeDesc',
  };
  
  const key = chapterMap[chapterId];
  return key ? t(lang, key) : '';
}

// Helper function for question text
export function getQuestionText(lang: Language, questionKey: string): string {
  const questionMap: Record<string, keyof Translations> = {
    'questionTrafficSign': 'questionTrafficSign',
    'questionTrafficLight': 'questionTrafficLight',
    'questionRainyDriving': 'questionRainyDriving',
    'questionNightDriving': 'questionNightDriving',
    'questionEmergency': 'questionEmergency',
  };
  
  const key = questionMap[questionKey];
  return key ? t(lang, key) : questionKey;
}

// Helper function for answer text
export function getAnswerText(lang: Language, answerKey: string): string {
  const answerMap: Record<string, keyof Translations> = {
    'answerProhibited': 'answerProhibited',
    'answerCaution': 'answerCaution',
    'answerSlowDown': 'answerSlowDown',
    'answerStopAndYield': 'answerStopAndYield',
    'answerRightTurn': 'answerRightTurn',
    'answerMustStop': 'answerMustStop',
    'answerGoStraight': 'answerGoStraight',
    'answerLeftTurn': 'answerLeftTurn',
    'answerSpeedUp': 'answerSpeedUp',
    'answerNormalSpeed': 'answerNormalSpeed',
    'answerTurnOffWipers': 'answerTurnOffWipers',
    'answerTurnOffLights': 'answerTurnOffLights',
    'answerHighBeam': 'answerHighBeam',
    'answerLowBeam': 'answerLowBeam',
    'answerRandomUse': 'answerRandomUse',
    'answerImmediateStop': 'answerImmediateStop',
    'answerAccelerate': 'answerAccelerate',
    'answerHonk': 'answerHonk',
    'answerHazards': 'answerHazards',
  };
  
  const key = answerMap[answerKey];
  return key ? t(lang, key) : answerKey;
}

// Helper function for explanation text
export function getExplanationText(lang: Language, explanationKey: string): string {
  const explanationMap: Record<string, keyof Translations> = {
    'explanationTrafficSign': 'explanationTrafficSign',
    'explanationTrafficLight': 'explanationTrafficLight',
    'explanationRainyDriving': 'explanationRainyDriving',
    'explanationNightDriving': 'explanationNightDriving',
    'explanationEmergency': 'explanationEmergency',
  };
  
  const key = explanationMap[explanationKey];
  return key ? t(lang, key) : explanationKey;
}
