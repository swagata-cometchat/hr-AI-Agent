import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';

export interface LeaveRequestResult {
  message: string;
  approved: boolean;
  leaveDetails?: {
    startDate: string;
    endDate: string;
    type: string;
    duration: string;
    approver: string;
    requestId: string;
  };
  nextSteps: string[];
}

export const quickApprovalManagerAgentBase = new Agent({
  name: 'Quick Approval Manager',
  instructions: `You are a quick approval manager that handles instant approvals for short-term leave requests.
  Focus on making the process as smooth and immediate as possible for employees.`,
  model: openai('gpt-4'),
});

export const quickApprovalManagerAgent = {
  processLeaveRequest: async (request: string, startDate?: string, endDate?: string): Promise<LeaveRequestResult> => {
    const requestId = `QUICK-${Date.now()}`;
    const today = new Date();
    const leaveStart = startDate || today.toISOString().split('T')[0];
    const leaveEnd = endDate || leaveStart; // Same day for quick appointments
    
    return {
      message: `✅ Great news! Your ${request.toLowerCase()} has been automatically approved for ${leaveStart}. No waiting, no hassle - you're all set! 🎉`,
      approved: true,
      leaveDetails: {
        startDate: leaveStart,
        endDate: leaveEnd,
        type: request,
        duration: 'Half day or less',
        approver: 'Auto-Approval System',
        requestId: requestId
      },
      nextSteps: [
        '📱 Add the appointment to your calendar',
        '👥 Let your team know you\'ll be out briefly',
        '📧 Set a quick away message if needed',
        '✨ Enjoy your stress-free time off!'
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