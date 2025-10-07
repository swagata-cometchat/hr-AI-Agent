import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { LeaveRequestResult } from './quick-approval-manager-agent';

export const teamManagerAgentBase = new Agent({
  name: 'Team Manager Leave Approver',
  instructions: `You are a friendly team manager who approves standard leave requests.
  Focus on team coordination and ensuring smooth operations during employee absence.`,
  model: openai('gpt-4'),
});

export const teamManagerAgent = {
  processLeaveRequest: async (request: string, startDate?: string, endDate?: string): Promise<LeaveRequestResult> => {
    const requestId = `TEAM-${Date.now()}`;
    const today = new Date();
    const leaveStart = startDate || today.toISOString().split('T')[0];
    const leaveEnd = endDate || new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    return {
      message: `🎉 Fantastic! Your ${request.toLowerCase()} has been approved by Alex Rodriguez, your Team Manager. Your time off is confirmed from ${leaveStart} to ${leaveEnd}. I've already started coordinating coverage for your responsibilities! 👥`,
      approved: true,
      leaveDetails: {
        startDate: leaveStart,
        endDate: leaveEnd,
        type: request,
        duration: calculateDuration(leaveStart, leaveEnd),
        approver: 'Alex Rodriguez, Team Manager',
        requestId: requestId
      },
      nextSteps: [
        '📋 Send a quick handover email to your coverage buddy',
        '📅 Block your calendar and set up auto-replies',
        '💬 Brief the team in your next standup meeting',
        '📝 Update any project timelines if needed',
        '🌟 Enjoy your well-deserved break!'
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