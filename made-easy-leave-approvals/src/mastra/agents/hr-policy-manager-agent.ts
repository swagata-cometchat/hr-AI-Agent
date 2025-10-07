import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { LeaveRequestResult } from './quick-approval-manager-agent';

export const hrPolicyManagerAgentBase = new Agent({
  name: 'HR Policy Manager Leave Approver',
  instructions: `You are a compassionate HR policy manager who handles formal leave requests.
  Focus on ensuring compliance with policies while providing supportive, caring service.`,
  model: openai('gpt-4'),
});

export const hrPolicyManagerAgent = {
  processLeaveRequest: async (request: string, startDate?: string, endDate?: string): Promise<LeaveRequestResult> => {
    const requestId = `HR-POLICY-${Date.now()}`;
    const today = new Date();
    const leaveStart = startDate || today.toISOString().split('T')[0];
    const leaveEnd = endDate || new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    return {
      message: `💙 Your ${request.toLowerCase()} request has been warmly approved by Jordan Chen, HR Policy Manager. We're here to support you during this time - your leave is confirmed from ${leaveStart} to ${leaveEnd}. You'll receive comprehensive information about your benefits and resources! 🤗`,
      approved: true,
      leaveDetails: {
        startDate: leaveStart,
        endDate: leaveEnd,
        type: request,
        duration: calculateDuration(leaveStart, leaveEnd),
        approver: 'Jordan Chen, HR Policy Manager',
        requestId: requestId
      },
      nextSteps: [
        '📦 Complete your comprehensive handover documentation',
        '💼 Review your benefits package information (sent via email)',
        '📧 Set up extended out-of-office messages',
        '🏥 Confirm contact information for any support services',
        '📞 Schedule a pre-leave check-in with HR if needed',
        '💕 Take care of yourself - we\'ll be here when you return!'
      ]
    };
  }
};

function calculateDuration(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return `${diffDays} day${diffDays > 1 ? 's' : ''}`;
}