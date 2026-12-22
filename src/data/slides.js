import {
  TitleSlide, ObjectivesSlide, WarmUpSlide, DiscussionSlide, VideoSlide,
  Vocab1Slide, Quiz1Slide, Match1Slide, RolePlaySlide, ListeningSlide,
  Vocab2Slide, InfographicSlide, UnjumbleSlide, SortSlide, SituationsSlide,
  WritingSlide, ReflectionSlide,
} from '../components/slides/index.jsx';

export const slides = [
  {
    id: 'title', label: 'Title', component: TitleSlide,
    teacherCue: 'Introduce the topic: Restaurant Complaints. Read the subheading to motivate students.',
    insight: 'Activate prior knowledge about complaining politely in everyday situations.',
  },
  {
    id: 'objectives', label: 'Learning Objectives', component: ObjectivesSlide,
    teacherCue: 'Read each objective aloud and check understanding.',
    insight: 'Share the goals so students know what they will be able to do by the end of the lesson.',
  },
  {
    id: 'warmup', label: 'Warm-Up: Neighbour Complaints', component: WarmUpSlide,
    teacherCue: 'Ask students to match each complaint with the appropriate response.',
    insight: 'This revises complaint language from a previous lesson before moving to restaurants.',
  },
  {
    id: 'discussion', label: 'Discussion', component: DiscussionSlide,
    teacherCue: 'Put students in pairs and give them 2 minutes per question.',
    insight: 'Encourage fluency and personalisation before the video input.',
  },
  {
    id: 'video', label: 'Video: Restaurant Complaints', component: VideoSlide,
    teacherCue: 'Play the video once for gist, then again for detail.',
    insight: 'Students will recycle the language in the quiz and role-play.',
  },
  {
    id: 'vocab1', label: 'Vocabulary 1', component: Vocab1Slide,
    teacherCue: 'Model pronunciation of each word. Click the speaker icon to play audio.',
    insight: 'Highlight undercooked, dish, chef, patience, bill — these recur in later activities.',
  },
  {
    id: 'quiz1', label: 'Practice 2: Quiz', component: Quiz1Slide,
    teacherCue: 'Students answer individually, then compare in pairs.',
    insight: 'Check comprehension of the video dialogue.',
  },
  {
    id: 'match1', label: 'Practice 2: Match', component: Match1Slide,
    teacherCue: 'Students match each word with its definition.',
    insight: 'Reinforces the vocabulary from slide 6.',
  },
  {
    id: 'roleplay', label: 'Role-Play: Wrong Order', component: RolePlaySlide,
    teacherCue: 'Model the dialogue, then have students role-play in pairs.',
    insight: "Focus on polite intonation and the phrase 'I think there's a mistake with my order'.",
  },
  {
    id: 'listening', label: 'Listening: Undercooked Steak', component: ListeningSlide,
    teacherCue: 'Read the dialogue aloud or play the audio, then do the quiz.',
    insight: 'Students practise listening for specific details (doneness, requests).',
  },
  {
    id: 'vocab2', label: 'Vocabulary 2', component: Vocab2Slide,
    teacherCue: 'Model pronunciation. Click the speaker icon to play audio.',
    insight: 'Highlight medium, rare, apologize, appreciate, right away.',
  },
  {
    id: 'language', label: 'New Language: Apologies', component: InfographicSlide,
    teacherCue: 'Read the three columns aloud. Ask students to add one more expression per column.',
    insight: 'This is the core functional language of the lesson.',
  },
  {
    id: 'unjumble', label: 'Practice 3: Unjumble', component: UnjumbleSlide,
    teacherCue: 'Students click the words in order to rebuild each sentence.',
    insight: 'Focus on word order in complaint sentences.',
  },
  {
    id: 'sort', label: 'Practice 4: Sort Groups', component: SortSlide,
    teacherCue: 'Students drag each sentence into the correct group.',
    insight: 'Classify functional language: explaining, requesting, responding, apologizing.',
  },
  {
    id: 'situations', label: 'Practice 5: Situations', component: SituationsSlide,
    teacherCue: 'Students match each situation with the useful phrases.',
    insight: 'Consolidates the whole lesson in realistic restaurant scenarios.',
  },
  {
    id: 'writing', label: 'Writing: Complaint Email', component: WritingSlide,
    teacherCue: 'Give students 5–6 minutes to write. Monitor and help with vocabulary.',
    insight: 'This consolidates all functional language from the lesson in a written production task.',
  },
  {
    id: 'reflection', label: 'Reflection', component: ReflectionSlide,
    teacherCue: 'Ask a few students to share their new word or expression aloud.',
    insight: 'Encourage metacognition and personalisation at the end of the lesson.',
  },
];