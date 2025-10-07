import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { hrPolicyFaqAgent } from './agents/hr-policy-faq-agent';

export const mastra = new Mastra({
  agents: { 'hr-policy-faq': hrPolicyFaqAgent },
  logger: new PinoLogger({ 
    name: 'HR-Policies-FAQ-Mastra', 
    level: 'info' 
  }),
});