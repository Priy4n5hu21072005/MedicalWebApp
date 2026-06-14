/**
 * Rule-Based AI Engine
 *
 * This module simulates AI analysis of patient health concerns.
 * It uses keyword matching to determine:
 *   1. Priority Level (High / Medium / Low)
 *   2. AI Summary (concise professional summary)
 *   3. Suggested Category (maps to one of 5 health concern types)
 *
 * IMPORTANT: This does NOT provide medical diagnosis.
 * It only summarizes and categorizes for NGO coordination purposes.
 *
 * Architecture Note:
 * This module is designed as a drop-in replacement target.
 * To integrate OpenAI later, simply swap the function implementations
 * without changing the exported interface.
 */

// --- Keyword dictionaries for classification ---

const HIGH_PRIORITY_KEYWORDS = [
  "emergency", "severe", "critical", "unconscious", "bleeding",
  "chest pain", "heart attack", "stroke", "accident", "trauma",
  "breathing difficulty", "suffocation", "poisoning", "seizure",
  "collapse", "unresponsive", "ambulance", "urgent", "dying",
  "suicide", "overdose", "burn", "fracture",
];

const MEDIUM_PRIORITY_KEYWORDS = [
  "fever", "headache", "weakness", "pain", "infection", "cough",
  "vomiting", "diarrhea", "nausea", "swelling", "rash", "allergy",
  "dizziness", "fatigue", "insomnia", "unable to visit", "three days",
  "several days", "worsening", "persistent", "recurring",
];

const LOW_PRIORITY_KEYWORDS = [
  "consultation", "checkup", "check-up", "advice", "routine",
  "mild", "follow-up", "follow up", "general", "wellness",
  "vaccination", "vaccine", "supplement", "diet", "exercise",
  "prescription", "refill", "information", "question",
];

// Category mapping: keyword groups → health concern categories
const CATEGORY_KEYWORDS = {
  "Mental Health Support": [
    "mental", "anxiety", "depression", "stress", "panic",
    "suicide", "counseling", "therapy", "emotional", "trauma",
    "lonely", "loneliness", "overwhelmed", "sleep disorder",
    "insomnia", "bipolar", "schizophrenia", "ptsd",
  ],
  "Elderly Care": [
    "elderly", "senior", "old age", "aging", "dementia",
    "alzheimer", "arthritis", "mobility", "wheelchair",
    "caregiver", "assisted living", "geriatric", "parkinson",
  ],
  "Child Health": [
    "child", "baby", "infant", "toddler", "pediatric",
    "newborn", "vaccination", "growth", "developmental",
    "kids", "children", "adolescent", "teenager",
  ],
  "Emergency Assistance": [
    "emergency", "ambulance", "accident", "bleeding",
    "unconscious", "heart attack", "stroke", "trauma",
    "critical", "life-threatening", "severe injury", "poisoning",
  ],
};

// Common symptom keywords for summary extraction
const SYMPTOM_KEYWORDS = [
  "fever", "headache", "weakness", "pain", "cough", "cold",
  "nausea", "vomiting", "diarrhea", "fatigue", "dizziness",
  "swelling", "rash", "allergy", "bleeding", "shortness of breath",
  "chest pain", "insomnia", "anxiety", "depression", "infection",
  "sore throat", "body ache", "joint pain", "back pain",
  "stomach ache", "loss of appetite", "weight loss",
];

/**
 * Determines the priority level based on keyword analysis.
 *
 * Scans the patient's message for keywords from each priority tier.
 * If multiple tiers match, the highest priority wins.
 *
 * @param {string} message - The patient's detailed health concern
 * @returns {string} "High" | "Medium" | "Low"
 */
function generatePriority(message) {
  const lowerMessage = message.toLowerCase();

  // Check high-priority keywords first (most urgent)
  const hasHighPriority = HIGH_PRIORITY_KEYWORDS.some((keyword) =>
    lowerMessage.includes(keyword)
  );
  if (hasHighPriority) return "High";

  // Check medium-priority keywords
  const hasMediumPriority = MEDIUM_PRIORITY_KEYWORDS.some((keyword) =>
    lowerMessage.includes(keyword)
  );
  if (hasMediumPriority) return "Medium";

  // Check if it's clearly low priority
  const hasLowPriority = LOW_PRIORITY_KEYWORDS.some((keyword) =>
    lowerMessage.includes(keyword)
  );
  if (hasLowPriority) return "Low";

  // Default to medium if no clear match
  return "Medium";
}

/**
 * Generates a professional summary of the patient's concern.
 *
 * Extracts recognized symptoms from the message, then constructs
 * a concise clinical-style summary. Does NOT diagnose — only summarizes.
 *
 * @param {string} message - The patient's detailed health concern
 * @param {string} name - The patient's name
 * @returns {string} A professional summary string
 */
function generateSummary(message, name) {
  const lowerMessage = message.toLowerCase();

  // Extract symptoms mentioned in the message
  const detectedSymptoms = SYMPTOM_KEYWORDS.filter((symptom) =>
    lowerMessage.includes(symptom)
  );

  // Look for duration mentions (e.g., "three days", "2 weeks")
  const durationPattern = /(\d+|one|two|three|four|five|six|seven|several|few|many)\s*(days?|weeks?|months?|hours?)/i;
  const durationMatch = message.match(durationPattern);
  const durationText = durationMatch ? ` lasting ${durationMatch[0]}` : "";

  // Build the summary based on what we found
  if (detectedSymptoms.length > 0) {
    const symptomList = detectedSymptoms.join(", ");
    return `Patient ${name} reports ${symptomList}${durationText}. Medical follow-up may be required.`;
  }

  // Fallback: if no specific symptoms detected, provide a general summary
  const truncatedMessage =
    message.length > 80 ? message.substring(0, 80) + "..." : message;
  return `Patient ${name} has submitted a health concern: "${truncatedMessage}". Review and follow-up recommended.`;
}

/**
 * Suggests the most appropriate health concern category.
 *
 * Scores each category by counting keyword matches in the message.
 * The category with the highest score wins. Falls back to
 * "General Consultation" if no strong match is found.
 *
 * @param {string} message - The patient's detailed health concern
 * @returns {string} One of the 5 health concern categories
 */
function suggestCategory(message) {
  const lowerMessage = message.toLowerCase();
  let bestCategory = "General Consultation";
  let highestScore = 0;

  // Score each category by counting keyword matches
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    const score = keywords.reduce((total, keyword) => {
      return total + (lowerMessage.includes(keyword) ? 1 : 0);
    }, 0);

    if (score > highestScore) {
      highestScore = score;
      bestCategory = category;
    }
  }

  return bestCategory;
}

/**
 * Main analysis function — runs all three AI components.
 *
 * @param {string} message - The patient's health concern message
 * @param {string} name - The patient's full name
 * @returns {{ priority: string, summary: string, category: string }}
 */
function analyzeHealthConcern(message, name) {
  return {
    priority: generatePriority(message),
    summary: generateSummary(message, name),
    category: suggestCategory(message),
  };
}

module.exports = { analyzeHealthConcern };
