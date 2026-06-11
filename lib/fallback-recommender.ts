import { FinancialProfile, BankSchemeResponse, BankSchemeRecommendation } from './gemini';

/**
 * Fallback recommender that provides realistic, personalized banking scheme recommendations
 * when Gemini API is completely overloaded or down.
 */
export function getBankSchemeRecommendationsFallback(
  profile: FinancialProfile
): BankSchemeResponse {
  console.log('[Fallback Recommender] Generating bank schemes using rule-based recommendation engine...');

  const risk = profile.riskTolerance || 'medium';
  const age = profile.age || 30;
  const income = profile.monthlyIncome || 50000;
  const savings = profile.monthlySavings || 15000;

  const recommendations: BankSchemeRecommendation[] = [];

  // 1. Recommendation 1: High Interest Savings / FD Account
  const focusBanks = profile.requestedBanks && profile.requestedBanks.length > 0
    ? profile.requestedBanks
    : ['SBI', 'ICICI Bank', 'HDFC Bank'];
  const primaryBank = focusBanks[0];

  recommendations.push({
    schemeName: `${primaryBank} High-Yield Fixed Deposit`,
    bankName: primaryBank,
    description: `A secure term deposit offering assured returns and high liquidity, tailored for stable wealth accumulation.`,
    benefits: [
      'Flexible tenure options ranging from 7 days to 10 years.',
      'Loan/Overdraft facility available up to 90% of the deposit amount.',
      'Additional 0.50% interest rate benefit for Senior Citizens (above 60 years).'
    ],
    eligibility: [
      'All resident individuals, HUFs, and partnership firms.',
      'Minimum deposit amount of ₹1,000.'
    ],
    expectedReturns: age >= 60 ? '7.50% p.a.' : '7.00% p.a.',
    lockInPeriod: 'None (Premature withdrawal allowed with minor penalty)',
    riskLevel: 'low',
    recommendationReason: `Since you have a ${risk} risk tolerance, having a portion of your monthly savings of ₹${savings} in an assured term deposit provides a solid risk-free foundation.`
  });

  // 2. Recommendation 2: Government Tax-Saving / Wealth Scheme
  if (age < 50) {
    recommendations.push({
      schemeName: 'Public Provident Fund (PPF)',
      bankName: 'Government of India (via ' + primaryBank + ')',
      description: 'A long-term, government-backed savings scheme offering excellent tax benefits and guaranteed returns.',
      benefits: [
        'Tax-free returns: Interest earned and maturity amount are completely exempt from tax (E-E-E status).',
        'Tax deduction up to ₹1.5 Lakhs per annum under Section 80C.',
        'Extremely safe investment backed by the Central Government.'
      ],
      eligibility: [
        'Resident Indian citizens.',
        'One account per individual (minimum deposit ₹500/year, max ₹1.5 Lakhs/year).'
      ],
      expectedReturns: '7.1% p.a. (compounded annually)',
      lockInPeriod: '15 Years (Partial withdrawals allowed after 5 years)',
      riskLevel: 'low',
      recommendationReason: 'Excellent fit for your long-term wealth goal. The Triple Tax-Exempt status will optimize your net returns on your monthly income of ₹' + income + '.'
    });
  } else {
    recommendations.push({
      schemeName: 'Senior Citizens Savings Scheme (SCSS)',
      bankName: 'Government of India (via ' + primaryBank + ')',
      description: 'A government-sponsored savings program offering high regular income and absolute safety for retirees.',
      benefits: [
        'Quarterly interest payouts to provide regular income flow.',
        'Tax benefit under Section 80C on the invested amount.',
        'Maximum investment limit of ₹30 Lakhs.'
      ],
      eligibility: [
        'Individuals aged 60 years or above.',
        'Retirees aged 55-60 years under special retirement rules.'
      ],
      expectedReturns: '8.2% p.a. (payable quarterly)',
      lockInPeriod: '5 Years (Extendable by 3 years)',
      riskLevel: 'low',
      recommendationReason: 'Given your age of ' + age + ', prioritizing capital protection and high quarterly interest payouts is the optimal strategy.'
    });
  }

  // 3. Recommendation 3: Risk-aligned investment
  if (risk === 'low') {
    recommendations.push({
      schemeName: `${primaryBank} Recurring Deposit (RD)`,
      bankName: primaryBank,
      description: 'A monthly investment plan that allows you to build savings systematically by investing a fixed amount every month.',
      benefits: [
        'Encourages disciplined savings habit with monthly contributions.',
        'Interest rate locked in for the entire tenure of the deposit.',
        'Nomination facility and joint account options available.'
      ],
      eligibility: [
        'Resident individuals and minors (via guardians).',
        'Minimum monthly installment of ₹100.'
      ],
      expectedReturns: '6.85% p.a.',
      lockInPeriod: 'Minimum 12 Months',
      riskLevel: 'low',
      recommendationReason: `Allows you to systematically invest ₹${Math.floor(savings * 0.4)} of your ₹${savings} monthly savings without exposing your capital to any market volatility.`
    });
  } else if (risk === 'medium') {
    recommendations.push({
      schemeName: 'SBI Equity Hybrid Fund (Direct Growth)',
      bankName: 'SBI Mutual Fund',
      description: 'An open-ended hybrid scheme investing in both equity and debt instruments to deliver steady growth with lower volatility.',
      benefits: [
        'Balanced asset allocation: ~65-80% in equities and ~20-35% in debt/fixed income.',
        'Professional management by fund managers to optimize risk-adjusted returns.',
        'Lower downside risk compared to pure equity mutual funds.'
      ],
      eligibility: [
        'Resident individuals, NRIs, and institutional investors.',
        'Minimum SIP of ₹500 or one-time lump sum of ₹5,000.'
      ],
      expectedReturns: '11.5% - 13.0% p.a. (projected / historical)',
      lockInPeriod: 'None (Exit load of 1% applies if redeemed within 1 year)',
      riskLevel: 'medium',
      recommendationReason: `Matches your medium risk profile perfectly. It provides equity exposure for wealth growth while keeping a debt cushion to control volatility.`
    });
  } else {
    // High risk
    recommendations.push({
      schemeName: 'ICICI Prudential Bluechip Fund (Direct Growth)',
      bankName: 'ICICI Prudential Mutual Fund',
      description: 'A diversified equity mutual fund investing primarily in large-cap companies with a track record of stable performance.',
      benefits: [
        'Exposure to India\'s top 100 bluechip companies by market capitalization.',
        'High growth potential over a long-term horizon (5+ years).',
        'High liquidity with daily NAV publishing.'
      ],
      eligibility: [
        'Resident individuals, NRIs, and institutional investors.',
        'Minimum SIP of ₹100.'
      ],
      expectedReturns: '14.0% - 16.5% p.a. (projected / historical)',
      lockInPeriod: 'None',
      riskLevel: 'high',
      recommendationReason: `Since you indicated a high risk tolerance and have a healthy monthly savings margin of ₹${savings}, this fund is designed to compound your wealth rapidly by investing in market leaders.`
    });
  }

  // Summary and Advice
  const summary = `Based on your profile (Age: ${age}, Income: ₹${income}, Savings: ₹${savings}, Risk: ${risk.toUpperCase()}), we recommend a diversified portfolio. We suggest allocating ~40% to secure term deposits (e.g., FDs) for liquidity and safety, ~40% to tax-advantaged accounts (e.g., PPF or SCSS), and the remaining ~20% to risk-aligned mutual funds for wealth growth.`;

  const additionalAdvice = `1. Ensure you have an emergency fund covering at least 6 months of expenses (approx. ₹${Math.floor((income - savings) * 6)}) in a highly liquid savings account.
2. Consider purchasing comprehensive Health Insurance and Term Life Insurance if you have dependents.
3. Review your portfolio every 6 months to rebalance back to your target asset allocation as market values change.`;

  return {
    recommendations,
    summary,
    additionalAdvice
  };
}
