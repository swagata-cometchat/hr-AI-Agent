import { z } from 'zod';

// Employee Information Schema
export const EmployeeInfoSchema = z.object({
  personalInfo: z.object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
    ssn: z.string().regex(/^\d{3}-\d{2}-\d{4}$/, 'SSN must be in XXX-XX-XXXX format'),
    phone: z.string().regex(/^\+?1?[-.\s]?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/, 'Invalid phone number'),
    email: z.string().email('Invalid email address'),
    address: z.object({
      street: z.string().min(1, 'Street address is required'),
      city: z.string().min(1, 'City is required'),
      state: z.string().length(2, 'State must be 2 characters'),
      zipCode: z.string().regex(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code'),
    }),
  }),
  emergencyContact: z.object({
    name: z.string().min(1, 'Emergency contact name is required'),
    relationship: z.string().min(1, 'Relationship is required'),
    phone: z.string().regex(/^\+?1?[-.\s]?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/, 'Invalid phone number'),
  }),
});

// Employment Information Schema
export const EmploymentInfoSchema = z.object({
  jobDetails: z.object({
    position: z.string().min(1, 'Position is required'),
    department: z.string().min(1, 'Department is required'),
    employeeId: z.string().min(1, 'Employee ID is required'),
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
    salary: z.number().positive('Salary must be positive'),
    employmentType: z.enum(['full-time', 'part-time', 'contract', 'intern']),
    manager: z.string().min(1, 'Manager is required'),
    workLocation: z.enum(['office', 'remote', 'hybrid']),
  }),
  benefits: z.object({
    healthInsurance: z.boolean().default(false),
    dentalInsurance: z.boolean().default(false),
    retirement401k: z.boolean().default(false),
    paidTimeOff: z.number().default(0),
    stockOptions: z.boolean().default(false),
  }),
});

// I-9 Documentation Schema
export const I9DocumentSchema = z.object({
  documentType: z.enum(['drivers_license', 'passport', 'state_id', 'social_security_card', 'birth_certificate', 'green_card', 'work_visa']),
  documentNumber: z.string().min(1, 'Document number is required'),
  expirationDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format').optional(),
  issueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format').optional(),
  issuingState: z.string().length(2, 'State must be 2 characters').optional(),
  documentImage: z.string().optional(), // Base64 encoded image or file path
});

// Task Information Schema
export const TaskSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(['document_collection', 'identity_verification', 'background_check', 'system_setup', 'orientation_scheduling']),
  status: z.enum(['pending', 'in_progress', 'completed', 'failed']),
  assignedTo: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).default('medium'),
  dueDate: z.string().datetime().optional(),
  completedAt: z.string().datetime().optional(),
  description: z.string(),
  dependencies: z.array(z.string().uuid()).default([]),
  metadata: z.record(z.any()).optional(),
});

// Workflow Status Schema
export const WorkflowStatusSchema = z.enum([
  'initiated',
  'personal_info_collected',
  'employment_info_collected',
  'documents_pending',
  'documents_collected',
  'verification_in_progress',
  'verification_completed',
  'background_check_initiated',
  'background_check_completed',
  'system_setup_pending',
  'system_setup_completed',
  'orientation_scheduled',
  'onboarding_completed',
  'verification_failed',
  'requires_manual_review',
  'on_hold'
]);

// Employee Onboarding Workflow Schema
export const EmployeeOnboardingWorkflowSchema = z.object({
  id: z.string().uuid(),
  status: WorkflowStatusSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  employeeInfo: EmployeeInfoSchema.optional(),
  employmentInfo: EmploymentInfoSchema.optional(),
  documents: z.array(I9DocumentSchema).default([]),
  tasks: z.array(TaskSchema).default([]),
  verificationResults: z.object({
    identityVerified: z.boolean().optional(),
    backgroundCheckPassed: z.boolean().optional(),
    identityScore: z.number().min(0).max(100).optional(),
    workAuthorized: z.boolean().optional(),
    verificationNotes: z.string().optional(),
    complianceStatus: z.enum(['compliant', 'non_compliant', 'pending']).optional(),
  }).optional(),
  systemAccess: z.object({
    emailCreated: z.boolean().default(false),
    systemAccountsCreated: z.boolean().default(false),
    equipmentAssigned: z.boolean().default(false),
    badgeIssued: z.boolean().default(false),
    orientationScheduled: z.boolean().default(false),
  }).optional(),
  workflow: z.object({
    currentStep: z.number().default(1),
    totalSteps: z.number().default(8),
    estimatedCompletion: z.string().datetime().optional(),
    blockedReason: z.string().optional(),
    escalationLevel: z.enum(['none', 'supervisor', 'hr_manager', 'legal']).default('none'),
  }),
  notes: z.string().optional(),
  assignedHR: z.string().optional(),
});

// Type exports
export type EmployeeInfo = z.infer<typeof EmployeeInfoSchema>;
export type EmploymentInfo = z.infer<typeof EmploymentInfoSchema>;
export type I9Document = z.infer<typeof I9DocumentSchema>;
export type Task = z.infer<typeof TaskSchema>;
export type WorkflowStatus = z.infer<typeof WorkflowStatusSchema>;
export type EmployeeOnboardingWorkflow = z.infer<typeof EmployeeOnboardingWorkflowSchema>;

// Workflow Progress Types
export interface WorkflowProgress {
  stepNumber: number;
  stepName: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  completedAt?: string;
  estimatedDuration?: number; // in minutes
  dependencies?: string[];
}

// Automation Response Types
export interface AutomationResponse {
  success: boolean;
  workflowId: string;
  currentStatus: WorkflowStatus;
  nextActions: string[];
  tasksCreated?: Task[];
  estimatedCompletion?: string;
  requiresAttention?: boolean;
  escalationRequired?: boolean;
}

// Notification Types
export interface NotificationConfig {
  type: 'email' | 'slack' | 'teams' | 'webhook';
  recipients: string[];
  template: string;
  triggers: WorkflowStatus[];
  priority: 'low' | 'medium' | 'high';
}

export interface WorkflowMetrics {
  totalWorkflows: number;
  completedWorkflows: number;
  averageCompletionTime: number; // in hours
  successRate: number; // percentage
  bottlenecks: string[];
  escalationRate: number; // percentage
}