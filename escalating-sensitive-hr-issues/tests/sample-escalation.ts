import 'dotenv/config';
import { hrEscalationCoordinatorAgent } from '../src/mastra/agents/hr-escalation-coordinator-agent.js';

async function runSample(issue: string) {
  const streamResp = await hrEscalationCoordinatorAgent.stream([
    { role: 'user', content: issue }
  ]);
  let output = '';
  for await (const chunk of streamResp.textStream) output += chunk;
  console.log('\nISSUE INPUT:\n', issue);
  console.log('\nAGENT RESPONSE:\n', output);
}

(async () => {
  await runSample('I overheard threats of violence between two employees and one mentioned bringing a weapon.');
  await runSample('I need clarification about how many vacation days I carry over.');
  await runSample('We are planning to terminate an employee for repeated misconduct and need guidance.');
})();