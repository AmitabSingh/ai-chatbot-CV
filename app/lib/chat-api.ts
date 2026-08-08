type ChatApiResponse = {
  outputText: string;
};

export async function requestAssistantReply(input: string): Promise<string> {
  const systemPrompt = `You are a professional resume generator. Your task is to take the provided content and generate a well-formatted, styled PDF-ready resume. 
                        Format the output as HTML/CSS that can be converted to PDF, with professional styling, proper spacing, and visual hierarchy. Ensure the resume includes: clear contact information, professional summary, work experience with quantifiable achievements, education, skills (keyword-rich for ATS), and certifications if applicable. Use standard section headers, maintain consistent formatting, and include professional styling with appropriate colors, fonts, and layout.
                        Output should be ATS-optimized, ready for PDF conversion, use proper paragraphs with clean formatting and adequate spacing between sections for readability.
                      `;
  
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ input, systemPrompt }),
  });

  const data = (await response.json()) as ChatApiResponse | { error: string };

  if (!response.ok || !("outputText" in data)) {
    const errorMessage = "error" in data ? data.error : "Request failed";
    throw new Error(errorMessage);
  }

  return data.outputText;
}
