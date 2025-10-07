import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { EasyLeaveApprovalCoordinatorAgent, EasyLeaveApprovalResult } from '../agents/easy-leave-approval-coordinator-agent';

const internalEasyLeaveApprovalCoordinator = new EasyLeaveApprovalCoordinatorAgent();

export const easyLeaveApprovalCoordinatorTool = createTool({
  id: 'easyLeaveApprovalCoordinator',
  description: 'Process employee leave requests with an easy, user-friendly experience and smart routing to appropriate approvers based on leave type and company policies.',
  inputSchema: z.object({
    request: z.string().min(3).describe('Employee leave request description'),
    startDate: z.string().optional().describe('Preferred leave start date (YYYY-MM-DD format)'),
    endDate: z.string().optional().describe('Preferred leave end date (YYYY-MM-DD format)'),
  }),
  outputSchema: z.object({
    message: z.string(),
    routedTo: z.enum(['direct-manager', 'hr-manager', 'auto-approved', 'requires-documentation']),
    approved: z.boolean(),
    leaveDetails: z.object({
      startDate: z.string(),
      endDate: z.string(),
      type: z.string(),
      duration: z.string(),
      approver: z.string(),
      requestId: z.string(),
    }).optional(),
    priority: z.enum(['low', 'medium', 'high']),
    nextSteps: z.array(z.string()),
    tips: z.array(z.string()).optional(),
  }),
  execute: async ({ context }) => {
    const { request, startDate, endDate } = context as { 
      request: string; 
      startDate?: string; 
      endDate?: string; 
    };
    
    const result: EasyLeaveApprovalResult = await internalEasyLeaveApprovalCoordinator.processLeaveRequest(
      request, 
      startDate, 
      endDate
    );
    
    return {
      message: result.message,
      routedTo: result.routedTo,
      approved: result.approved,
      leaveDetails: result.leaveDetails,
      priority: result.priority,
      nextSteps: result.nextSteps,
      tips: result.tips,
    };
  },
});