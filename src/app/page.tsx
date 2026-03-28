'use client'; import { useState } from 'react';
const PURPOSES = ['DeFi protocol governance', 'Grant funding allocation', 'GameFi in-game decisions', 'Social/community coordination', 'Investment DAO', 'Media/content governance', 'NFT collection governance'];
const MODELS = ['Token-weighted voting', 'Liquid democracy (delegation)', 'Conviction voting', 'Rage-quit mechanism', 'Republic/Delegated (board-style)', 'Hybrid (multi-sig + token vote)'];
const PROPOSAL_TYPES = ['Treasury allocation', 'Protocol upgrades', 'Partnerships', 'Grant funding', 'Parameter changes', 'Constitutional amendments'];
const DECISIONS = ['Multi-sig for execution, token vote for strategy', 'All decisions via on-chain vote', 'Delegated board + member vote on major issues', 'Quadratic voting for community input'];
export default function DAOProposalPage() {
  const [daoPurpose, setDaoPurpose] = useState(PURPOSES[0]); const [governanceModel, setGovernanceModel] = useState(MODELS[0]); const [tokenHolders, setTokenHolders] = useState('10,000-50,000');
  const [proposalTypes, setProposalTypes] = useState(PROPOSAL_TYPES.join(', ')); const [decisionMaking, setDecisionMaking] = useState(DECISIONS[0]);
  const [result, setResult] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const generate = async () => { setLoading(true); setError(''); setResult(''); try { const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ daoPurpose, governanceModel, tokenHolders, proposalTypes, decisionMaking }) }); const data = await res.json(); if (!res.ok) throw new Error(data.error); setResult(data.result); } catch (e: any) { setError(e.message); } finally { setLoading(false); } };
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white font-sans"><div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">🏛️ AI DAO Governance Proposal</h1><p className="text-gray-400 mb-8">Write detailed DAO governance proposals with AI</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {[{ label: 'DAO Purpose', value: daoPurpose, setter: setDaoPurpose, options: PURPOSES }, { label: 'Governance Model', value: governanceModel, setter: setGovernanceModel, options: MODELS }, { label: 'Decision Making', value: decisionMaking, setter: setDecisionMaking, options: DECISIONS }].map(({ label, value, setter, options }) => (<div key={label}><label className="block text-sm text-gray-300 mb-2 font-medium">{label}</label><select value={value} onChange={e => setter(e.target.value)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500">{options.map(o => <option key={o}>{o}</option>)}</select></div>))}
        <div><label className="block text-sm text-gray-300 mb-2 font-medium">Token Holders</label><input value={tokenHolders} onChange={e => setTokenHolders(e.target.value)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500" /></div>
        <div><label className="block text-sm text-gray-300 mb-2 font-medium">Proposal Types</label><input value={proposalTypes} onChange={e => setProposalTypes(e.target.value)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500" /></div>
      </div>
      <button onClick={generate} disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-semibold py-4 rounded-xl transition-all mb-8">{loading ? '🏛️ Writing Proposal...' : '✨ Generate DAO Proposal'}</button>
      {error && <div className="bg-red-900/40 border border-red-500/50 rounded-xl p-4 text-red-300 mb-6">{error}</div>}
      {result && <div className="bg-[#111827] border border-purple-500/30 rounded-2xl p-8"><pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-300">{result}</pre></div>}
    </div></div>
  );
}
