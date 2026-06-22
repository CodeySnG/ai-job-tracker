import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function analyzeJobDescription(jobDescription: string, resumeText: string) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // Using 3.5-turbo for speed and cost-effectiveness in this demo
      messages: [
        {
          role: "system",
          content: "You are an expert career coach and technical recruiter. Analyze the provided job description against the provided resume text. Return a JSON object with two keys: 'matchScore' (an integer from 0 to 100 representing how well the resume matches the job requirements) and 'aiNotes' (a concise, 2-3 sentence summary of key strengths and areas for improvement, plus a brief draft opening for a cover letter)."
        },
        {
          role: "user",
          content: `Job Description:\n${jobDescription}\n\nResume Text:\n${resumeText}`
        }
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error("Empty response from OpenAI");
    
    return JSON.parse(content);
  } catch (error) {
    console.error("Error analyzing job description:", error);
    throw new Error("Failed to analyze job description. Please check your OpenAI API key.");
  }
}