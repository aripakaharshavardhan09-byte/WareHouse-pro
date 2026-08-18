import { DecisionResponse } from '@/types';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function queryGeminiDecisionEngine(userQuery: string): Promise<DecisionResponse> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return queryWarehouseDecisionEngine(userQuery);
  }


  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `You are SmartFulfill X AI Warehouse Copilot & Operational Decision Engine.
You monitor an automated 3D warehouse command center.

Current Operational Context:
- Total Orders Today: 248 (Fulfillment SLA: 96.8%)
- Orders at Risk: 7 orders (Critical: ORD-1042 SLA cutoff in 24m, Stage: PICKING, location Zone B aisle 3; ORD-1088; ORD-1102)
- Stock Inventory Status:
  - SKU WH-1024: 12 units left (Reorder: 100) — CRITICAL
  - SKU WH-2048: 184 units (Bin A01-01-02, Zone A), 3 damaged units flagged
  - SKU WH-3096: 45 units (Reorder: 80) — LOW STOCK
  - SKU WH-4012: 0 units — OUT OF STOCK
- Congestion: Zone B (Bulk Storage) 42% high picking volume traffic bottleneck (+8.4m delay)
- Active Exceptions: EXC-104 (Damaged WH-2048), EXC-105 (ORD-1077 mismatch), EXC-106 (Missing WH-5020)

User Query: "${userQuery}"

Respond ONLY with valid raw JSON without markdown code block formatting, matching this JSON structure:
{
  "answer": "Direct, clear, authoritative 1-2 sentence response to the query",
  "evidence": ["Key data point 1", "Key data point 2"],
  "reason": "Clear operational reasoning explaining why this is happening",
  "recommendation": "Specific actionable recommendation for warehouse manager",
  "actions": [
    { "label": "ACTION BUTTON LABEL IN CAPS", "actionType": "SHOW_3D", "payload": { "targetId": "ORD-1042" } }
  ]
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    const cleanText = text.replace(/^```json\s*/i, '').replace(/^```\s*/, '').replace(/```$/, '').trim();
    const parsed = JSON.parse(cleanText);

    if (parsed && parsed.answer) {
      return {
        answer: parsed.answer,
        evidence: Array.isArray(parsed.evidence) ? parsed.evidence : [],
        reason: parsed.reason || '',
        recommendation: parsed.recommendation || '',
        actions: Array.isArray(parsed.actions) ? parsed.actions : [],
      };
    }
  } catch (err) {
    // Fallback silently to rule engine if API key or format error occurs
  }

  return queryWarehouseDecisionEngine(userQuery);
}

export function queryWarehouseDecisionEngine(userQuery: string): DecisionResponse {
  const queryLower = userQuery.toLowerCase();

  if (queryLower.includes('risk') || queryLower.includes('delayed')) {
    return {
      answer: '7 orders are currently identified at elevated SLA risk.',
      evidence: [
        'ORD-1042: SLA cutoff in 24 minutes (Stage: PICKING)',
        'ORD-1088: SLA cutoff in 45 minutes (Stage: ALLOCATED)',
        'ORD-1102: SLA cutoff in 52 minutes (Stage: INVENTORY_CHECKED)',
        'Zone B congestion causing +8.4m average picking delay'
      ],
      reason: 'ORD-1042 has the highest SLA breach probability due to pick location inside congested Zone B Aisle 3. Two items remain unpicked with less than 30 minutes remaining in delivery cutoff.',
      recommendation: 'Prioritize ORD-1042 for immediate priority pick and reallocate picking task to Picker P-04 in clear adjacent Aisle 2.',
      actions: [
        { label: 'START PRIORITY PICK', actionType: 'PRIORITY_PICK', payload: { orderId: 'ORD-1042' } },
        { label: 'SHOW IN 3D', actionType: 'SHOW_3D', payload: { targetId: 'ORD-1042' } },
        { label: 'VIEW ORDER', actionType: 'VIEW_ORDER', payload: { orderId: 'ORD-1042' } }
      ]
    };
  }

  if (queryLower.includes('wh-2048') || queryLower.includes('location')) {
    return {
      answer: 'SKU WH-2048 (High-Performance Industrial Sensors) is located in Zone A, Rack A-01, Bin A01-01-02.',
      evidence: [
        'Available Stock: 184 units',
        'Reserved Stock: 42 units',
        'Damaged Stock: 3 units',
        'Daily Demand: 38 units/day (4.8 days remaining)'
      ],
      reason: 'SKU WH-2048 is categorized as Class A High-Demand inventory. 3 damaged units were flagged during yesterday’s QC inspection at Bin A01-01-02.',
      recommendation: 'Schedule automated replenishment of 250 units from Reserve Zone D and dispatch quarantine inspection for damaged units.',
      actions: [
        { label: 'SHOW IN 3D', actionType: 'SHOW_3D', payload: { targetId: 'A01-01-02' } },
        { label: 'CREATE REPLENISHMENT', actionType: 'REPLENISH', payload: { sku: 'WH-2048', qty: 250 } }
      ]
    };
  }

  if (queryLower.includes('low') || queryLower.includes('stockout') || queryLower.includes('reorder')) {
    return {
      answer: '4 SKUs have dropped below reorder threshold or require stock replenishment.',
      evidence: [
        'SKU WH-1024: 12 units remaining (Reorder level: 100) — CRITICAL',
        'SKU WH-2048: 184 units (Reorder level: 200) — LOW STOCK',
        'SKU WH-3096: 45 units (Reorder level: 80) — LOW STOCK',
        'SKU WH-4012: 0 units — OUT OF STOCK'
      ],
      reason: 'High order velocity over the last 6 hours depleted Bin A02-04 faster than standard reorder cycle.',
      recommendation: 'Approve bulk replenishment purchase orders for WH-1024 (300 units) and WH-4012 (500 units).',
      actions: [
        { label: 'CREATE REPLENISHMENT', actionType: 'REPLENISH', payload: { sku: 'WH-1024', qty: 300 } },
        { label: 'GO TO INVENTORY', actionType: 'NAVIGATE', payload: { route: '/inventory' } }
      ]
    };
  }

  if (queryLower.includes('congested') || queryLower.includes('zone') || queryLower.includes('bottleneck')) {
    return {
      answer: 'Zone B (Bulk Storage) is currently experiencing 42% high picking volume congestion.',
      evidence: [
        'Average picking delay: 8.4 minutes',
        'Affected active orders: 12 orders',
        '3 Forklifts operating concurrently in Aisle B-03'
      ],
      reason: 'Multiple high-priority orders with items in Rack B-03 created a localized traffic bottleneck.',
      recommendation: 'Re-route 6 picking tasks to secondary picker P-04 and temporarily restrict AGV automated transport in Aisle B-03.',
      actions: [
        { label: 'SHOW CONGESTION HEATMAP', actionType: 'SET_VIEW_MODE', payload: { mode: 'CONGESTION' } },
        { label: 'APPLY REROUTE', actionType: 'APPLY_REROUTE', payload: { zone: 'ZONE-B' } }
      ]
    };
  }

  if (queryLower.includes('damaged') || queryLower.includes('exception') || queryLower.includes('mismatch')) {
    return {
      answer: '3 active inventory exceptions require operations manager resolution.',
      evidence: [
        'EXC-104: 3 Damaged units of SKU WH-2048 at Bin A01-01-02',
        'EXC-105: Quantity mismatch (-2 units) for ORD-1077 at Bin B02-04-01',
        'EXC-106: Missing SKU WH-5020 at Bin C01-02-03'
      ],
      reason: 'Physical count mismatch detected during picking pass; affected allocation frozen to prevent fulfillment errors.',
      recommendation: 'Search alternate stock bin B-14 for SKU WH-5020 and freeze ORD-1077 allocation pending manager review.',
      actions: [
        { label: 'RESOLVE EXCEPTIONS', actionType: 'NAVIGATE', payload: { route: '/exceptions' } },
        { label: 'SEARCH ALTERNATE STOCK', actionType: 'SEARCH_ALT_STOCK', payload: { sku: 'WH-5020' } }
      ]
    };
  }

  // Default fallback summary response
  return {
    answer: 'SmartFulfill X Operational Engine reports overall warehouse status is STABLE (Health Score: 87/100).',
    evidence: [
      '248 Total Orders Today | 96.8% Fulfillment Rate',
      '7 Orders At Risk (Primary cause: Zone B congestion)',
      '4 SKUs Low Stock | 3 Exceptions Pending Resolution'
    ],
    reason: 'Fulfillment throughput is exceeding target (45 picks/hr), but Zone B picking bottlenecks are introducing SLA risks on 7 orders.',
    recommendation: 'Execute Smart Allocation on ORD-1042 and view congestion heatmap to rebalance picking tasks.',
    actions: [
      { label: 'SHOW 3D WAREHOUSE', actionType: 'NAVIGATE', payload: { route: '/' } },
      { label: 'RUN HACKATHON DEMO', actionType: 'NAVIGATE', payload: { route: '/demo' } }
    ]
  };
}

