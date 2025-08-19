import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyCdS3ejOeR6fx5PdtIAT9tiOvcsEhtIlrg';
const genAI = new GoogleGenerativeAI(API_KEY);

export interface BirthDetails {
  name: string;
  date: string;
  time: string;
  place: string;
}

export const generateAstrologyReport = async (birthDetails: BirthDetails): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = `As an expert Vedic astrologer with deep knowledge of Indian astronomical traditions, provide a comprehensive astrology reading for:

Name: ${birthDetails.name}
Birth Date: ${birthDetails.date}
Birth Time: ${birthDetails.time}
Birth Place: ${birthDetails.place}

Please provide a detailed analysis including:

1. **Rashi (Moon Sign) Analysis**: Determine the moon sign and its characteristics
2. **Nakshatra (Birth Star)**: Identify the birth nakshatra and its significance
3. **Planetary Positions**: Analyze key planetary influences at birth
4. **Personality Traits**: Based on Vedic astrology principles
5. **Career & Life Path**: Professional inclinations and life journey
6. **Relationships & Compatibility**: Relationship patterns and compatibility traits
7. **Health & Wellness**: Physical and mental health tendencies
8. **Lucky Elements**: Favorable colors, numbers, gems, and directions
9. **Challenges & Remedies**: Potential challenges and suggested Vedic remedies

Format the response in a spiritual, respectful manner consistent with ancient Vedic wisdom. Use traditional Sanskrit terms where appropriate and explain their meanings. Make it comprehensive yet accessible.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating astrology report:', error);
    throw new Error('Unable to generate astrology report. Please try again.');
  }
};

export const askAstrologyQuestion = async (question: string, birthDetails: BirthDetails): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = `As a learned Vedic astrologer, answer this specific question about ${birthDetails.name}'s astrology in a concise, bullet-point format:

Question: "${question}"

Birth Details:
- Name: ${birthDetails.name}
- Birth Date: ${birthDetails.date}
- Birth Time: ${birthDetails.time}
- Birth Place: ${birthDetails.place}

Please provide a concise answer in bullet points based on Vedic astrology principles. Format your response as:
• Key insight 1
• Key insight 2  
• Key insight 3
• Remedy/Guidance (if applicable)

Keep each point brief (1-2 lines max). Include relevant planetary influences, doshas if applicable, and traditional remedies. Explain Sanskrit terms briefly.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error answering astrology question:', error);
    throw new Error('Unable to get astrology answer. Please try again.');
  }
};