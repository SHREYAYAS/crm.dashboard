// pages/api/stats.js

export default function handler(req, res) {
  const crmData = {
    kpis: [
      { id: 1, title: 'New Leads', value: '120' },
      { id: 2, title: 'Revenue (MTD)', value: '$45,231' },
      { id: 3, title: 'Deals Closed', value: '82' },
      { id: 4, title: 'Conversion Rate', value: '21.2%' },
    ],
    salesPipeline: {
      labels: ['Leads', 'Qualified', 'Proposal', 'Negotiation', 'Closed'],
      datasets: [
        {
          label: 'Deal Stage',
          data: [120, 90, 65, 40, 30],
          backgroundColor: 'rgba(54, 162, 235, 0.6)',
          borderColor: 'rgba(54, 162, 235, 1)',
        },
      ],
    },
    leadSources: {
      labels: ["Website", "Referrals", "Paid Ads", "Events", "Other"],
      datasets: [
        {
          label: "Sources",
          data: [45, 25, 15, 10, 5],
          backgroundColor: [
            "rgba(59, 130, 246, 0.6)", // blue
            "rgba(16, 185, 129, 0.6)", // green
            "rgba(234, 179, 8, 0.6)",  // amber
            "rgba(99, 102, 241, 0.6)", // indigo
            "rgba(239, 68, 68, 0.6)",  // red
          ],
          borderColor: [
            "rgba(59, 130, 246, 1)",
            "rgba(16, 185, 129, 1)",
            "rgba(234, 179, 8, 1)",
            "rgba(99, 102, 241, 1)",
            "rgba(239, 68, 68, 1)",
          ],
          borderWidth: 1,
        },
      ],
    },
    topDeals: [
      { id: 1, name: 'Alpha Corp', value: 15000, stage: 'Proposal' },
      { id: 2, name: 'Beta LLC', value: 8500, stage: 'Negotiation' },
      { id: 3, name: 'Gamma Inc', value: 12000, stage: 'Qualified' },
      { id: 4, name: 'Delta Solutions', value: 22000, stage: 'Proposal' },
      { id: 5, name: 'Epsilon Partners', value: 5000, stage: 'Negotiation' },
    ],
    leadSources: {
      labels: ['Organic Search', 'Referral', 'Social Media', 'Paid Ads'],
      datasets: [
        {
          label: 'Lead Source',
          data: [45, 25, 15, 15],
          backgroundColor: [
            'rgba(75, 192, 192, 0.6)',
            'rgba(54, 162, 235, 0.6)',
            'rgba(255, 206, 86, 0.6)',
            'rgba(255, 99, 132, 0.6)',
          ],
        },
      ],
    },
  };

  res.status(200).json(crmData);
}