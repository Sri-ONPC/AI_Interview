import { companies, gdPersonalities } from './companyData';

export function generateQuestion(round, config, questionNumber) {
  const companyData = companies[config.company];
  let question = "";
  let proctorFeedback = "";

  if (round === 'Technical') {
    const questions = companyData.technical;
    question = questions[(questionNumber - 1) % questions.length];
    proctorFeedback = "📹 Maintain eye contact, sit straight, speak clearly";
  } else if (round === 'GD') {
    const topic = companyData.gd[(questionNumber - 1) % companyData.gd.length];
    question = `Group Discussion Topic: ${topic}\n\nParticipants:\n- You (Candidate)\n${gdPersonalities.map(p => `- ${p.name}: ${p.role}`).join('\n')}\n\nPresent your viewpoint (150-200 words)`;
    proctorFeedback = "📹 Show confidence, don't dominate, listen actively";
  } else if (round === 'CompanyTour') {
    const tourData = companyData.tour;
    const tourQuestion = tourData.questions[(questionNumber - 1) % tourData.questions.length];
    question = `Company Tour Q&A:\n\n${tourData.description}\n\nQuestion: ${tourQuestion}`;
    proctorFeedback = "📹 Show enthusiasm about the company";
  } else if (round === 'HR') {
    const questions = companyData.hr;
    question = questions[(questionNumber - 1) % questions.length];
    proctorFeedback = "📹 Be authentic, show passion, smile naturally";
  }

  return { round, question, proctor_feedback: proctorFeedback };
}

export function evaluateAnswer(answer, question, round, eyeContact = 100, facialFeedback = []) {
  const wordCount = answer.trim().split(/\s+/).filter(w => w).length;
  const hasFillers = /\b(um|uh|like|you know|basically|actually)\b/gi.test(answer);
  const tooShort = wordCount < 30;
  const tooRobotic = /\b(furthermore|moreover|in conclusion|thus|hence|therefore)\b/gi.test(answer) && wordCount > 80;

  let score = 70;
  let strengths = [];
  let weaknesses = [];
  let cameraFeedback = "";

  if (tooShort) {
    score -= 35;
    weaknesses.push("Answer too brief. Add more details and examples");
  } else if (wordCount >= 50 && wordCount <= 200) {
    score += 15;
    strengths.push("Perfect answer length");
  }

  if (hasFillers) {
    score -= 20;
    weaknesses.push("Avoid filler words - shows nervousness");
    cameraFeedback = "⚠️ Nervousness detected through speech patterns";
  } else {
    strengths.push("Confident delivery without filler words");
  }

  if (tooRobotic) {
    score -= 25;
    weaknesses.push("Answer sounds AI-generated. Be more natural and conversational");
    cameraFeedback = "⚠️ Response pattern seems unnatural";
  }

  if (eyeContact < 70) {
    score -= 15;
    weaknesses.push("Maintain better eye contact with camera");
    cameraFeedback = "⚠️ Low eye contact detected. Look at the camera more often";
  } else if (eyeContact >= 85) {
    score += 10;
    strengths.push("Excellent eye contact maintained");
  }

  const nervousFeedback = facialFeedback.filter(f => ['nervous', 'worried', 'stressed'].includes(f.emotion));
  if (nervousFeedback.length > 2) {
    score -= 15;
    weaknesses.push("You appeared nervous. Practice staying calm under pressure");
    cameraFeedback = "⚠️ Facial expressions showed nervousness. Try to stay calm and composed";
  }

  if (round === 'Technical' && /\b(example|project|experience|implemented|built|designed)\b/i.test(answer)) {
    score += 15;
    strengths.push("Provided real examples from experience - excellent!");
  }

  if (round === 'HR' && /\b(passion|excited|motivated|growth|learn|contribute)\b/i.test(answer)) {
    score += 10;
    strengths.push("Showed genuine enthusiasm and motivation");
  }

  if (round === 'GD' && /\b(agree|disagree|perspective|however|opinion|viewpoint)\b/i.test(answer)) {
    score += 10;
    strengths.push("Engaged with different viewpoints effectively");
  }

  if (round === 'CompanyTour' && answer.length > 40) {
    score += 10;
    strengths.push("Shows genuine interest in company culture");
  }

  score = Math.max(0, Math.min(100, score));
  const isPass = score >= 70;

  const proVersionAnswer = generateProAnswer(question.question, round);

  return {
    round,
    question: question.question,
    proctor_feedback: cameraFeedback || "✅ Good posture and confidence observed. Eye contact maintained well.",
    evaluation: {
      score,
      is_pass: isPass,
      strengths: strengths.length > 0 ? strengths : ["Attempted the question"],
      weaknesses: weaknesses.length > 0 ? weaknesses : ["Could improve with more practice"],
      pro_version_answer: proVersionAnswer
    },
    next_step: isPass ? 'move_to_next' : 'retake_available'
  };
}

function generateProAnswer(question, round) {
  if (round === 'Technical') {
    return "To impress the interviewer: (1) Start with a clear, concise explanation of the concept, (2) Share a specific project example: 'In my previous role at [Company], I implemented...', (3) Explain your technical approach and the technologies you used, (4) Mention the measurable impact: 'This improved performance by 40%', (5) Show you understand trade-offs and alternatives. Maintain eye contact and speak with confidence.";
  } else if (round === 'GD') {
    return "To stand out in group discussions: (1) State your position clearly and confidently, (2) Acknowledge others' viewpoints: 'I understand the concern about...', (3) Support your argument with facts, data, or real-world examples, (4) Be respectful and collaborative: 'Building on what [Name] said...', (5) Invite others to share: 'I'd love to hear other perspectives'. Show you're a team player who can lead and listen.";
  } else if (round === 'CompanyTour') {
    return "To show genuine interest: (1) Reference specific company initiatives you've researched: 'I'm impressed by [Company]'s recent work on...', (2) Connect company values to your personal goals: 'Your focus on [value] aligns with my passion for...', (3) Ask thoughtful questions about culture and growth opportunities, (4) Show enthusiasm through your tone and body language, (5) Mention how you can contribute to the company's mission.";
  } else {
    return "To ace HR questions: (1) Be authentic and tell personal stories, not generic answers, (2) Use the STAR method (Situation, Task, Action, Result) for behavioral questions, (3) Connect your experiences to the company's values and role requirements, (4) Show self-awareness about strengths and areas for growth, (5) Express genuine excitement about the opportunity and company. Smile naturally, maintain eye contact, and let your personality shine through.";
  }
}
