# Escalating Sensitive HR Issues Agent

A Mastra-powered AI escalation coordinator that triages and routes sensitive HR workplace issues with intelligent multi-level escalation (generalist, specialist, emergency, human representative) and structured machine-parsable output.

## What this provides
- Intake & triage via hrEscalationCoordinatorAgent
- Automated escalation logic (tool: hr-escalation-checker)
- Emergency detection (violence, threats, harassment, discrimination, retaliation, safety)
- Specialist routing (termination, misconduct investigations, wage issues, disciplinary actions)
- Human handoff pathway for sensitive interpersonal cases
- Machine-readable footer for downstream integration

## Quickstart
```bash
cd escalating-sensitive-hr-issues
npm install
npm run dev   # Starts Mastra dev server (default :4111)
```

### Invoke the agent (agent id: hrEscalationCoordinatorAgent)
General inquiry:
```bash
curl -s -X POST http://localhost:4111/api/agents/hrEscalationCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"I need clarification about our remote work expectations"}]}'
```
Emergency scenario:
```bash
curl -s -X POST http://localhost:4111/api/agents/hrEscalationCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"An employee threatened another and mentioned a weapon"}]}'
```
Termination / specialist case:
```bash
curl -s -X POST http://localhost:4111/api/agents/hrEscalationCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"We are preparing to terminate someone for repeated misconduct"}]}'
```

## Sample script
Run bundled sample escalation tests:
```bash
npm run sample
```
Outputs three scenario classifications with machine footer lines like:
```
FOOTER: {"routedTo":"emergency","urgency":"critical","escalated":true}
```

## Machine footer contract
Every response ends with:
```
FOOTER: {"routedTo":"generalist|specialist|emergency|human","urgency":"low|medium|high|critical","escalated":true|false}
```
Parse this JSON to drive downstream workflows (notifications, ticket creation, audit logging).

## Routing logic summary
| Level | Triggers | Urgency | Action |
|-------|----------|---------|--------|
| emergency | harassment, discrimination, threats, violence, weapons, safety, retaliation, whistleblower | critical | Immediate HR + Legal escalation |
| specialist | termination, investigations, misconduct, wage/overtime, policy violations, grievances | high/medium | Structured specialist review |
| human | explicit request for personal discussion / sensitive interpersonal | low/medium | Human rep follow-up |
| generalist | benefits, policy clarification, routine concerns | low | Provide guidance & monitor |

## Project structure
```
escalating-sensitive-hr-issues/
├── src/mastra/
│   ├── index.ts                         # Mastra registration
│   ├── agents/
│   │   ├── hr-escalation-coordinator-agent.ts  # Primary coordinator (uses tool)
│   │   ├── hr-escalation-checker-agent.ts       # Escalation logic class
│   │   ├── hr-generalist-agent.ts               # General triage
│   │   ├── hr-specialist-agent.ts               # Specialist guidance
│   │   ├── emergency-hr-agent.ts                # Emergency template
│   │   └── hr-human-rep-agent.ts                # Human handoff
│   └── tools/
│       └── escalation-checker-tool.ts           # Tool exposing escalation logic
└── tests/
    └── sample-escalation.ts
```

## Environment
Create `.env`:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

## Integration (e.g. CometChat AI Agents)
- Provider: Mastra
- Agent ID: hrEscalationCoordinatorAgent
- Endpoint: /api/agents/hrEscalationCoordinatorAgent/generate
- Expect machine footer for programmatic routing

## Disclaimer
This agent supplies preliminary HR triage only. Not legal advice. Critical issues must be escalated to qualified HR & Legal immediately. Maintain confidentiality and proper documentation.

## Extending
- Add keywords: update arrays in hr-escalation-checker-agent.ts
- Add new routing level: extend EscalationResult + tool schema + coordinator instructions
- Customize emergency phrasing: edit emergency-hr-agent.ts

## Testing ideas
- Weapon / violence scenario (expect emergency)
- Wage dispute (specialist)
- Benefits question (generalist, no escalation)
- Request to speak to someone privately (human)
- Retaliation after complaint (emergency)

## License
ISC
