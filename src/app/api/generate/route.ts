import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

function getDeepSeekClient() {
  return new OpenAI({ baseURL: 'https://api.deepseek.com/v1', apiKey: process.env.DEEPSEEK_API_KEY || '' });
}

export async function POST(req: NextRequest) {
  try {
    const { daoPurpose, governanceModel, tokenHolders, proposalTypes, decisionMaking } = await req.json();
    const prompt = `You are a DAO governance expert. Write a detailed DAO governance proposal for:

- DAO Purpose: ${daoPurpose || 'DeFi protocol governance and treasury management'}
- Governance Model: ${governanceModel || 'Token-weighted voting with delegation'}
- Token Holders: ${tokenHolders || '10,000-50,000 holders'}
- Proposal Types: ${proposalTypes || 'Treasury allocation, protocol upgrades, partnerships, grants'}
- Decision Making: ${decisionMaking || 'Multi-sig for execution, token vote for strategic decisions'}

Provide:
1. Executive Summary
2. Problem Statement & Motivation
3. Proposed Solution (detailed specification)
4. Governance Framework
   - Voting mechanisms
   - Quorum requirements
   - Voting periods &timing
   - Delegation rules
5. Tokenomics within Governance (voting power distribution)
6. Implementation Roadmap
7. Risk Analysis & Mitigation Strategies
8. Success Metrics & KPIs
9. Treasury Management Guidelines
10. Dispute Resolution Process
11. Vote Casting Instructions (step-by-step for members)

Format as a formal governance document.`;
    const completion = await getDeepSeekClient().chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], temperature: 0.6, max_tokens: 2500 });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || 'No response.' });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
