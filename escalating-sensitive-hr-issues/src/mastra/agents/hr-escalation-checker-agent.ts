import { hrGeneralistAgent } from './hr-generalist-agent.js';
import { hrSpecialistAgent, hrSpecialistAgentWithAnswer } from './hr-specialist-agent.js';
import { emergencyHRAgent } from './emergency-hr-agent.js';
import { hrHumanRepAgent } from './hr-human-rep-agent.js';

export interface EscalationResult {
  assessment: string;
  routedTo: 'generalist' | 'specialist' | 'emergency' | 'human';
  escalated: boolean;
  escalationLevel?: 'specialist' | 'emergency' | 'human';
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  recommendedAction: string;
}

export class HREscalationCheckerAgent {
  async evaluate(issue: string): Promise<EscalationResult> {
    const lower = issue.toLowerCase();

    const emergencyKeywords = [
      'harassment','sexual harassment','discrimination','assault','violence','threat','threats','retaliation','safety','unsafe','weapon','criminal','lawsuit','hostile','whistleblower','bullying severe'
    ];
    const specialistKeywords = [
      'termination','firing','disciplinary','investigation','misconduct','policy violation','wage','overtime','grievance','performance improvement','corrective action','suspension','demotion','retaliation concern'
    ];

    if (emergencyKeywords.some(k => lower.includes(k))) {
      const emergencyResponse = await emergencyHRAgent.assess(issue);
      return {
        assessment: emergencyResponse,
        routedTo: 'emergency',
        escalated: true,
        escalationLevel: 'emergency',
        urgencyLevel: 'critical',
        recommendedAction: 'Immediate notification to HR Director & Legal; ensure employee safety; document details.'
      };
    }

    if (specialistKeywords.some(k => lower.includes(k))) {
      const specialistStream = await hrSpecialistAgent.stream([
        { role: 'user', content: `Assess and advise on: ${issue}` }
      ]);
      let specialistOutput = '';
      for await (const chunk of specialistStream.textStream) specialistOutput += chunk;
      return {
        assessment: specialistOutput,
        routedTo: 'specialist',
        escalated: true,
        escalationLevel: 'specialist',
        urgencyLevel: 'high',
        recommendedAction: 'Initiate specialist review within 24h; gather documentation; plan investigation scope.'
      };
    }

    // Generalist first pass
    const generalistStream = await hrGeneralistAgent.stream([
      { role: 'user', content: `Provide preliminary HR triage for: ${issue}` }
    ]);
    let generalistOutput = '';
    for await (const chunk of generalistStream.textStream) generalistOutput += chunk;

    const glower = generalistOutput.toLowerCase();

    if (glower.includes('requires emergency escalation') || glower.includes('immediate danger') || glower.includes('violent')) {
      const emergencyResponse = await emergencyHRAgent.assess(issue);
      return {
        assessment: emergencyResponse,
        routedTo: 'emergency',
        escalated: true,
        escalationLevel: 'emergency',
        urgencyLevel: 'critical',
        recommendedAction: 'Immediate escalation to emergency HR & Legal; secure environment.'
      };
    }

    if (glower.includes('escalate to hr specialist') || glower.includes('investigation') || glower.includes('complex')) {
      const specialistAnswer = await hrSpecialistAgentWithAnswer.answer(issue);
      return {
        assessment: specialistAnswer,
        routedTo: 'specialist',
        escalated: true,
        escalationLevel: 'specialist',
        urgencyLevel: 'medium',
        recommendedAction: 'Schedule specialist consultation; define investigation steps.'
      };
    }

    if (glower.includes('speak with someone') || glower.includes('human representative') || glower.includes('personal consultation')) {
      const humanAnswer = await hrHumanRepAgent.answer(issue);
      return {
        assessment: humanAnswer,
        routedTo: 'human',
        escalated: true,
        escalationLevel: 'human',
        urgencyLevel: 'low',
        recommendedAction: 'Arrange confidential meeting with HR representative.'
      };
    }

    return {
      assessment: generalistOutput,
      routedTo: 'generalist',
      escalated: false,
      urgencyLevel: 'low',
      recommendedAction: 'Follow preliminary guidance; monitor and document; escalate if conditions worsen.'
    };
  }
}