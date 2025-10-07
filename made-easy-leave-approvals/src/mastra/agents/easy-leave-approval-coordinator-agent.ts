import { quickApprovalManagerAgent } from './quick-approval-manager-agent';
import { teamManagerAgent } from './team-manager-agent';
import { hrPolicyManagerAgent } from './hr-policy-manager-agent';

export interface EasyLeaveApprovalResult {
  message: string;
  routedTo: 'direct-manager' | 'hr-manager' | 'auto-approved' | 'requires-documentation';
  approved: boolean;
  leaveDetails?: {
    startDate: string;
    endDate: string;
    type: string;
    duration: string;
    approver: string;
    requestId: string;
  };
  priority: 'low' | 'medium' | 'high';
  nextSteps: string[];
  tips?: string[];
}

export class EasyLeaveApprovalCoordinatorAgent {
  async processLeaveRequest(request: string, startDate?: string, endDate?: string): Promise<EasyLeaveApprovalResult> {
    const lower = request.toLowerCase();
    
    // Quick approval keywords - instant approval for simple requests
    const quickApprovalTypes = [
      'half day', 'few hours', 'dental appointment', 'doctor appointment',
      'medical appointment', 'personal appointment', 'quick errand', 'dentist',
      'checkup', 'vaccination', 'blood test', 'eye exam'
    ];

    // Team manager keywords - standard leave requiring manager approval
    const teamManagerTypes = [
      'vacation', 'holiday', 'personal day', 'sick day', 'mental health day',
      'family time', 'rest day', 'break', 'time off', 'leave of absence'
    ];

    // HR policy keywords - formal leave requiring HR approval
    const hrPolicyTypes = [
      'maternity', 'paternity', 'parental', 'medical leave', 'disability', 
      'bereavement', 'sabbatical', 'unpaid leave', 'extended leave', 'fmla', 
      'long-term', 'adoption', 'compassionate leave'
    ];

    // Documentation required keywords
    const documentationRequired = [
      'medical certificate', 'doctor note', 'hospital', 'surgery', 'treatment',
      'family emergency', 'funeral', 'legal matter', 'court', 'serious illness'
    ];

    // Check for quick approval first (highest priority for user experience)
    if (quickApprovalTypes.some(keyword => lower.includes(keyword))) {
      const result = await quickApprovalManagerAgent.processLeaveRequest(request, startDate, endDate);
      return {
        ...result,
        routedTo: 'auto-approved',
        priority: 'low',
        tips: [
          '💡 Tip: For future quick appointments, you can just say "dentist appointment" or "doctor visit"',
          '⚡ Your short-term requests are automatically approved for your convenience!'
        ]
      };
    }

    // Check for documentation requirements
    if (documentationRequired.some(keyword => lower.includes(keyword))) {
      return {
        message: `I understand you need time off for ${request.toLowerCase()}. To ensure we can support you properly, we'll need some additional documentation. Don't worry - I'll guide you through this step by step! 📋`,
        routedTo: 'requires-documentation',
        approved: false,
        priority: 'high',
        nextSteps: [
          '📝 Gather required documentation (medical certificate, court summons, etc.)',
          '📧 Email documents to hr@company.com or upload to HR portal',
          '📞 HR will contact you within 24 hours to confirm receipt',
          '✅ Your request will be processed once documentation is verified'
        ],
        tips: [
          '💡 Tip: Take photos of documents with your phone for quick upload',
          '🔒 All documentation is kept strictly confidential',
          '❓ Questions? Contact HR directly - they\'re here to help!'
        ]
      };
    }

    // Check for HR policy-managed leave types
    if (hrPolicyTypes.some(keyword => lower.includes(keyword))) {
      const result = await hrPolicyManagerAgent.processLeaveRequest(request, startDate, endDate);
      return {
        ...result,
        routedTo: 'hr-manager',
        priority: 'high',
        tips: [
          '🏢 HR specializes in these types of leave and will ensure you get all available benefits',
          '📚 They\'ll also provide information about company policies and support resources'
        ]
      };
    }

    // Default to team manager for standard leave
    const result = await teamManagerAgent.processLeaveRequest(request, startDate, endDate);
    return {
      ...result,
      routedTo: 'direct-manager',
      priority: 'medium',
      tips: [
        '👥 Your manager knows your workload best and can help arrange coverage',
        '📅 Consider discussing busy periods when planning longer vacations'
      ]
    };
  }
}