import type { Translation } from './ru';

const en: Translation = {
  common: {
    appName: 'Varishara',
    practiceName: 'Shankhaprakshalana',
    continue: 'Continue',
    done: 'Done',
    yes: 'Yes',
    no: 'No',
    back: 'Back',
    start: 'Start',
    minutesShort: 'min',
    secondsShort: 'sec',
  },
  disclaimer: {
    title: 'Important: read before you begin',
    intro:
      'Varishara (Shankhaprakshalana) is an intensive hatha yoga cleansing practice. It is not suitable for everyone.',
    contraindicationsTitle: 'Contraindications',
    contraindications: [
      'Pregnancy and breastfeeding',
      'Stomach or duodenal ulcer, acute gastritis',
      'Inflammatory bowel disease (colitis, Crohn’s disease), dysentery, diarrhea',
      'Hypertension, cardiovascular disease',
      'Diabetes',
      'Kidney disease, edema',
      'Hernia, recent abdominal surgery',
      'Acute hemorrhoids, any bleeding',
      'Acute infections, fever',
      'Menstruation',
      'Under 18 years of age',
    ],
    warningTitle: 'Disclaimer',
    warning:
      'This app is not medical advice. Consult your doctor before doing this practice. For the first time, it is recommended to practice under the guidance of an experienced teacher.',
    stopTitle: 'Stop the practice immediately if you experience:',
    stopSigns: [
      'severe abdominal pain',
      'dizziness, weakness, nausea or vomiting',
      'rapid heartbeat',
    ],
    checkbox: 'I have read the contraindications',
    accept: 'I have read this and accept responsibility',
  },
  home: {
    subtitle: 'An interactive guide to the yogic practice of full digestive tract cleansing with salt water',
    description:
      'The practice consists of repeated rounds: you drink warm salt water and perform 5 exercises that help the water pass through the entire digestive tract. Rounds are repeated until the water comes out clear.',
    bestTimeTitle: 'Best time',
    bestTime:
      'In the morning, on an empty stomach. Set aside a free day: the practice itself takes 2–3 hours, followed by rest and a special diet.',
    prepTitle: 'Preparation',
    prep: [
      'The evening before — a light dinner at least 3 hours before bed',
      'Do not eat or drink in the morning before the practice',
      'Make sure you have easy access to a toilet',
      'Prepare the ingredients for khichdi in advance',
    ],
    startButton: 'Start practice',
    disclaimerLink: 'Contraindications',
    language: 'Language',
  },
  onboarding: {
    title: 'Preparing for the practice',
    waterTitle: 'How to prepare the salt water',
    waterSteps: [
      'Take 3–4 liters of clean water',
      'Warm it to a pleasant drinking temperature (about 37–40 °C / 98–104 °F)',
      'Add salt: 1 teaspoon (≈ 5–7 g) per 1 liter',
      'Stir well until fully dissolved',
    ],
    waterNote: 'The water should taste slightly salty — roughly like tears. Keep it warm (thermos or kettle).',
    needTitle: 'What you will need',
    needItems: [
      'Warm salt water (3–4 L)',
      'A glass (≈ 250 ml)',
      'A yoga mat',
      'Easy access to a toilet',
      'Oil or ghee for lubrication (optional)',
      'Khichdi ingredients: rice, mung dal, ghee',
    ],
    schemeTitle: 'Practice overview',
    schemeSteps: [
      'Drink 2 glasses of salt water',
      'Perform 5 exercises, 8 repetitions each',
      'If you feel the urge — go to the toilet',
      'Repeat rounds until the water comes out clear',
    ],
    schemeNote: 'Usually 6–12 rounds are needed. The first urge typically appears after round 3–4.',
    startButton: 'Start',
  },
  practice: {
    title: 'Practice',
    round: 'Round {current}',
    roundOf: 'Round {current} of ~{total}',
    totalTime: 'Total time',
    progress: 'Approximate progress',
    drinkTitle: 'Drink 2 glasses of water',
    drinkHint: 'Tap a glass once you have drunk it',
    drinkDone: 'Great! Moving on to the exercises',
    glassesCount: 'Drunk: {count} of {total}',
    exerciseOf: 'Exercise {current} of {total}',
    reps: 'Repetitions: {count} of {total}',
    repTap: '+1 repetition',
    timerHint: 'Approximate time',
    nextExercise: 'Done',
    urgeTitle: 'Do you feel the urge to go to the toilet?',
    urgeHint: 'Do not hold back the urge, but do not strain either.',
    toiletTitle: 'Go to the toilet',
    toiletHint: 'Do not strain. When you come back, tap “Continue”.',
    clearTitle: 'Did the water come out clear?',
    clearHint: 'The practice is complete when the water coming out is clear or almost clear, slightly yellowish.',
    nextRound: 'Next round',
    finishEarly: 'Finish practice',
    finishEarlyConfirmTitle: 'Finish the practice?',
    finishEarlyConfirmText: 'Are you sure you want to finish the practice early?',
    stopWarning: 'If you feel pain, dizziness or nausea — stop the practice immediately.',
    exitConfirmTitle: 'Leave the practice?',
    exitConfirmText: 'Progress of the current session will be lost.',
    exit: 'Leave',
    cancel: 'Cancel',
  },
  exercises: {
    tadasana: {
      name: 'Tadasana',
      subtitle: 'Palm tree pose',
      description:
        'Stand straight, feet shoulder-width apart. Interlock your fingers and raise your arms overhead, palms up. Rise onto your toes, stretch upward, then lower down.',
    },
    tiryakaTadasana: {
      name: 'Tiryaka Tadasana',
      subtitle: 'Swaying palm tree',
      description:
        'Standing, arms overhead with fingers interlocked, palms up. Bend to the right, return to center, bend to the left. That is one repetition.',
    },
    katiChakrasana: {
      name: 'Kati Chakrasana',
      subtitle: 'Standing waist twist',
      description:
        'Feet shoulder-width apart, arms stretched forward. Twist your torso to the right, placing the right hand on the lower back and the left on the right shoulder. Then repeat on the other side.',
    },
    tiryakaBhujangasana: {
      name: 'Tiryaka Bhujangasana',
      subtitle: 'Twisting cobra pose',
      description:
        'Lie on your stomach, feet shoulder-width apart, toes tucked under. Rise into cobra pose, turn your head and shoulders and look over the right shoulder at the left heel. Then the other side.',
    },
    udarakarshanasana: {
      name: 'Udarakarshanasana',
      subtitle: 'Abdominal massage pose',
      description:
        'Squat with palms on your knees. Lower the right knee to the floor near the left foot, twisting the torso to the left and compressing the abdomen. Then the other side.',
    },
  },
  complete: {
    title: 'Practice complete!',
    congrats: 'Congratulations! You have completed the full cleansing cycle.',
    stats: 'Time: {time} · Rounds: {rounds}',
    afterTitle: 'Coming out of the practice',
    rules: [
      {
        title: 'Rest for 45–60 minutes',
        text: 'Lie down in Shavasana and relax completely. Do not sleep; keep your body warm.',
      },
      {
        title: 'First meal — khichdi with ghee',
        text: '45–60 minutes after the practice. Eat your fill — this is important to protect the intestinal lining.',
      },
      {
        title: 'Strict diet for 24 hours',
        text: 'Eat nothing but khichdi. Avoid dairy (except ghee), raw vegetables and fruit, sour and spicy food, tea, coffee and alcohol.',
      },
      {
        title: 'Drink water',
        text: 'Drink plain or warm water in small portions. Avoid cold drinks.',
      },
    ],
    recipeTitle: 'Khichdi recipe',
    recipe: [
      'Rinse 1 part white rice and 1 part mung dal',
      'Add 5–6 parts water and cook until soft (25–30 min)',
      'Add a little salt',
      'Add plenty of ghee: 2–3 tablespoons per serving',
    ],
    finishButton: 'Finish',
  },
};

export default en;
