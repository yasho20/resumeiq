import * as pdfjsLib from 'pdfjs-dist'
import mammoth from 'mammoth'

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString()

export async function extractText(file) {
  const ext = file.name.split('.').pop().toLowerCase()

  if (ext === 'txt') {
    return await file.text()
  }

  if (ext === 'pdf') {
    const arrayBuffer = await file.arrayBuffer()

    const pdf = await pdfjsLib.getDocument({
      data: arrayBuffer,
    }).promise

    let text = ''

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const content = await page.getTextContent()

      text += content.items.map((item) => item.str).join(' ') + '\n'
    }

    return text
  }

  if (ext === 'docx') {
    const arrayBuffer = await file.arrayBuffer()

    const result = await mammoth.extractRawText({
      arrayBuffer,
    })

    return result.value
  }

  throw new Error('Unsupported file type. Please upload PDF, DOCX, or TXT.')
}

export async function analyzeResume(text) {
  const lower = text.toLowerCase()

  const skills = [
    'python',
    'sql',
    'excel',
    'power bi',
    'tableau',
    'html',
    'css',
    'javascript',
    'react',
    'machine learning',
    'data analysis',
    'data visualization',
    'communication',
    'git',
    'github',
    'java',
    'c',
    'c++',
    'node',
    'mongodb',
    'mysql',
  ]

  const foundSkills = skills.filter((skill) => lower.includes(skill))

  const missingSkills = skills
    .filter((skill) => !lower.includes(skill))
    .slice(0, 6)

  const hasEducation =
    lower.includes('education') ||
    lower.includes('degree') ||
    lower.includes('bca') ||
    lower.includes('university') ||
    lower.includes('college')

  const hasExperience =
    lower.includes('experience') ||
    lower.includes('internship') ||
    lower.includes('project') ||
    lower.includes('work')

  const hasSkills =
    lower.includes('skills') ||
    foundSkills.length > 0

  const hasAchievements =
    lower.includes('achievement') ||
    lower.includes('certification') ||
    lower.includes('award') ||
    lower.includes('completed')

  const atsScore =
    45 +
    Math.min(foundSkills.length * 4, 25) +
    (hasEducation ? 8 : 0) +
    (hasExperience ? 10 : 0) +
    (hasAchievements ? 7 : 0)

  const finalScore = Math.min(atsScore, 95)

  return {
    candidate: {
      name: extractName(text),
      title: guessTitle(foundSkills),
    },

    atsScore: finalScore,

    atsBreakdown: {
      keywords: Math.min(50 + foundSkills.length * 5, 95),
      formatting: 82,
      readability: 78,
      impact: hasAchievements ? 75 : 55,
    },

    sections: {
      experience: hasExperience ? 78 : 45,
      skills: hasSkills ? 80 : 45,
      education: hasEducation ? 88 : 50,
      achievements: hasAchievements ? 76 : 48,
    },

    strongSkills:
      foundSkills.length > 0
        ? foundSkills.slice(0, 5)
        : ['Communication', 'Learning Ability'],

    missingSkills:
      missingSkills.length > 0
        ? missingSkills
        : ['Project Metrics', 'GitHub', 'LinkedIn', 'Certifications'],

    careerPaths: [
      {
        title: 'Data Analyst',
        match:
          foundSkills.includes('sql') ||
          foundSkills.includes('excel') ||
          foundSkills.includes('power bi')
            ? 86
            : 68,
        salary: '₹3L–₹8L/yr',
        growth: 'High',
      },
      {
        title: 'Business Analyst',
        match: 78,
        salary: '₹4L–₹9L/yr',
        growth: 'High',
      },
      {
        title: 'Frontend Developer',
        match:
          foundSkills.includes('html') ||
          foundSkills.includes('css') ||
          foundSkills.includes('react') ||
          foundSkills.includes('javascript')
            ? 82
            : 60,
        salary: '₹3L–₹7L/yr',
        growth: 'Medium',
      },
      {
        title: 'ML Intern',
        match:
          foundSkills.includes('machine learning') ||
          foundSkills.includes('python')
            ? 80
            : 58,
        salary: '₹2L–₹6L/yr',
        growth: 'High',
      },
    ],

    quickWins: [
      'Add measurable achievements using numbers, percentages, or project outcomes.',
      'Add keywords from the job description such as SQL, Python, Power BI, React, or Machine Learning.',
      'Keep section headings simple: Education, Skills, Projects, Experience, Certifications.',
    ],

    atsFeedback:
      'Your resume has a readable structure, but it can improve by adding stronger keywords and measurable achievements. Add project results and role-specific skills to increase ATS compatibility.',
  }
}

function extractName(text) {
  const cleaned = text
    .replace(/%PDF-\d\.\d/g, '')
    .replace(/\(cid:\d+\)/g, '')
    .replace(/[^\x20-\x7E\n]/g, '')
    .trim()

  const lines = cleaned
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const badWords = [
    'resume',
    'curriculum vitae',
    'profile',
    'email',
    'phone',
    'mobile',
    'linkedin',
    'github',
    'education',
    'skills',
    'projects',
    'experience',
    'internship',
    'certification',
    'objective',
    'summary',
  ]

  for (const line of lines.slice(0, 12)) {
    const lowerLine = line.toLowerCase()

    if (badWords.some((word) => lowerLine.includes(word))) {
      continue
    }

    if (
      line.length >= 3 &&
      line.length <= 45 &&
      /^[A-Za-z\s.]+$/.test(line)
    ) {
      return line
    }
  }

  return 'Candidate'
}

function guessTitle(skills) {
  if (
    skills.includes('power bi') ||
    skills.includes('sql') ||
    skills.includes('excel') ||
    skills.includes('data analysis')
  ) {
    return 'Data Analyst'
  }

  if (
    skills.includes('react') ||
    skills.includes('javascript') ||
    skills.includes('html') ||
    skills.includes('css')
  ) {
    return 'Frontend Developer'
  }

  if (
    skills.includes('machine learning') ||
    skills.includes('python')
  ) {
    return 'Data Science Student'
  }

  return 'Student / Job Seeker'
}