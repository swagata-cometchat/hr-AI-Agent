# Leave Approvals Made Easy with a Coordinator Agent

A Mastra-powered AI agent that makes employee leave requests simple, stress-free, and user-friendly. This enhanced coordinator agent focuses on providing an exceptional user experience while intelligently routing requests to appropriate approvers.

## What you'll build

- An easy-to-use leave approval coordinator that simplifies the entire process
- Enhanced user experience with friendly messaging and helpful tips
- Smart routing to appropriate approvers:
  - **Quick Auto-Approval** for appointments and short requests
  - **Team Manager** for standard vacation and personal leave  
  - **HR Policy Manager** for formal leave types (maternity, medical, bereavement)
  - **Documentation Guidance** for requests needing supporting documents
- Instant feedback with clear next steps and helpful tips
- User-friendly workflow with emoji-enhanced messaging

## Features

- 🌟 **Ultra-Friendly Experience**: Warm, conversational tone that puts employees at ease
- ⚡ **Instant Quick Approvals**: Immediate approval for appointments and short requests
- 🎯 **Smart Auto-Routing**: Intelligent request classification and routing
- 💡 **Helpful Tips**: Proactive guidance and useful suggestions
- 📱 **Mobile-Friendly**: Clear, concise messaging perfect for mobile devices
- 🎉 **Positive Messaging**: Celebratory confirmations and supportive language
- 📋 **Step-by-Step Guidance**: Clear next steps for every type of request
- 🔄 **Seamless Workflow**: Streamlined process from request to approval

## Prerequisites

- Node.js 20.9.0 or higher
- OpenAI API key
- Basic understanding of Mastra framework

## Quickstart

1. Navigate to the project directory and install dependencies:

```bash
cd made-easy-leave-approvals
npm install
npx mastra dev
```

2. Test the easy leave approval coordinator (agent id is `easyLeaveApprovalCoordinatorAgent`):

### Quick appointment request:
```bash
curl -s -X POST http://localhost:4111/api/agents/easyLeaveApprovalCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"I need a dental appointment tomorrow morning"}]}'
```

### Standard vacation request:
```bash
curl -s -X POST http://localhost:4111/api/agents/easyLeaveApprovalCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"I want to take vacation from December 20-27 for the holidays"}]}'
```

### Formal leave request:
```bash
curl -s -X POST http://localhost:4111/api/agents/easyLeaveApprovalCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"I need maternity leave starting in March"}]}'
```

The response includes approval status, routing information, helpful tips, and a summary line like `([routedTo] | approved: yes/no | priority: [priority])`.

## How it works

1. **Friendly Reception**: The agent welcomes employees with warm, approachable language
2. **Smart Analysis**: Analyzes the request to understand type, urgency, and requirements
3. **Intelligent Routing**: Routes to the most appropriate approver:
   - **Quick Approval Manager** → Instant approval for simple requests
   - **Team Manager** → Standard leave requiring manager coordination
   - **HR Policy Manager** → Formal leave with policy considerations
   - **Documentation Guide** → Requests needing additional paperwork
4. **Enhanced Feedback**: Provides confirmation with helpful tips and clear next steps
5. **Positive Experience**: Ensures employees feel supported throughout the process

## Leave Routing Logic

### Quick Auto-Approval (Low Priority) 
- Dental/doctor appointments
- Medical checkups  
- Vaccinations
- Personal appointments
- Half day requests
- Few hours off

### Team Manager (Medium Priority)
- Vacation leave
- Personal days
- Sick days
- Mental health days
- Family time
- Standard time off

### HR Policy Manager (High Priority)  
- Maternity/Paternity leave
- Medical leave
- Disability leave
- Bereavement leave
- Sabbatical leave
- FMLA requests
- Extended leave
- Compassionate leave

### Documentation Required
- Medical certificates needed
- Legal proceedings
- Court appearances
- Surgery/treatment
- Family emergencies

## API Endpoints

- `POST /api/agents/easyLeaveApprovalCoordinatorAgent/generate` — Process leave requests with enhanced user experience

Expected local base: `http://localhost:4111/api`

## Project Structure

```
made-easy-leave-approvals/
├── src/mastra/
│   ├── index.ts                                    # Main Mastra configuration
│   ├── agents/
│   │   ├── easy-leave-approval-coordinator-agent.ts    # Main coordination logic
│   │   ├── quick-approval-manager-agent.ts             # Instant approvals
│   │   ├── team-manager-agent.ts                       # Team coordination
│   │   └── hr-policy-manager-agent.ts                  # HR policy compliance
│   ├── tools/
│   │   └── easy-leave-approval-coordinator-tool.ts     # Enhanced processing tool
│   └── workflows/
│       └── easy-leave-approval-workflow.ts             # User-friendly workflow
├── package.json                                    # Project dependencies
├── tsconfig.json                                   # TypeScript configuration
├── .env                                           # Environment variables
└── README.md                                      # This file
```

## Environment Variables

Your `.env` file should contain:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

## Sample Responses

### Quick Auto-Approval
```json
{
  "message": "✅ Great news! Your dental appointment has been automatically approved for 2025-10-08. No waiting, no hassle - you're all set! 🎉",
  "routedTo": "auto-approved",
  "approved": true,
  "leaveDetails": {
    "startDate": "2025-10-08",
    "endDate": "2025-10-08", 
    "type": "dental appointment",
    "duration": "Half day or less",
    "approver": "Auto-Approval System",
    "requestId": "QUICK-1758540301234"
  },
  "priority": "low",
  "nextSteps": [
    "📱 Add the appointment to your calendar",
    "👥 Let your team know you'll be out briefly", 
    "📧 Set a quick away message if needed",
    "✨ Enjoy your stress-free time off!"
  ],
  "tips": [
    "💡 Tip: For future quick appointments, you can just say \"dentist appointment\" or \"doctor visit\"",
    "⚡ Your short-term requests are automatically approved for your convenience!"
  ]
}
```

### Team Manager Approval
```json
{
  "message": "🎉 Fantastic! Your vacation has been approved by Alex Rodriguez, your Team Manager. Your time off is confirmed from 2025-12-20 to 2025-12-27. I've already started coordinating coverage for your responsibilities! 👥",
  "routedTo": "direct-manager",
  "approved": true,
  "leaveDetails": {
    "startDate": "2025-12-20",
    "endDate": "2025-12-27",
    "type": "vacation",
    "duration": "8 days",
    "approver": "Alex Rodriguez, Team Manager", 
    "requestId": "TEAM-1758540401234"
  },
  "priority": "medium",
  "nextSteps": [
    "📋 Send a quick handover email to your coverage buddy",
    "📅 Block your calendar and set up auto-replies",
    "💬 Brief the team in your next standup meeting",
    "📝 Update any project timelines if needed",
    "🌟 Enjoy your well-deserved break!"
  ],
  "tips": [
    "👥 Your manager knows your workload best and can help arrange coverage",
    "📅 Consider discussing busy periods when planning longer vacations"
  ]
}
```

### HR Policy Manager Approval
```json
{
  "message": "💙 Your maternity leave request has been warmly approved by Jordan Chen, HR Policy Manager. We're here to support you during this time - your leave is confirmed from 2025-03-01 to 2025-03-15. You'll receive comprehensive information about your benefits and resources! 🤗",
  "routedTo": "hr-manager", 
  "approved": true,
  "leaveDetails": {
    "startDate": "2025-03-01",
    "endDate": "2025-03-15",
    "type": "maternity leave",
    "duration": "15 days",
    "approver": "Jordan Chen, HR Policy Manager",
    "requestId": "HR-POLICY-1758540501234"
  },
  "priority": "high",
  "nextSteps": [
    "📦 Complete your comprehensive handover documentation",
    "💼 Review your benefits package information (sent via email)",
    "📧 Set up extended out-of-office messages", 
    "🏥 Confirm contact information for any support services",
    "📞 Schedule a pre-leave check-in with HR if needed",
    "💕 Take care of yourself - we'll be here when you return!"
  ],
  "tips": [
    "🏢 HR specializes in these types of leave and will ensure you get all available benefits",
    "📚 They'll also provide information about company policies and support resources"
  ]
}
```

## Connect to CometChat

1. In CometChat Dashboard → AI Agents, set Provider = Mastra
2. Agent ID = `easyLeaveApprovalCoordinatorAgent`
3. Deployment URL = your public `/api/agents/easyLeaveApprovalCoordinatorAgent/generate`
4. Enable and save

## Testing Scenarios

### Test Quick Auto-Approval
```bash
curl -X POST http://localhost:4111/api/agents/easyLeaveApprovalCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"I need a few hours for a doctor checkup"}]}'
```

### Test Team Manager Routing
```bash
curl -X POST http://localhost:4111/api/agents/easyLeaveApprovalCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"I want to take a mental health day"}]}'
```

### Test HR Policy Manager Routing
```bash
curl -X POST http://localhost:4111/api/agents/easyLeaveApprovalCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"I need bereavement leave for a family member"}]}'
```

### Test Documentation Required
```bash
curl -X POST http://localhost:4111/api/agents/easyLeaveApprovalCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"I need medical leave for surgery with doctor note"}]}'
```

## Key Improvements Over Standard Leave Approval

- **Enhanced User Experience**: Friendlier language and emoji usage
- **Helpful Tips**: Proactive guidance for future requests
- **Instant Gratification**: Quick approvals for simple requests
- **Emotional Support**: Compassionate messaging for sensitive leave types
- **Clear Communication**: Step-by-step instructions and expectations
- **Mobile Optimization**: Concise, scannable content perfect for mobile

## Customization

### Adding New Leave Types
Edit the keyword arrays in `easy-leave-approval-coordinator-agent.ts`:
- `quickApprovalTypes`: For instant auto-approval requests
- `teamManagerTypes`: For standard team coordination
- `hrPolicyTypes`: For formal HR policy compliance
- `documentationRequired`: For requests needing paperwork

### Modifying Messaging Style  
Update individual agent files to adjust:
- Tone and personality
- Emoji usage and visual elements
- Approval confirmation messages
- Next steps and guidance

### Adding New Approvers
1. Create new agent in `agents/` directory
2. Import and integrate in main coordinator
3. Update routing logic and schemas
4. Add appropriate messaging and tips

## Performance Considerations

- **Response Time**: Enhanced processing typically completes in 1-2 seconds
- **User Experience**: Optimized for immediate feedback and clarity
- **Mobile Performance**: Lightweight responses perfect for mobile apps
- **Scalability**: Designed for high employee engagement and usage

## Security & Compliance

- **Data Privacy**: Secure handling with enhanced user confidence
- **Audit Trails**: Complete logging with user-friendly confirmations
- **Policy Compliance**: Built-in guidance for regulatory requirements
- **Accessibility**: Clear, inclusive language for all employees

## Troubleshooting

- **Routing Issues**: Check keyword logic in coordinator agent
- **Missing Responses**: Verify all agent imports and configurations
- **Tone Problems**: Adjust messaging in individual agent files
- **Integration Issues**: Confirm API endpoints and agent registration

## License

ISC

## Support

For issues and questions:
- Review this README and troubleshooting section
- Check Mastra documentation: [https://mastra.ai/docs](https://mastra.ai/docs)
- Verify environment setup and API configuration
- Test with provided curl examples