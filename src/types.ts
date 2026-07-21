export enum UserRole {
  USER = 'user',
  COACH = 'coach',
  ADMIN = 'admin'
}

export interface UserSession {
  userId: string;
  email: string;
  username: string;
  role: UserRole;
  isPremium: boolean;
  xp: number;
  level: number;
  streak: number;
  avatarUrl?: string;
  joinedDate: string;
}

export interface SpeechAnalysis {
  id: string;
  timestamp: string;
  title: string;
  durationSeconds: number;
  overallScore: number;
  subscores: {
    confidence: number;
    eyeContact: number;
    fluency: number;
    pronunciation: number;
    voiceEnergy: number;
    pace: number;
    emotion: number;
    grammar: number;
    posture: number;
  };
  fillerWords: {
    word: string;
    count: number;
  }[];
  emotions: {
    confident: number;
    nervous: number;
    happy: number;
    neutral: number;
    sad: number;
  };
  gazeRatio: number; // 0-100 indicating time maintained eye contact
  wpm: number; // Words per minute
  silenceCount: number;
  nervousPauses: number;
  wordRepetition: string[];
  feedbackSummary: string;
  actionableInsights: string[];
  timelineData: {
    time: string;
    confidence: number;
    energy: number;
    fillerCount: number;
    gaze: number;
  }[];
  transcript: string;
  isPPTMock?: boolean;
  pptSlideCount?: number;
}

export interface InterviewPreset {
  id: string;
  title: string;
  role: string;
  difficulty: 'Junior' | 'Mid' | 'Senior' | 'Executive';
  category: 'Software Engineer' | 'HR Interview' | 'Data Analyst' | 'Business Analyst' | 'Marketing';
  questions: string[];
  icon: string;
}

export interface IELTSCueCard {
  id: string;
  title: string;
  cuePrompt: string;
  part1Questions: string[];
  part3Questions: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  category: 'general' | 'streaks' | 'mock-interviews' | 'youtube';
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  role: UserRole;
  xp: number;
  level: number;
  streak: number;
  isSelf: boolean;
}
