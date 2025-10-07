import 'dotenv/config';
import { mastra } from '../src/mastra/index';
async function runSample(issue) {
    const agent = mastra.agents.hrEscalationCoordinatorAgent;
    const response = await agent.run([
        { role: 'user', content: issue }
    ]);
    console.log('\nISSUE INPUT:\n', issue);
    console.log('\nAGENT RESPONSE:\n', response.outputText);
}
(async () => {
    await runSample('I overheard threats of violence between two employees and one mentioned bringing a weapon.');
    await runSample('I need clarification about how many vacation days I carry over.');
    await runSample('We are planning to terminate an employee for repeated misconduct and need guidance.');
})();
//# sourceMappingURL=sample-escalation.js.map