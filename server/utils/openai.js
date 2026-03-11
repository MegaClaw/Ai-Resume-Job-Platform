const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite' });

const parseResumeWithAI = async (rawText) => {
  const prompt = `You are an expert resume parser. Extract structured data from this resume text.
Return ONLY valid JSON, no markdown or extra text.

Resume:
${rawText}

Return this JSON structure:
{
  "name": "full name",
  "email": "email address",
  "phone": "phone number",
  "summary": "professional summary or objective",
  "skills": ["skill1", "skill2"],
  "experience": [
    { "company": "...", "role": "...", "duration": "...", "description": "..." }
  ],
  "education": [
    { "institution": "...", "degree": "...", "year": "..." }
  ],
  "totalExperienceYears": 2
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
};

const matchResumeToJob = async (resumeText, jobDescription, jobTitle = '') => {
  const prompt = `You are an expert ATS (Applicant Tracking System) and career coach.
Analyze this resume against the job description and return ONLY valid JSON, no markdown.

RESUME:
${resumeText}

JOB TITLE: ${jobTitle}
JOB DESCRIPTION:
${jobDescription}

Return this exact JSON:
{
  "overallScore": <0-100>,
  "verdict": "<Strong Match|Good Match|Partial Match|Weak Match>",
  "summary": "<2-3 sentence analysis>",
  "categoryScores": {
    "technicalSkills": <0-100>,
    "experience": <0-100>,
    "education": <0-100>,
    "softSkills": <0-100>,
    "keywords": <0-100>
  },
  "matchedSkills": ["skill1"],
  "missingSkills": ["skill1"],
  "extraSkills": ["skill1"],
  "strengths": ["strength1", "strength2", "strength3"],
  "gaps": ["gap1", "gap2"],
  "suggestions": [
    { "type": "add", "text": "..." },
    { "type": "improve", "text": "..." },
    { "type": "highlight", "text": "..." }
  ],
  "atsScore": <0-100>,
  "keywordDensity": <0-100>,
  "experienceYears": "<e.g. 2 years>",
  "seniorityMatch": "<Junior|Mid|Senior|Lead>"
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
};

module.exports = { parseResumeWithAI, matchResumeToJob };