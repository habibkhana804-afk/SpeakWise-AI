import { UserRole, UserSession, SpeechAnalysis, InterviewPreset, IELTSCueCard, Achievement, LeaderboardEntry } from '../types';

export const DEFAULT_USER: UserSession = {
  userId: 'usr_94103',
  email: 'habibkhana804@gmail.com',
  username: 'SpeakerUltra',
  role: UserRole.USER,
  isPremium: true,
  xp: 1320,
  level: 4,
  streak: 5,
  avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
  joinedDate: '2026-05-15'
};

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, username: 'DrSpeakMaster', role: UserRole.COACH, xp: 9480, level: 18, streak: 42, isSelf: false },
  { rank: 2, username: 'TalkFluentPro', role: UserRole.USER, xp: 7210, level: 12, streak: 19, isSelf: false },
  { rank: 3, username: 'ConfidenceGuru', role: UserRole.COACH, xp: 6850, level: 11, streak: 31, isSelf: false },
  { rank: 4, username: 'SpeakerUltra', role: UserRole.USER, xp: 1320, level: 4, streak: 5, isSelf: true },
  { rank: 5, username: 'TechSpeaker99', role: UserRole.USER, xp: 1150, level: 3, streak: 2, isSelf: false },
  { rank: 6, username: 'IELTSAced', role: UserRole.USER, xp: 980, level: 2, streak: 7, isSelf: false },
  { rank: 7, username: 'PitchPerfect', role: UserRole.USER, xp: 850, level: 2, streak: 0, isSelf: false }
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_1',
    title: 'Ice Breaker',
    description: 'Complete your first live speech analysis session.',
    icon: 'Sparkles',
    xpReward: 100,
    unlocked: true,
    progress: 1,
    maxProgress: 1,
    category: 'general'
  },
  {
    id: 'ach_2',
    title: 'Word Wrangler',
    description: 'Maintain low filler words (< 3) in 5 consecutive sessions.',
    icon: 'Award',
    xpReward: 250,
    unlocked: false,
    progress: 3,
    maxProgress: 5,
    category: 'general'
  },
  {
    id: 'ach_3',
    title: 'High-Five Streak',
    description: 'Reach a 5-day active practice streak.',
    icon: 'Flame',
    xpReward: 200,
    unlocked: true,
    progress: 5,
    maxProgress: 5,
    category: 'streaks'
  },
  {
    id: 'ach_4',
    title: 'Code Communicator',
    description: 'Pass the Software Engineer mock interview with an average > 80%.',
    icon: 'Code',
    xpReward: 300,
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    category: 'mock-interviews'
  },
  {
    id: 'ach_5',
    title: 'Viral Delivery',
    description: 'Achieve > 90% YouTube Retention Potential in Creator Mode.',
    icon: 'Youtube',
    xpReward: 400,
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    category: 'youtube'
  }
];

export const INTERVIEW_PRESETS: InterviewPreset[] = [
  {
    id: 'int_1',
    title: 'Software Engineer Principal',
    role: 'Staff / Principal Engineer',
    difficulty: 'Senior',
    category: 'Software Engineer',
    questions: [
      'Tell me about a time you designed a high-throughput, fault-tolerant system. What were the key trade-offs?',
      'How do you manage complex technical debt alongside rapid delivery goals?',
      'Explain the difference between optimistic and pessimistic locking, and when you would use each in web architectures.'
    ],
    icon: 'Code'
  },
  {
    id: 'int_2',
    title: 'Elite Business Analyst',
    role: 'Lead Business Analyst',
    difficulty: 'Mid',
    category: 'Business Analyst',
    questions: [
      'How do you handle stakeholders with conflicting requirements for an upcoming launch?',
      'Can you explain your methodology for translating highly ambiguous user behavior data into detailed functional specs?',
      'Walk me through a time when a critical project scope changed mid-flight. How did you realign the roadmap?'
    ],
    icon: 'Briefcase'
  },
  {
    id: 'int_3',
    title: 'HR Executive Round',
    role: 'Corporate Professional',
    difficulty: 'Mid',
    category: 'HR Interview',
    questions: [
      'Why are you looking to leave your current role, and what specific culture elements do you thrive in?',
      'Tell me about a high-pressure conflict within a cross-functional team, and how you resolved it professionally.',
      'Where do you see your primary communication style evolving over the next three years?'
    ],
    icon: 'Users'
  },
  {
    id: 'int_4',
    title: 'Product Marketing Strategist',
    role: 'Growth Marketing Manager',
    difficulty: 'Mid',
    category: 'Marketing',
    questions: [
      'How would you design a go-to-market strategy for a next-generation AI speech recognition SaaS tool with a $15k monthly budget?',
      'What are the core metrics you track to determine the success or failure of an organic content engine?',
      'How do you craft an impactful value proposition when entering an overcrowded market?'
    ],
    icon: 'TrendingUp'
  }
];

export const IELTS_CUE_CARDS: IELTSCueCard[] = [
  {
    id: 'ielts_1',
    title: 'Describe an Important Journey',
    cuePrompt: 'Describe a significant journey you went on. You should say: where you went, how you travelled, why you went there, and explain how you felt about this journey as a whole.',
    part1Questions: [
      'Do you prefer travelling alone or with friends?',
      'What is your favourite mode of public transportation?'
    ],
    part3Questions: [
      'How has travel changed in your country over the last two decades?',
      'Do you believe international tourism has more positive or negative effects on remote host communities?'
    ]
  },
  {
    id: 'ielts_2',
    title: 'Describe a Useful Practical Skill',
    cuePrompt: 'Describe a practical skill you have learned (e.g. cooking, coding, public speaking). You should say: what it is, how you learned it, why it is useful, and discuss how you plan to use it in the future.',
    part1Questions: [
      'What practical skills do children in your country learn at school?',
      'Do you enjoy learning new hobbies?'
    ],
    part3Questions: [
      'How is the modern job market shifting with respect to soft vs hard skills?',
      'To what extent is self-regulated online learning replacing traditional classroom education?'
    ]
  }
];

export const HISTORICAL_SESSIONS: SpeechAnalysis[] = [
  {
    id: 'sess_1',
    timestamp: '2026-06-12T14:24:00Z',
    title: 'Investor Pitch Rehearsal (v1)',
    durationSeconds: 124,
    overallScore: 84,
    subscores: {
      confidence: 88,
      eyeContact: 85,
      fluency: 82,
      pronunciation: 86,
      voiceEnergy: 89,
      pace: 78, // Slightly too fast
      emotion: 85,
      grammar: 90,
      posture: 80
    },
    fillerWords: [
      { word: 'like', count: 4 },
      { word: 'umm', count: 5 },
      { word: 'actually', count: 2 }
    ],
    emotions: {
      confident: 75,
      nervous: 15,
      happy: 5,
      neutral: 5,
      sad: 0
    },
    gazeRatio: 85,
    wpm: 138,
    silenceCount: 3,
    nervousPauses: 2,
    wordRepetition: ['we will', 'the technology'],
    feedbackSummary: 'Excellent initial pitch run. Your energy is contagious, but your pace accelerated during the finance model slides. Slow down and maintain consistent, confident eye contact.',
    actionableInsights: [
      'Hold pauses for 1.5 seconds when introducing key performance margins to emphasize value.',
      'Slightly lower your high vocal pitch at the end of statements to project natural board presence.',
      'Keep your absolute gaze fixed directly at the upper third line of the screen.'
    ],
    timelineData: [
      { time: '0:10', confidence: 80, energy: 85, fillerCount: 1, gaze: 80 },
      { time: '0:30', confidence: 82, energy: 86, fillerCount: 2, gaze: 82 },
      { time: '1:00', confidence: 85, energy: 90, fillerCount: 4, gaze: 85 },
      { time: '1:30', confidence: 87, energy: 89, fillerCount: 5, gaze: 86 },
      { time: '2:00', confidence: 90, energy: 92, fillerCount: 7, gaze: 88 }
    ],
    transcript: 'So basically, SpeakWise AI is a complete enterprise SaaS system targeting Millions of public speaking students. We are growing extremely fast, and our technology ensures perfect confidence tracking. Thank you!'
  },
  {
    id: 'sess_2',
    timestamp: '2026-06-15T09:15:00Z',
    title: 'Software Engineer Interview Prep',
    durationSeconds: 95,
    overallScore: 71,
    subscores: {
      confidence: 68,
      eyeContact: 55, // Low eye contact
      fluency: 74,
      pronunciation: 79,
      voiceEnergy: 65, // Soft spoken
      pace: 60, // Too slow
      emotion: 70,
      grammar: 85,
      posture: 69
    },
    fillerWords: [
      { word: 'umm', count: 9 },
      { word: 'ahm', count: 5 },
      { word: 'you know', count: 4 }
    ],
    emotions: {
      confident: 40,
      nervous: 35,
      happy: 10,
      neutral: 15,
      sad: 0
    },
    gazeRatio: 55,
    wpm: 92,
    silenceCount: 6,
    nervousPauses: 4,
    wordRepetition: ['sort of', 'database'],
    feedbackSummary: 'You seem technically solid but sounded nervous and spoke slowly. The high number of filler words distracts from your design solutions. Good technical vocabulary but delivery holds you back.',
    actionableInsights: [
      'Stop using "sort of" and "you know" when describing algorithmic complexity classes.',
      'Take a deep breath and raise shoulder posture up to align with natural sitting angle.',
      'Increase vocal volume by 20% to avoid sounding fatigued or defensive.'
    ],
    timelineData: [
      { time: '0:10', confidence: 60, energy: 60, fillerCount: 2, gaze: 50 },
      { time: '0:25', confidence: 64, energy: 62, fillerCount: 4, gaze: 52 },
      { time: '0:45', confidence: 68, energy: 65, fillerCount: 9, gaze: 55 },
      { time: '1:10', confidence: 70, energy: 68, fillerCount: 14, gaze: 58 },
      { time: '1:30', confidence: 71, energy: 70, fillerCount: 18, gaze: 62 }
    ],
    transcript: 'Umm, well, to answer your question, sorting a database would require a robust indexing technique, and... you know... we should try sort of caching the outputs using Redis, so umm, yeah, it saves time.'
  }
];
