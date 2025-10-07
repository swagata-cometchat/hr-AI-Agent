import { Mastra } from '@mastra/core';
import { PinoLogger } from '@mastra/loggers';
import { hrEscalationCoordinatorAgent } from './agents/hr-escalation-coordinator-agent';

export const mastra = new Mastra({
  agents: { hrEscalationCoordinatorAgent },
  logger: new PinoLogger({ name: 'Escalating-Sensitive-HR-Issues', level: 'info' }),
});