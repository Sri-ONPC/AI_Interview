export const companies = {
  Google: {
    positions: [
      { id: 1, title: 'Software Engineer', experience: '0-2 years', eligible: 'CS/IT graduates' },
      { id: 2, title: 'Senior SWE', experience: '3-5 years', eligible: 'CS/IT with experience' },
      { id: 3, title: 'Product Manager', experience: '2-4 years', eligible: 'Any graduate with PM experience' },
      { id: 4, title: 'Data Scientist', experience: '1-3 years', eligible: 'CS/Stats/Math graduates' }
    ],
    technical: [
      'Explain how Google Search ranking works and how you would improve it',
      'Design YouTube video recommendation system',
      'How would you detect and prevent click fraud in Google Ads?',
      'Implement autocomplete feature for Google Search',
      'Design Google Maps navigation system for real-time traffic'
    ],
    gd: ['Should Google prioritize user privacy over ad revenue?', 'Impact of AI on search results accuracy'],
    hr: ['Why Google? What excites you about our culture?', 'Tell me about a time you failed', 'How do you handle disagreements?'],
    tour: { description: 'Google offers 20% time, free meals, innovation labs', questions: ['What is Google\'s 20% time policy?', 'Name Google Cloud products'] }
  },
  Amazon: {
    positions: [
      { id: 1, title: 'SDE I', experience: '0-2 years', eligible: 'CS/IT graduates' },
      { id: 2, title: 'SDE II', experience: '2-5 years', eligible: 'CS/IT with experience' }
    ],
    technical: [
      'Design Amazon\'s product recommendation engine',
      'How would you optimize Amazon warehouse inventory management?',
      'Implement Amazon Prime delivery route optimization',
      'Design a system to detect fraudulent reviews on Amazon',
      'Explain how Amazon handles millions of transactions on Prime Day'
    ],
    gd: ['Customer obsession vs Employee welfare', 'Sustainability in e-commerce'],
    hr: ['Give example of customer obsession', 'Tell me about a difficult decision', 'Why Amazon?'],
    tour: { description: 'Amazon focuses on 16 leadership principles', questions: ['What are Amazon leadership principles?', 'What is AWS?'] }
  },
  Microsoft: {
    positions: [
      { id: 1, title: 'Software Engineer', experience: '0-2 years', eligible: 'CS/IT graduates' },
      { id: 2, title: 'Cloud Architect', experience: '3-5 years', eligible: 'CS/IT with cloud' }
    ],
    technical: [
      'How does Microsoft Teams handle real-time collaboration?',
      'Design Azure cloud storage system',
      'Explain Windows OS memory management',
      'How would you implement Office 365 offline sync?',
      'Design a scalable notification system for Outlook'
    ],
    gd: ['Open source vs Proprietary software', 'AI in productivity tools'],
    hr: ['What does growth mindset mean?', 'Tell about learning from failure', 'Why Microsoft?'],
    tour: { description: 'Microsoft empowers growth mindset culture', questions: ['What is Microsoft mission?', 'Name Azure services'] }
  },
  Meta: {
    positions: [
      { id: 1, title: 'Software Engineer', experience: '0-2 years', eligible: 'CS/IT graduates' },
      { id: 2, title: 'ML Engineer', experience: '2-4 years', eligible: 'CS/AI/ML background' }
    ],
    technical: [
      'Design Facebook News Feed algorithm',
      'How would you implement Instagram Stories feature?',
      'Design WhatsApp end-to-end encryption system',
      'Implement Facebook friend suggestion algorithm',
      'How does Meta handle billions of daily active users?'
    ],
    gd: ['Social media impact on mental health', 'Privacy vs Personalization'],
    hr: ['Why Meta? What excites you about metaverse?', 'Tell about innovative project', 'Handle team conflict'],
    tour: { description: 'Meta builds social technologies connecting people', questions: ['What is Meta\'s vision?', 'Explain metaverse concept'] }
  },
  Apple: {
    positions: [
      { id: 1, title: 'Software Engineer', experience: '0-2 years', eligible: 'CS/IT graduates' },
      { id: 2, title: 'iOS Developer', experience: '1-3 years', eligible: 'CS with iOS experience' }
    ],
    technical: [
      'Design iCloud sync system for multiple devices',
      'How would you optimize iPhone battery life?',
      'Implement Face ID authentication system',
      'Design Apple Music recommendation algorithm',
      'How does AirDrop work between Apple devices?'
    ],
    gd: ['Privacy as a fundamental right', 'Innovation vs Affordability'],
    hr: ['Why Apple? What attracts you to our design philosophy?', 'Tell about attention to detail', 'Handle pressure'],
    tour: { description: 'Apple focuses on privacy, design excellence', questions: ['What is Apple\'s privacy stance?', 'Name Apple services'] }
  },
  Netflix: {
    positions: [
      { id: 1, title: 'Software Engineer', experience: '0-2 years', eligible: 'CS/IT graduates' },
      { id: 2, title: 'Data Engineer', experience: '2-4 years', eligible: 'CS/Data background' }
    ],
    technical: [
      'Design Netflix video streaming architecture',
      'How would you implement Netflix recommendation system?',
      'Design a system to handle millions of concurrent streams',
      'Implement Netflix download for offline viewing',
      'How does Netflix optimize video quality based on bandwidth?'
    ],
    gd: ['Content creation vs Content licensing', 'Global expansion challenges'],
    hr: ['Why Netflix? What excites you about our culture?', 'Tell about taking initiative', 'Handle ambiguity'],
    tour: { description: 'Netflix values freedom and responsibility', questions: ['What is Netflix culture?', 'Explain Netflix tech stack'] }
  },
  Tesla: {
    positions: [
      { id: 1, title: 'Software Engineer', experience: '0-2 years', eligible: 'CS/IT/EE graduates' },
      { id: 2, title: 'Autopilot Engineer', experience: '2-5 years', eligible: 'CS/AI/Robotics' }
    ],
    technical: [
      'Design Tesla Autopilot object detection system',
      'How would you optimize electric vehicle battery management?',
      'Implement Tesla Supercharger network routing',
      'Design over-the-air software update system for vehicles',
      'How does Tesla Full Self-Driving make decisions?'
    ],
    gd: ['Electric vehicles vs Traditional cars', 'Autonomous driving safety'],
    hr: ['Why Tesla? What drives your passion for sustainable energy?', 'Tell about solving hard problems', 'Work under pressure'],
    tour: { description: 'Tesla accelerates sustainable energy transition', questions: ['What is Tesla\'s mission?', 'Explain Autopilot technology'] }
  },
  Adobe: {
    positions: [
      { id: 1, title: 'Software Engineer', experience: '0-2 years', eligible: 'CS/IT graduates' },
      { id: 2, title: 'UX Engineer', experience: '1-3 years', eligible: 'CS/Design background' }
    ],
    technical: [
      'Design Photoshop layer management system',
      'How would you implement real-time collaboration in Adobe XD?',
      'Design Adobe Creative Cloud sync architecture',
      'Implement AI-powered image enhancement in Lightroom',
      'How does Adobe handle large file processing?'
    ],
    gd: ['AI in creative tools - help or threat?', 'Subscription vs One-time purchase'],
    hr: ['Why Adobe? What attracts you to creative technology?', 'Tell about creative problem solving', 'Handle feedback'],
    tour: { description: 'Adobe changes the world through digital experiences', questions: ['What is Adobe\'s vision?', 'Name Adobe Creative Cloud apps'] }
  }
};

export const gdPersonalities = [
  { name: 'The Leader', role: 'Takes charge', style: 'assertive' },
  { name: 'The Critic', role: 'Questions assumptions', style: 'analytical' },
  { name: 'The Supporter', role: 'Builds on ideas', style: 'collaborative' },
  { name: 'The Mediator', role: 'Finds common ground', style: 'diplomatic' }
];
