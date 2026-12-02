/**
 * Dynamic metrics calculator for Investor & Founder dashboards
 */

export const calculateInvestorMetrics = (startups, investmentRequests, savedIds) => {
  const totalFundingNum = startups.reduce((acc, s) => acc + (s.fundingValue || 0), 0);
  const avgGrowthNum =
    startups.length > 0
      ? Math.round(
          startups.reduce((acc, s) => acc + (s.growthValue || 0), 0) / startups.length
        )
      : 0;
  const avgRatingNum =
    startups.length > 0
      ? (
          startups.reduce((acc, s) => acc + (s.rating || 0), 0) / startups.length
        ).toFixed(1)
      : '0.0';

  const activePipelineDeals = investmentRequests.filter((r) => r.status !== 'Rejected');
  const totalInvestedNum = investmentRequests
    .filter((r) => r.status === 'Invested' || r.status === 'Negotiation')
    .reduce((acc, r) => acc + (r.amountValue || 0), 0);

  return {
    totalStartups: startups.length,
    totalFundingNum,
    formattedTotalFunding: `$${(totalFundingNum / 1000000).toFixed(1)}M`,
    avgGrowthNum,
    avgRatingNum,
    savedCount: savedIds.length,
    activePipelineCount: activePipelineDeals.length,
    totalInvestedNum,
    formattedInvested: `$${(totalInvestedNum / 1000000).toFixed(1)}M`,
  };
};

export const calculatePortfolioMonthlyRevenue = (startups) => {
  const monthTotals = new Map();

  startups.forEach((startup) => {
    const history = startup.monthlyRevenueHistory || [];
    history.forEach((point) => {
      monthTotals.set(
        point.month,
        (monthTotals.get(point.month) || 0) + (Number(point.revenue) || 0)
      );
    });
  });

  return Array.from(monthTotals.entries()).map(([month, revenue]) => ({
    month,
    revenue,
  }));
};

export const calculateFounderMetrics = (founderStartup, investmentRequests) => {
  if (!founderStartup) {
    return {
      valuation: '$0',
      totalFunding: '$0',
      target: '$0',
      revenue: '$0',
      requestsCount: 0,
      acceptedCount: 0,
      profileViews: 0,
    };
  }

  const incomingRequests = investmentRequests.filter(
    (r) => r.startupId === founderStartup.id
  );
  const acceptedRequests = incomingRequests.filter(
    (r) => r.status !== 'Interested' && r.status !== 'Rejected'
  );

  return {
    valuation: founderStartup.valuation || '$0',
    totalFunding: founderStartup.funding || '$0',
    target: founderStartup.fundingTarget
      ? `$${(founderStartup.fundingTarget / 1000000).toFixed(1)}M`
      : '$0',
    revenue: founderStartup.revenue || '$0',
    requestsCount: incomingRequests.length,
    acceptedCount: acceptedRequests.length,
    profileViews: 1420 + incomingRequests.length * 45,
  };
};

export const getSectorDistribution = (startups) => {
  const categoryStats = startups.reduce((acc, s) => {
    acc[s.category] = (acc[s.category] || 0) + (s.fundingValue || 0);
    return acc;
  }, {});

  const total = Object.values(categoryStats).reduce((a, b) => a + b, 0) || 1;

  return Object.entries(categoryStats)
    .map(([sector, amount]) => ({
      sector,
      amount,
      amountMillions: Number((amount / 1000000).toFixed(1)),
      formattedAmount: `$${(amount / 1000000).toFixed(1)}M`,
      percentage: Math.round((amount / total) * 100),
    }))
    .sort((a, b) => b.amount - a.amount);
};
