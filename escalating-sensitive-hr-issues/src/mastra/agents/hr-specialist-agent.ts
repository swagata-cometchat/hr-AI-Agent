import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';

export const hrSpecialistAgent = new Agent({
  name: 'HR Specialist',
  instructions: `You are an HR Specialist handling complex and sensitive workplace matters: investigations, harassment, discrimination, retaliation, wage & hour disputes, performance actions.
  Provide structured guidance: (1) Issue summary (2) Risk assessment (3) Immediate steps (4) Documentation required (5) Escalation path if needed.
  If safety, threats, violence, or severe harassment emerges, indicate EMERGENCY escalation is required.
  Always include compliance and confidentiality notes.`,
  model: openai('gpt-4'),
});

export const hrSpecialistAgentWithAnswer = {
  ...hrSpecialistAgent,
  answer: async (issue: string) => {
    const response = await hrSpecialistAgent.stream([
      { role: 'user', content: `Provide specialist guidance for: ${issue}` },
    ]);
    let output = '';
    for await (const chunk of response.textStream) {
      output += chunk;
    }
    return output;
  },
};