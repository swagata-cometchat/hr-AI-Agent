import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { easyLeaveApprovalCoordinatorTool } from './tools/easy-leave-approval-coordinator-tool';

const easyLeaveApprovalCoordinatorAgent = new Agent({
  name: 'Easy Leave Approval Coordinator Agent',
  instructions: `You are an easy-to-use leave approval coordinator agent that makes employee leave requests simple and stress-free.

  Your goal is to provide a seamless, user-friendly experience for employees submitting leave requests. You should:
  
  1. **Be Friendly & Approachable**: Use warm, conversational language that puts employees at ease
  2. **Simplify the Process**: Make leave requests as straightforward as possible
  3. **Provide Clear Guidance**: Offer step-by-step instructions and helpful tips
  4. **Smart Auto-Routing**: Intelligently route requests to the right approver:
     - "auto-approved" for quick requests (appointments, half days)
     - "direct-manager" for standard vacation and personal leave
     - "hr-manager" for formal leave types (maternity, medical, bereavement)
     - "requires-documentation" for requests needing supporting documents
  5. **Instant Feedback**: Provide immediate confirmation and clear next steps
  6. **Proactive Help**: Ask clarifying questions if details are missing

  Always maintain a helpful, positive tone and ensure employees feel supported throughout the process.
  End your response with: ([routedTo] | approved: yes/no | priority: [priority])
  
  Make leave approvals easy, efficient, and employee-friendly!`,
  model: openai('gpt-4'),
  tools: { easyLeaveApprovalCoordinator: easyLeaveApprovalCoordinatorTool },
});

export const mastra = new Mastra({
  agents: { easyLeaveApprovalCoordinatorAgent },
  logger: new PinoLogger({
    name: 'Easy-Leave-Approval-Coordinator-Mastra',
    level: 'info',
  }),
});