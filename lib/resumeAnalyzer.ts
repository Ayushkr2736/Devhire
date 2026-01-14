export type ResumeAnalysis = {
  atsScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
};

const DEFAULT_KEYWORDS = [
  'react',
  'next.js',
  'typescript',
  'javascript',
  'node',
  'express',
  'mongodb',
  'sql',
  'git',
  'github',
  'api',
  'rest',
  'frontend',
  'backend',
  'full stack',
  'ui',
  'ux',
  'performance',
  'testing',
  'deployment',
];

function normalize(text: string) {
  return (text || '')
    .toLowerCase()
    .replace(/[\u2018\u2019\u201c\u201d]/g, "'")
    .replace(/[\W_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function keywordVariants(k: string) {
  const v = [k.toLowerCase()];
  if (k === 'next.js') v.push('nextjs', 'next');
  if (k === 'full stack') v.push('full-stack', 'fullstack');
  if (k === 'ui') v.push('user interface');
  if (k === 'ux') v.push('user experience');
  return Array.from(new Set(v));
}

export function analyzeText(resumeText: string, jobDescriptionText?: string): ResumeAnalysis {
  const resume = normalize(resumeText);
  const jd = normalize(jobDescriptionText || '');

  const matched: string[] = [];
  const missing: string[] = [];

  for (const k of DEFAULT_KEYWORDS) {
    const variants = keywordVariants(k);
    const foundInResume = variants.some((vv) => resume.includes(vv));
    const foundInJD = variants.some((vv) => jd.includes(vv));
    if (foundInResume) matched.push(k);
    else if (foundInJD) missing.push(k); // consider JD-only keywords as missing
    else missing.push(k);
  }

  // base score
  const base = Math.round((matched.length / DEFAULT_KEYWORDS.length) * 100);

  // bonuses for sections
  let bonus = 0;
  if (resume.includes('projects')) bonus += 10;
  if (resume.includes('experience')) bonus += 5;
  if (resume.includes('skills')) bonus += 5;

  let atsScore = Math.min(100, base + bonus);

  // Build suggestions
  const suggestions: string[] = [];
  if (matched.length === 0) {
    suggestions.push('Add a clear Skills or Technologies section listing tools and frameworks you used.');
  }

  // suggest top missing keywords from JD first, then defaults
  const topMissing = missing.slice(0, 6);
  if (topMissing.length > 0) {
    suggestions.push(`Consider adding relevant keywords: ${topMissing.join(', ')}.`);
  }

  if (!resume.includes('projects')) suggestions.push('Include a Projects section with 2-3 brief, quantifiable examples.');
  if (!resume.includes('github') && !resume.includes('git')) suggestions.push('Link to your GitHub or portfolio to demonstrate code samples.');
  if (!resume.includes('test') && !resume.includes('testing')) suggestions.push('Add notes about testing, CI, or quality practices if applicable.');

  // limit suggestions 3-6
  const finalSuggestions = suggestions.slice(0, 6);

  return {
    atsScore,
    matchedKeywords: matched,
    missingKeywords: missing,
    suggestions: finalSuggestions,
  };
}

export default analyzeText;
