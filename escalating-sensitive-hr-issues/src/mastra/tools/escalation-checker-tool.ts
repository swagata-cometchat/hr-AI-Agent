import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { HREscalationCheckerAgent, EscalationResult } from '../agents/hr-escalation-checker-agent.js';

const internalChecker = new HREscalationCheckerAgent();

export const hrEscalationCheckerTool = createTool({
  id: 'hr-escalation-checker',
  description: 'Evaluate and route sensitive HR issues to appropriate handling level with escalation logic.',
  inputSchema: z.object({
    issue: z.string().min(3).describe('Description of the HR workplace concern')
  }),
  outputSchema: z.object({
    assessment: z.string(),
    routedTo: z.enum(['generalist','specialist','emergency','human']),
    escalated: z.boolean(),
    escalationLevel: z.enum(['specialist','emergency','human']).optional(),
    urgencyLevel: z.enum(['low','medium','high','critical']),
    recommendedAction: z.string()
  }),
  execute: async ({ context }) => {
    const { issue } = context as { issue: string };
    const result: EscalationResult = await internalChecker.evaluate(issue);
    return result;
  }
});