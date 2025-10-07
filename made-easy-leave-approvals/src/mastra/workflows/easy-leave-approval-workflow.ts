import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';
import { EasyLeaveApprovalCoordinatorAgent, EasyLeaveApprovalResult } from '../agents/easy-leave-approval-coordinator-agent';

const internalEasyLeaveApprovalCoordinator = new EasyLeaveApprovalCoordinatorAgent();

const processEasyLeaveRequest = createStep({
  id: 'process-easy-leave-request',
  description: 'Process employee leave request with easy, user-friendly experience and smart routing to appropriate approver based on leave type and company policies.',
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
  execute: async ({ inputData }) => {
    if (!inputData) throw new Error('Missing input');
    
    const result: EasyLeaveApprovalResult = await internalEasyLeaveApprovalCoordinator.processLeaveRequest(
      inputData.request,
      inputData.startDate,
      inputData.endDate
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

export const easyLeaveApprovalWorkflow = createWorkflow({
  id: 'easy-leave-approval-workflow',
  inputSchema: z.object({
    request: z.string().min(3),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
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
})
  .then(processEasyLeaveRequest)
  .commit();