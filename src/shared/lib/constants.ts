export const ROUTES = {
  HOME: '/',
  SKILL: '/skill/:id',
  ALL_SKILLS: '/all-skills',
  PROFILE: '/profile',
  FAVORITES: '/favorites',
  CREATE: '/create',
  LOGIN: '/login',
  REGISTER: '/register',
  REGISTER_STEP_2: '/register/step-2',
  REGISTER_STEP_3: '/register/step-3',
} as const

export const LOCAL_STORAGE_KEYS = {
  AUTH_USER: 'skillswap_auth_user',
  FAVORITES: 'skillswap_favorites',
  REQUESTS: 'skillswap_requests',
  THEME: 'skillswap_theme',
  REGISTRATION_DRAFT: 'skillswap_registration_draft',
} as const

export interface SkillSubcategory {
  id: string
  name: string
}

export interface SkillCategory {
  id: string
  name: string
  subcategories: SkillSubcategory[]
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'business-and-career',
    name: 'Business and career',
    subcategories: [
      { id: 'team-management', name: 'Team management' },
      { id: 'marketing-and-advertising', name: 'Marketing and advertising' },
      { id: 'sales-and-negotiations', name: 'Sales and negotiation' },
      { id: 'personal-brand', name: 'Personal branding' },
      { id: 'resume-and-interview', name: 'Resumes and interviews' },
      { id: 'time-management', name: 'Time management' },
      { id: 'project-management', name: 'Project management' },
      { id: 'entrepreneurship', name: 'Entrepreneurship' },
    ],
  },
  {
    id: 'creativity-and-art',
    name: 'Creativity and art',
    subcategories: [
      { id: 'drawing-and-illustration', name: 'Drawing and illustration' },
      { id: 'photography', name: 'Photography' },
      { id: 'video-editing', name: 'Video editing' },
      { id: 'music-and-sound', name: 'Music and sound' },
      { id: 'acting', name: 'Acting' },
      { id: 'creative-writing', name: 'Creative writing' },
      { id: 'art-therapy', name: 'Art therapy' },
      { id: 'decor-and-diy', name: 'Decor and DIY' },
    ],
  },
  {
    id: 'foreign-languages',
    name: 'Foreign languages',
    subcategories: [
      { id: 'english', name: 'English' },
      { id: 'french', name: 'French' },
      { id: 'spanish', name: 'Spanish' },
      { id: 'german', name: 'German' },
      { id: 'chinese', name: 'Chinese' },
      { id: 'japanese', name: 'Japanese' },
      { id: 'exam-prep', name: 'Exam preparation (IELTS, TOEFL)' },
    ],
  },
  {
    id: 'education-and-development',
    name: 'Education and development',
    subcategories: [
      { id: 'personal-development', name: 'Personal development' },
      { id: 'learning-skills', name: 'Learning skills' },
      { id: 'cognitive-techniques', name: 'Cognitive techniques' },
      { id: 'speed-reading', name: 'Speed reading' },
      { id: 'teaching-skills', name: 'Teaching skills' },
      { id: 'coaching', name: 'Coaching' },
    ],
  },
  {
    id: 'home-and-coziness',
    name: 'Home and living',
    subcategories: [
      { id: 'cleaning-and-organization', name: 'Cleaning and organizing' },
      { id: 'home-finances', name: 'Household finances' },
      { id: 'cooking', name: 'Cooking' },
      { id: 'houseplants', name: 'Houseplants' },
      { id: 'repair', name: 'Home repairs' },
      { id: 'storage', name: 'Storage and organization' },
    ],
  },
  {
    id: 'health-and-lifestyle',
    name: 'Health and lifestyle',
    subcategories: [
      { id: 'yoga-and-meditation', name: 'Yoga and meditation' },
      { id: 'nutrition-and-healthy-lifestyle', name: 'Nutrition and healthy living' },
      { id: 'mental-health', name: 'Mental health' },
      { id: 'mindfulness', name: 'Mindfulness' },
      { id: 'physical-training', name: 'Fitness training' },
      { id: 'sleep-and-recovery', name: 'Sleep and recovery' },
      { id: 'work-life-balance', name: 'Work-life balance' },
    ],
  },
] as const

export const CITIES = [
  'Abakan',
  'Arkhangelsk',
  'Vladivostok',
  'Volgograd',
  'Voronezh',
  'Yekaterinburg',
  'Irkutsk',
  'Kazan',
  'Kaliningrad',
  'Kemerovo',
  'Krasnodar',
  'Krasnoyarsk',
  'Moscow',
  'Nizhny Novgorod',
  'Novosibirsk',
  'Omsk',
  'Perm',
  'Rostov-on-Don',
  'Samara',
  'Saint Petersburg',
  'Sochi',
  'Tyumen',
  'Ufa',
  'Chelyabinsk',
  'Yaroslavl',
] as const

export type City = (typeof CITIES)[number]

// Цвета для тегов в зависимости от категории навыка
export const CATEGORY_TAG_COLORS: Record<string, { bg: string; text: string }> = {
  'business-and-career': { bg: '#e0e7ff', text: '#3730a3' },
  'creativity-and-art': { bg: '#fce7f3', text: '#831843' },
  'foreign-languages': { bg: '#fef3c7', text: '#92400e' },
  'education-and-development': { bg: '#f3e8ff', text: '#6b21a8' },
  'home-and-coziness': { bg: '#ffedd5', text: '#9a3412' },
  'health-and-lifestyle': { bg: '#dcfce7', text: '#166534' },
  default: { bg: '#f3f4f6', text: '#374151' },
}
