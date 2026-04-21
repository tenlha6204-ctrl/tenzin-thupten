import { Scenario } from '../types';

export const SCENARIOS: Scenario[] = [
  {
    id: 'clinical-ward',
    title: 'Hospital Night Shift',
    category: 'academic',
    steps: [
      {
        id: 'start',
        title: 'Checking Patients',
        description: 'You are on a night shift. A patient is feeling more pain than usual. You also have to finish your notes for the head nurse. What do you do?',
        choices: [
          {
             id: 'patient-care',
             text: 'Stay with the patient and check their vitals.',
             result: 'The patient feels safer and you catch a small fever early.',
             impact: { academic: 15, stress: 10 },
             nextStepId: 'medicine-check'
          },
          {
             id: 'finish-notes',
             text: 'Finish the notes first so you do not get in trouble.',
             result: 'The notes are done, but the patient had to wait too long.',
             impact: { academic: 5, social: -10, stress: 15 },
             nextStepId: 'nurse-talk'
          },
          {
             id: 'call-senior',
             text: 'Call a senior nurse while you finish notes.',
             result: 'Senior nurse is busy and annoyed, but the patient gets a quick check.',
             impact: { academic: 5, social: -5, stress: 5 },
             nextStepId: 'medicine-check'
          }
        ]
      },
      {
        id: 'medicine-check',
        title: 'Giving Medicine',
        description: 'It is time to give medicine. You realize one label is a bit hard to read. You are busy.',
        choices: [
          {
            id: 'ask-help',
            text: 'Stop and ask a senior nurse to check with you.',
            result: 'It was the right medicine! You showed you are safe and careful.',
            impact: { academic: 10, stress: 5 },
            nextStepId: 'emergency-alarm'
          },
          {
            id: 'guess-med',
            text: 'I think I know what it is. I will give it now.',
            result: 'You were lucky this time, but it was a big risk. You feel very scared later.',
            impact: { academic: -10, stress: 25 },
            nextStepId: 'emergency-alarm'
          }
        ]
      },
      {
        id: 'emergency-alarm',
        title: 'Emergency Alarm',
        description: 'Suddenly, an alarm rings in the next room. A patient has stopped breathing.',
        choices: [
          {
            id: 'start-cpr',
            text: 'Run in and start chest compressions immediately.',
            result: 'You acted fast! The doctor arrives and is happy with your quick work.',
            impact: { academic: 20, stress: 20 }
          },
          {
            id: 'shout-help',
            text: 'Shout for the doctor and wait by the door.',
            result: 'The doctor arrives, but every second counts. You should have started care.',
            impact: { academic: -5, stress: 10 }
          }
        ]
      },
      {
        id: 'nurse-talk',
        title: 'Talking to the Head Nurse',
        description: 'The head nurse asks why the patient was crying earlier.',
        choices: [
          {
            id: 'honest',
            text: 'Be honest and say you were busy with notes.',
            result: 'She is happy you were honest but says patients always come first.',
            impact: { academic: 5, social: 5, stress: 10 }
          },
          {
            id: 'blame-busy',
            text: 'Say the ward was too busy for one person.',
            result: 'She thinks you cannot handle the work yet.',
            impact: { academic: -5, social: -10, stress: 15 }
          }
        ]
      }
    ]
  },
  {
    id: 'midwifery-lab',
    title: 'Labour Ward Helping',
    category: 'social',
    steps: [
      {
        id: 'start',
        title: 'The Delivery Room',
        description: 'A new mother is very scared during her first delivery. You are there to help.',
        choices: [
          {
            id: 'talk-mother',
            text: 'Talk to her and help her breathe.',
            result: 'She calms down. You learn how to help people feel better.',
            impact: { social: 15, stress: 5 },
            nextStepId: 'doctor-help'
          },
          {
            id: 'prep-tools',
            text: 'Focus on getting the medical tools ready.',
            result: 'The tools are ready, but the mother is still very upset.',
            impact: { academic: 10, social: -5, stress: 10 },
            nextStepId: 'check-baby'
          }
        ]
      },
      {
        id: 'doctor-help',
        title: 'Assisting the Doctor',
        description: 'The doctor asks you to hold a specific tool. You are not sure how.',
        choices: [
          {
            id: 'say-not-sure',
            text: 'Tell the doctor you need a quick reminder.',
            result: 'He shows you. You did it perfectly and safely.',
            impact: { academic: 10, social: 10 },
            nextStepId: 'check-baby'
          },
          {
            id: 'try-anyway',
            text: 'Just try your best without asking.',
            result: 'You got it wrong and the doctor was angry.',
            impact: { academic: -5, social: -10, stress: 15 },
            nextStepId: 'check-baby'
          }
        ]
      },
      {
        id: 'check-baby',
        title: 'Checking the Baby',
        description: 'The baby is born! You need to do the first checks.',
        choices: [
          {
            id: 'check-heart',
            text: 'Check the heart rate and breathing immediately.',
            result: 'Everything is fine. You feel like a real midwife now!',
            impact: { academic: 15, social: 10 },
            nextStepId: 'breastfeeding-initiation'
          },
          {
            id: 'give-to-mom',
            text: 'Give the baby to the mom first for skin contact.',
            result: 'A very happy moment, but you must do the medical checks fast too.',
            impact: { social: 20, stress: 5 },
            nextStepId: 'breastfeeding-initiation'
          }
        ]
      },
      {
        id: 'breastfeeding-initiation',
        title: 'First Feeding',
        description: 'The mother is trying to feed the baby but is struggling. She looks like she wants to give up.',
        choices: [
          {
            id: 'assist-latch',
            text: 'Softly help her adjust the baby for a better latch.',
            result: 'The baby starts feeding. The mother looks relieved and proud.',
            impact: { academic: 10, social: 15 }
          },
          {
            id: 'suggest-rest',
            text: 'Suggest she rests and tries again in an hour.',
            result: 'She rests, but the baby is still crying. You missed a chance to teach.',
            impact: { academic: -5, social: -5 }
          }
        ]
      }
    ]
  },
  {
    id: 'community-health',
    title: 'Rural Village Visit',
    category: 'academic',
    steps: [
      {
        id: 'start',
        title: 'Vaccination Camp',
        description: 'You are in a small village to give vaccines. Many parents are afraid of the needles.',
        choices: [
          {
            id: 'explain-benefits',
            text: 'Gather the parents and explain how vaccines keep kids safe.',
            result: 'They listen and feel more comfortable. Most kids get the vaccine.',
            impact: { academic: 10, social: 20 },
            nextStepId: 'hygiene-check'
          },
          {
            id: 'work-fast',
            text: 'Just start giving vaccines to those who are waiting.',
            result: 'You finish fast, but many scared parents leave without vaccines.',
            impact: { academic: 5, social: -10 },
            nextStepId: 'hygiene-check'
          }
        ]
      },
      {
        id: 'hygiene-check',
        title: 'Checking Water Safety',
        description: 'You notice the village water well looks dirty. You suspect it made a child sick.',
        choices: [
          {
            id: 'teach-boiling',
            text: 'Show the families how to boil water to kill germs.',
            result: 'They learn a simple way to stay healthy. Diarrhea cases go down.',
            impact: { academic: 15, social: 10 }
          },
          {
            id: 'report-leader',
            text: 'Talk to the village leader about cleaning the well.',
            result: 'He says he will try, but nothing changes for a long time.',
            impact: { social: 5, stress: 5 }
          }
        ]
      }
    ]
  },
  {
    id: 'pediatrics',
    title: 'Working in the Kids Ward',
    category: 'social',
    steps: [
      {
        id: 'start',
        title: 'The Crying Child',
        description: 'A 5-year-old child needs a blood test. He is crying and holding onto his father.',
        choices: [
          {
            id: 'play-game',
            text: 'Turn it into a game or use a toy to distract him.',
            result: 'He stops crying for a second, and you get the test done quickly.',
            impact: { social: 20, stress: -5 },
            nextStepId: 'nutrition-advice'
          },
          {
            id: 'firm-hold',
            text: 'Ask the father to hold him tight so you can finish fast.',
            result: 'The test is done, but the child is now very afraid of you.',
            impact: { academic: 5, social: -10, stress: 10 },
            nextStepId: 'nutrition-advice'
          }
        ]
      },
      {
        id: 'nutrition-advice',
        title: 'Food for Health',
        description: 'A mother is giving her sick child only sugary biscuits. He needs better food.',
        choices: [
          {
            id: 'recommend-soup',
            text: 'Explain why dal-rice or soup is better for a healing body.',
            result: 'She listens and starts bringing healthy food from home.',
            impact: { academic: 15, social: 10 }
          },
          {
            id: 'give-vitamins',
            text: 'Just give the child vitamins and do not say anything.',
            result: 'The child gets vitamins, but the bad diet continues.',
            impact: { academic: 5, stress: 5 }
          }
        ]
      }
    ]
  }
];
