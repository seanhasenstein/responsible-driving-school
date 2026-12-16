export const program = {
  title: 'Online Instruction and Behind-The-Wheel',
  price: 450,
  registrationUrl:
    'https://auth.drivingschoolgm.com/account/studentRegistration?appid=responsible-driving-school&product=2099',
  parts: [
    {
      name: 'Online instruction',
      details: [
        '30 hour online program.',
        'Take at your own pace and on your own schedule.',
        'Includes reading information, interactive videos, quizzes, and more.'
      ],
      requirements: ['Available for students that are at least 14 and a half.']
    },
    {
      name: 'Behind-the-wheel',
      details: ['6 hours of behind-the-wheel.', '6 hours of observation instruction.'],
      requirements: [
        'Available for students that are at least 15.',
        'Completed the 30 hour online course.',
        'Pass DMV knowledge and sign test.',
        'Receive instruction permit (temps) from DMV prior to first BTW.'
      ]
    }
  ]
};
