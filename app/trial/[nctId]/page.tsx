'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { trialData as staticData } from './data'

const tabs = [
  'Trial Snapshot','Critical Analysis','MoA Visualizer','Patient Segment',
  'Data Readouts','Addressable Pool','Market Size','Competitive Matrix',
  'Scenario Dashboard','Deal Intelligence','KOL Commentary','Alerts'
]

export default function Page() {
  const { nctId } = useParams()
  const [data, setData] = useState<any>(null)
  const [source, setSource] = useState<'supabase'|'static'|'loading'>('loading')
  const [tab, setTab] = useState(0)

  useEffect(() => {
    async function fetch() {
      try {
        const { data: trial } = await supabase.from('trials').select('*').eq('nct_id', nctId).single()
        if (!trial) throw new Error('not found')
        const [s,r,p,pool,c,sc,de,k,al] = await Promise.all([
          supabase.from('trial_snapshots').select('*').eq('trial_id', trial.id).single(),
          supabase.from('data_readouts').select('*').eq('trial_id', trial.id),
          supabase.from('patient_segments').select('*').eq('trial_id', trial.id),
          supabase.from('addressable_pools').select('*').eq('trial_id', trial.id),
          supabase.from('competitive_matrix').select('*').eq('trial_id', trial.id),
          supabase.from('scenarios').select('*').eq('trial_id', trial.id),
          supabase.from('deal_intelligence').select('*').eq('trial_id', trial.id).single(),
          supabase.from('kol_commentary').select('*').eq('trial_id', trial.id),
          supabase.from('alerts').select('*').eq('trial_id', trial.id),
        ])
        setData({ trial, snapshot: s.data, readouts: r.data||[], patientSegments: p.data||[], pools: pool.data||[], competitive: c.data||[], scenarios: sc.data||[], deal: de.data, kols: k.data||[], alerts: al.data||[] })
        setSource('supabase')
      } catch (e) {
        setData({
          trial: { nct_id: staticData.nctId, trial_name: staticData.trialId, drug: staticData.drug, sponsor: staticData.sponsor, indication: staticData.indication, phase: staticData.phase, status: staticData.status, enrollment_target: staticData.enrollment.target, enrollment_current: staticData.enrollment.current, primary_endpoint: staticData.primaryEndpoint, design: staticData.design },
          snapshot: { arms: staticData.arms, design_score: staticData.designScore },
          readouts: [{ phase: 'IIa', orr: staticData.dataReadouts.phase2a.orr, dcr: staticData.dataReadouts.phase2a.dcr, mpfs: staticData.dataReadouts.phase2a.mpfs }, ...staticData.dataReadouts.phase2b.metrics.map((m: any) => ({ phase: 'IIb', cohort: m.label, orr: null, dcr: null, mos: null }))],
          patientSegments: [{ incident_cases: staticData.patientSegment.incidentCases, pd_l1_share: staticData.patientSegment.pdL1Share, current_soc_mos: staticData.patientSegment.currentSoC }],
          pools: staticData.addressablePool.geography.map((g: any) => ({ region: g.region, annual_cases: g.cases })),
          competitive: staticData.competitiveMatrix.rows,
          scenarios: staticData.scenarios.map((s: any) => ({ scenario_name: s.name, probability: null, metrics: s.metrics })),
          deal: { acquisition_probability: staticData.dealIntelligence.acquisitionProbability, likely_acquirer: staticData.dealIntelligence.likelyAcquirer, takeout_value: staticData.dealIntelligence.takeoutValue, comparables: staticData.dealIntelligence.comparables, cap_table: { company: staticData.dealIntelligence.capTable.company } },
          kols: staticData.kolCommentary.quotes.map((q: any) => ({ quote: q.text, author: q.author })),
          alerts: staticData.alerts.active,
        })
        setSource('static')
      }
    }
    fetch()
  }, [nctId])

  if (!data) return <div className="p-8 text-center">Loading...</div>

  const { trial, snapshot, readouts, patientSegments, pools, competitive, scenarios, deal, kols, alerts } = data
  const p2a = readouts.find((x: any) => x.phase === 'IIa')
  const p2b = readouts.filter((x: any) => x.phase === 'IIb')
  const ps = patientSegments[0]

  const C = ({ t: ti, v, c: ca }: any) => (
    <div className="bg-white border border-neutral-200 rounded-lg p-4">
      <div className="text-xs font-medium text-neutral-500 mb-2">{ti}</div>
      {v != null ? <div className="text-2xl font-medium tabular-nums">{v}</div> : <div className="text-sm text-neutral-400 italic">No data</div>}
      {ca && <div className="text-xs text-neutral-400 mt-1">{ca}</div>}
    </div>
  )
  const R = ({ l, v }: any) => <div className="flex justify-between py-2 border-b border-neutral-100 text-sm"><span className="text-neutral-500">{l}</span><span className="font-medium">{v ?? 'No public data'}</span></div>
  const H = ({ c }: any) => <h2 className="text-sm font-medium mt-8 mb-4 pb-2 border-b border-neutral-200">{c}</h2>

  const panels = [
    <div key={0}><div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"><C t="NCT ID" v={trial.nct_id}/><C t="Phase" v={trial.phase}/><C t="Status" v={trial.status}/><C t="Enrollment" v={`${trial.enrollment_current}/${trial.enrollment_target}`} c={`Target: ${trial.enrollment_target}`}/></div><H c="Identity"/><R l="Drug" v={trial.drug}/><R l="Sponsor" v={trial.sponsor}/><R l="Indication" v={trial.indication}/><R l="Endpoint" v={trial.primary_endpoint}/><R l="Design" v={trial.design}/>{snapshot?.arms&&<><H c="Arms"/>{snapshot.arms.map((a:any,i:number)=><R key={i} l={a.name} v={a.regimen}/>)}</>}</div>,
    <div key={1}><H c="What Works"/><R l="Target" v="LAG-3 + PD-1 synergy"/><R l="Cohort" v="Addresses KEYNOTE-048 gap"/><H c="Missing"/><R l="Cohort B" v="Single-arm, no control"/><R l="Blinding" v="Open-label bias risk"/><H c="Regulatory"/><R l="FDA" v="Fast Track (April 2021)"/></div>,
    <div key={2}>
      <H c="Mechanism of Action: LAG-3 + PD-1 Dual Blockade"/>
      <div className="flex flex-wrap items-center gap-3 my-6">
        {[
          { name: 'APC Activation', detail: 'Efti binds MHC-II on dendritic cells' },
          { name: 'T-cell Priming', detail: 'Enhanced CD8+ activation in tumor' },
          { name: 'Dual Blockade', detail: 'Pembro (PD-1) + Efti (LAG-3)' },
          { name: 'Tumor Killing', detail: 'Restored cytotoxic function' },
        ].map((step, i, arr) => (
          <div key={i} className="flex items-center gap-3">
            <div className="bg-white border border-neutral-200 rounded-lg px-5 py-4 text-sm font-medium text-center shadow-sm min-w-[140px]">
              <div>{step.name}</div>
              <div className="text-xs text-neutral-500 font-normal mt-1">{step.detail}</div>
            </div>
            {i < arr.length - 1 && <span className="text-neutral-400 text-xl">→</span>}
          </div>
        ))}
      </div>
      <H c="Why This Matters for HNSCC"/>
      <div className="bg-white border border-neutral-200 rounded-lg p-4">
        <R l="PD-L1 CPS <1% Population" v="~55% of 1L R/M HNSCC; historically cold to anti-PD-1"/>
        <R l="LAG-3 Expression" v="Correlates with PD-1 resistance; 40-60% in HNSCC"/>
        <R l="Preclinical Synergy" v="Efti + anti-PD-1 showed enhanced TIL infiltration"/>
      </div>
    </div>,
    <div key={3}><div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"><C t="Global Cases" v={ps?.incident_cases?.toLocaleString()}/><C t="PD-L1 <1%" v={ps?.pd_l1_share?`${ps.pd_l1_share}%`:null}/><C t="SoC mOS" v={ps?.current_soc_mos?`${ps.current_soc_mos}mo`:null}/></div><H c="Benchmarks"/><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b"><th className="text-left py-2 text-xs text-neutral-500">Trial</th><th className="text-left py-2 text-xs text-neutral-500">Regimen</th><th className="text-left py-2 text-xs text-neutral-500">mOS</th></tr></thead><tbody>{competitive.map((r:any,i:number)=><tr key={i} className={`border-b ${r.competitor_trial?.includes('TACTI-003')||r.trial?.includes('TACTI-003')?'bg-blue-50':''}`}><td className="py-2 font-medium">{r.competitor_trial||r.trial}</td><td className="py-2">{r.regimen}</td><td className="py-2">{r.mos}</td></tr>)}</tbody></table></div></div>,
    <div key={4}>{p2a&&<><div className="grid grid-cols-3 gap-4 mb-6"><C t="ORR" v={`${p2a.orr}%`}/><C t="DCR" v={`${p2a.dcr}%`}/><C t="mPFS" v={`${p2a.mpfs}mo`}/></div></>}{p2b.length>0&&<><H c="Phase IIb"/>{p2b.map((r:any,i:number)=><div key={i} className="mb-4"><div className="text-xs font-medium text-neutral-500 mb-2">{r.cohort}</div><R l="ORR" v={r.orr?`${r.orr}%`:null}/><R l="DCR" v={r.dcr?`${r.dcr}%`:null}/><R l="mOS" v={r.mos?`${r.mos}mo`:null}/></div>)}</>}<H c="Biomarkers"/><R l="LAG-3" v="Exploratory"/><R l="HPV" v="Responses regardless"/></div>,
    <div key={5}><div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">{pools.map((p:any,i:number)=><C key={i} t={p.region} v={p.annual_cases?.toLocaleString()}/>)}</div>{pools[0]?.eligibility_funnel&&<><H c="Funnel"/>{Object.entries(pools[0].eligibility_funnel).map(([k,v],i)=><R key={i} l={k} v={String(v)}/>)}</>}</div>,
    <div key={6}><div className="grid grid-cols-3 gap-4 mb-6"><C t="US" v={null} c="Research needed"/><C t="EU5" v={null} c="Research needed"/><C t="JP+CN" v={null} c="Research needed"/></div><H c="NPV"/><R l="Discount" v={null}/><R l="Peak Sales" v={null}/></div>,
    <div key={7}><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b"><th className="text-left py-2 text-xs text-neutral-500">Trial</th><th className="text-left py-2 text-xs text-neutral-500">Regimen</th><th className="text-left py-2 text-xs text-neutral-500">Phase</th><th className="text-left py-2 text-xs text-neutral-500">mOS</th><th className="text-left py-2 text-xs text-neutral-500">Edge</th><th className="text-left py-2 text-xs text-neutral-500">Risk</th></tr></thead><tbody>{competitive.map((r:any,i:number)=><tr key={i} className={`border-b ${r.competitor_trial?.includes('TACTI-003')||r.trial?.includes('TACTI-003')?'bg-blue-50':''}`}><td className="py-2 font-medium">{r.competitor_trial||r.trial}</td><td className="py-2">{r.regimen}</td><td className="py-2">{r.phase}</td><td className="py-2">{r.mos}</td><td className="py-2">{r.key_edge||r.edge}</td><td className="py-2">{r.risk}</td></tr>)}</tbody></table></div></div>,
    <div key={8}>{scenarios.length>0?scenarios.map((s:any,i:number)=><div key={i} className="bg-white border rounded-lg p-4 mb-4"><div className="flex justify-between mb-2"><span className="text-sm font-medium">{s.scenario_name||s.name}</span><span className="text-xs bg-neutral-100 px-2 py-1 rounded">{s.probability??'No'}%</span></div>{s.metrics&&Object.entries(s.metrics).map(([k,v],j)=><R key={j} l={k} v={String(v)}/>)}</div>):<div className="text-sm text-neutral-500 italic">No scenario data</div>}</div>,
    <div key={9}><div className="grid grid-cols-3 gap-4 mb-6"><C t="Acquisition %" v={deal?.acquisition_probability}/><C t="Acquirer" v={deal?.likely_acquirer}/><C t="Value" v={deal?.takeout_value}/></div>{deal?.comparables&&<><H c="Comparables"/><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b"><th className="text-left py-2 text-xs text-neutral-500">Date</th><th className="text-left py-2 text-xs text-neutral-500">Target</th><th className="text-left py-2 text-xs text-neutral-500">Value</th></tr></thead><tbody>{deal.comparables.map((r:any,i:number)=><tr key={i} className="border-b"><td className="py-2">{r.date}</td><td className="py-2 font-medium">{r.target}</td><td className="py-2">{r.value}</td></tr>)}</tbody></table></div></>}</div>,
    <div key={10}>{kols.length>0?kols.map((q:any,i:number)=><div key={i} className="border-l-2 border-neutral-900 pl-4 my-4"><p className="text-sm text-neutral-700">"{q.quote||q.text}"</p><p className="text-xs text-neutral-400 mt-2">— {q.author}</p></div>):<div className="text-sm text-neutral-500 italic">No KOL commentary</div>}<H c="Guidelines"/><R l="NCCN" v="Pembro + chemo for CPS≥1"/><R l="ESMO" v="Unmet need in CPS<1"/></div>,
    <div key={11}>{alerts.length>0?alerts.map((a:any,i:number)=><div key={i} className="flex gap-3 bg-white border rounded-lg p-3 mb-3"><div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${a.severity==='critical'?'bg-red-500':a.severity==='positive'?'bg-green-500':'bg-amber-500'}`}/><div><div className="text-sm font-medium">{a.title}</div><div className="text-xs text-neutral-500">{a.description}</div></div></div>):<div className="text-sm text-neutral-500 italic">No alerts</div>}</div>,
  ]

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:justify-between gap-4 mb-6 pb-4 border-b border-neutral-200">
          <div><h1 className="text-xl font-medium">{trial.trial_name||trial.trial_id} ({trial.nct_id})</h1><p className="text-sm text-neutral-500 mt-1">{trial.drug} in {trial.indication} — {trial.sponsor}</p></div>
          <div className="flex gap-2"><span className="px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700">{trial.phase}</span><span className="px-2.5 py-1 rounded-md text-xs font-medium bg-neutral-100 text-neutral-700">{trial.status}</span></div>
        </div>
        {source==='static'&&<div className="mb-4 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-700">Showing cached data. Supabase connection pending — check your anon key in Project Settings → API.</div>}
        <div className="border-b border-neutral-200 mb-6 overflow-x-auto scrollbar-hide">
          <nav className="flex gap-1 min-w-max">{tabs.map((t,i)=><button key={i} onClick={()=>setTab(i)} className={`px-3 py-2 text-sm font-medium rounded-t-lg whitespace-nowrap transition-colors ${tab===i?'text-neutral-900 border-b-2 border-neutral-900':'text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100'}`}>{t}</button>)}</nav>
        </div>
        <div className="animate-[fadeIn_0.2s_ease-out]">{panels[tab]}</div>
      </div>
    </div>
  )
}
