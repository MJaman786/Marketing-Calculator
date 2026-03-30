interface Inputs {
  adSpend: string;
  revenue: string;
  clicks: string;
  impressions: string;
  customers: string;
}

export function calculateMetrics(inputs: Inputs) {
  const spend = Number(inputs.adSpend) || 0;
  const rev = Number(inputs.revenue) || 0;
  const clicks = Number(inputs.clicks) || 0;
  const imps = Number(inputs.impressions) || 0;
  const custs = Number(inputs.customers) || 0;

  const roas = spend > 0 ? (rev / spend).toFixed(2) : "0.00";
  const profit = rev - spend;
  const cac = custs > 0 ? Math.round(spend / custs) : 0;
  const ctr = imps > 0 ? ((clicks / imps) * 100).toFixed(2) : "0.00";
  const cpc = clicks > 0 ? (spend / clicks).toFixed(2) : "0.00";
  const convRate = clicks > 0 ? ((custs / clicks) * 100).toFixed(2) : "0.00";

  return {
    roas,
    profit,
    cac,
    ctr,
    cpc,
    convRate,
    spend,
    rev
  };
}

export function getInsight(roas: number, spend: number, revenue: number) {
  let text = "Enter your data to see insights.";
  let color = "bg-slate-100 text-slate-600 border-slate-200";

  if (spend > 0 && revenue > 0) {
    if (roas >= 3) {
      text = "Excellent! Your campaigns are highly profitable. Consider scaling your ad spend.";
      color = "bg-emerald-50 text-emerald-700 border-emerald-200";
    } else if (roas >= 1) {
      text = "You are breaking even or slightly profitable. Focus on improving Conversion Rate to boost margins.";
      color = "bg-amber-50 text-amber-700 border-amber-200";
    } else {
      text = "Warning: You are losing money on ad spend. Audit your targeting and creatives immediately.";
      color = "bg-rose-50 text-rose-700 border-rose-200";
    }
  }

  return { text, color };
}