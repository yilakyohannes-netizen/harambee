// ==========================================
// 1. UNIFIED EXAM DATABASE CONTAINER
// ==========================================
const examDatabase = {
    batchFour: [],
    batchFive: [],
    batchSix: []
};

// --- DATA INJECTION MATRIX ---
examDatabase.batchFour = [
	


	{
        question: "What is Environmental Economics?",
        a: "The branch of economics that studies how environmental and natural resources are developed and managed.",
        b: "The branch of economics that shows how to exploit natural resources as quickly as possible.",
        c: "The psychological study of relationships between humans and natural resources.",
        d: "All answers above are correct.",
        correct: "a"
    },
    {
        question: "Which of the following answers applies to a renewable natural resource?",
        a: "Once the renewable natural resource is used, it is gone forever.",
        b: "Renewable resources can be replenished.",
        c: "Renewable resources are costly to extract.",
        d: "Renewable resources can be harvested at any rate without harming future supplies.",
        correct: "b"
    },
    {
        question: "Which of the following answers is a non-renewable natural resource?",
        a: "Fish and cattle.",
        b: "Petroleum.",
        c: "Human Resources.",
        d: "All answers above are correct",
        correct: "b"
    },
    {
        question: "Why study environmental economics?",
        a: "To bring harmony to the economic system and the environment.",
        b: "To bring harmony to the economic system and the political system.",
        c: "To find harmony with oneself.",
        d: "To find harmony with other people",
        correct: "a"
    },
    {
        question: "When economists say a product has a high cost for a good, what does it mean?",
        a: "Good is available in large quantities to the market.",
        b: "A monopoly is supplying goods.",
        c: "Demand is very high relative to supply.",
        d: "All answers above are correct.",
        correct: "c"
    },
    {
        question: "Which item from the list below is a positive externality?",
        a: "Public Immunization.",
        b: "Traffic jams.",
        c: "A neighbor’s barking dog.",
        d: "All answers above are correct",
        correct: "a"
    },
    {
        question: "Since 1886, British Telecom supplies telephone services to citizens with a 100% market share. What kind of company is it?",
        a: "Oligopoly.",
        b: "Duopoly.",
        c: "Monopoly.",
        d: "None of the answers above is correct",
        correct: "c"
    },
    {
        question: "Which good is classified structurally as a public good?",
        a: "Military and police.",
        b: "Used car market.",
        c: "Insurance from a private company.",
        d: "Petroleum imported from a government-controlled oil field",
        correct: "a"
    },
    {
        question: "What is Cost-Benefits Analysis designed to do?",
        a: "Help an institution choose a project with lowest benefits and highest costs",
        b: "Help an institution choose a project with highest benefits and lowest costs",
        c: "Help an institution choose a project with the highest benefits and costs",
        d: "Help an institution choose a project with the lowest benefits and costs",
        correct: "b"
    },
    {
        question: "What is an open access resource?",
        a: "Property owned by everyone or characterized by an absence of ownership",
        b: "Property owned strictly by the federal government",
        c: "An LLP company owns the property exclusively",
        d: "None of the answers above is correct",
        correct: "a"
    },
    {
        question: "What is the economic meaning of equity?",
        a: "People own equally all of the society’s resources.",
        b: "Government representatives only have right to use resources.",
        c: "Law representatives only have right to use resources.",
        d: "None of the answers above is correct",
        correct: "a"
    },
    {
        question: "Which countries are characteristically big recyclers?",
        a: "Low-income countries.",
        b: "Low population countries.",
        c: "High population countries.",
        d: "High-income countries",
        correct: "d"
    },
    {
        question: "Which factor allows society to produce more goods and services?",
        a: "Financial growth.",
        b: "Economic growth.",
        c: "Population growth.",
        d: "Economic stagflation",
        correct: "b"
    },
    {
        question: "Why is the world’s population growth rate slowing down globally?",
        a: "People are becoming more educated.",
        b: "Children are expensive in both money and time.",
        c: "Governments provide little support to their people.",
        d: "Taxes are increasing over time",
        correct: "b"
    },
    {
        question: "If many industries are expanding concurrently within a country, what is occurring?",
        a: "Nothing is changing.",
        b: "The people’s welfare is decreasing.",
        c: "The mortality level is increasing.",
        d: "The economy is expanding and experiencing economic growth",
        correct: "d"
    },
    {
        question: "What is the structural impact of high market prices on society?",
        a: "Industries expand due to higher demand and price.",
        b: "Firms want to supply more products to the market.",
        c: "The high market price spurs technological progress.",
        d: "All answers above are correct",
        correct: "d"
    },
    {
        question: "What of the following is NOT true about the Environmental Kuznets Curve?",
        a: "Pollution increases initially as a country develops industry and then declines after reaching a threshold.",
        b: "In the early stages of economic growth, degradation and pollution increase, but beyond a certain level of income per capita, the trend reverses.",
        c: "High-income levels per capita automatically prevent all forms of environmental degradation.",
        d: "Economic inequality decreases over time while a country is developing, then after a certain average income is attained, inequality begins to increase.",
        correct: "d"
    },
    {
        question: "Which explanation does NOT correctly refer to the standard Environmental Kuznets Curve?",
        a: "A natural transition of economic development from agrarian economies, to heavy polluting industries, and finally to cleaner service economies.",
        b: "High-income countries export their pollution to less developed countries.",
        c: "Environmental quality is a flow variable that improves continuously over time regardless of income.",
        d: "High-income countries can afford to pay the higher pollution abatement costs",
        correct: "c"
    },
    {
        question: "One of the important implications of an Environmental Kuznets Curve (EKC) is that:",
        a: "At low levels of income, pollution does not rise with flat growth because the pollution response is weak.",
        b: "Growth and development in a country does not permanently or necessarily lead to long-run environmental degradation.",
        c: "As income falls, the willingness to pay for environmental quality rises.",
        d: "Below a threshold level of pollution, the dirtiest technology will not be used",
        correct: "b"
    },
    {
        question: "Empirical evidence shows that the amount of environmental regulation increases with income level because:",
        a: "Pollution damage gets a higher priority after society has attained basic investments in health and education.",
        b: "High-income societies have more staff and funds to enforce compliance with regulations.",
        c: "Higher income and education empower local communities to enforce tougher standards.",
        d: "All of the above answers are true",
        correct: "d"
    },
    {
        question: "What are prominent potential economic problems structural to the developing world?",
        a: "Rapid unmanaged urbanization.",
        b: "Corruption and lack of stable democracy.",
        c: "Lack of localized technical information/education.",
        d: "All answers above are correct",
        correct: "d"
    },
    {
        question: "Why do heavy manufacturing industries from developed countries relocate to developing countries?",
        a: "Developing countries have cheaper labor and lax environmental regulations.",
        b: "They want to help developing countries maximize foreign aid.",
        c: "They want to minimize global transportation pathways.",
        d: "They want to pay higher structural tariffs",
        correct: "a"
    },
    {
        question: "Why is urbanization rapidly increasing across the developing world?",
        a: "Urban areas are cheaper to live in.",
        b: "People want to be closer to friends and family.",
        c: "Urban areas have stronger government regulations.",
        d: "Urban areas tend to create and pool accessible jobs",
        correct: "d"
    },
    {
        question: "What are the core benefits if developing countries transition successfully into high-income societies?",
        a: "Their population growth rates naturally slow down.",
        b: "They acquire the capital flexibility to invest heavily in green technologies.",
        c: "They develop capacity to replenish renewable resource pools.",
        d: "All answers are correct",
        correct: "d"
    },
    {
        question: "If the government finds an endangered species living on your private property, what happens?",
        a: "The owner faces severe structural restrictions on property usage.",
        b: "The government effectively takes the property by limiting choices.",
        c: "The government usually does not compensate the owner for standard restrictions.",
        d: "All answers are correct",
        correct: "d"
    },
    {
        question: "What is a structural definition of market failure?",
        a: "Something prevents the market from allocating resources efficiently.",
        b: "Both consumers' and producers' surpluses are perfectly maximized.",
        c: "Free market individuals acting in self-interest lead to a socially desirable result.",
        d: "None of the answers is correct",
        correct: "a"
    },
    {
        question: "What represents a bundle of rights describing an owner’s privileges and limitations for a resource?",
        a: "Private goods.",
        b: "Public goods.",
        c: "Property rights.",
        d: "State-property regimes",
        correct: "c"
    },
    {
        question: "What characterizes a common-property regime?",
        a: "Individuals hold exclusive tradeable entitlements.",
        b: "Government completely owns and micro-manages the asset.",
        c: "No one owns or exercises any control over the resource.",
        d: "Property is jointly owned and managed by a specified, defined group",
        correct: "d"
    },
    {
        question: "What does market failure directly imply?",
        a: "Wastefulness or economic inefficiency.",
        b: "It lowers the costs involved in making a transaction.",
        c: "Goods are always optimally supplied by the producer.",
        d: "Consumers get the lowest possible prices and highest quantities",
        correct: "a"
    },
    {
        question: "What kind of market failure occurs if a company producing medicines also pollutes local air reservoirs?",
        a: "Asymmetric Information.",
        b: "Monopolistic Exploitation.",
        c: "Negative Externality.",
        d: "Open access property problem",
        correct: "c"
    },
    {
        question: "Which of the following is NOT a fundamental market failure category?",
        a: "Asymmetric Information.",
        b: "Monopolies.",
        c: "Externalities.",
        d: "Economies of scale",
        correct: "d"
    },
    {
        question: "When fishermen over-catch fish to a level that undermines future reproductive capacity, this is an example of:",
        a: "Asymmetric Information.",
        b: "Monopoly Power.",
        c: "Negative Externality.",
        d: "Open Access Property Problem",
        correct: "d"
    },
    {
        question: "How can a government structural authority fix open-access overexploitation problems?",
        a: "Allow a single competitive firm to monopolize the asset context.",
        b: "Create a tradeable permit or quota system.",
        c: "Prohibit all entry access to the property completely.",
        d: "All answers above are correct",
        correct: "b"
    },
    {
        question: "What is another common phrase or paradigm used to describe open-access property problems?",
        a: "Tragedy of the Commons.",
        b: "Greenhouse effect.",
        c: "Social marginal cost theory.",
        d: "All answers above are correct",
        correct: "a"
    },
    {
        question: "Which of the following properties ensures a good is NOT a source of market failure?",
        a: "The good is a public good.",
        b: "The product is strictly both rival and excludable.",
        c: "The presence of structural externalities.",
        d: "Asymmetric information configurations",
        correct: "b"
    },
    {
        question: "Market failure can explicitly occur when:",
        a: "Monopoly power controls pricing output.",
        b: "Property rights are completely undefined or un-enforced.",
        c: "Moral hazard and adverse selection complicate transactions.",
        d: "All of the above",
        correct: "d"
    },
    {
        question: "Access to a broadcast signal from a radio station is functionally classified as:",
        a: "A private good, but the station itself is a public good.",
        b: "A public good, but the station itself is a private asset.",
        c: "Both the radio station and broadcast signal are private goods.",
        d: "Both the radio station and broadcast signal are public goods",
        correct: "b"
    },
    {
        question: "Goods such as hamburgers and French fries are classic examples of:",
        a: "Rival goods.",
        b: "Non-rival goods.",
        c: "Public goods.",
        d: "Nonexclusive goods",
        correct: "a"
    },
    {
        question: "What is the main problem associated with simply prohibiting or outlawing all pollution entirely?",
        a: "The prohibition artificially lowers firm cost profiles.",
        b: "New competitive firms will rush to supply outlawed product variants.",
        c: "The complete immediate prohibition creates catastrophic job losses as industries shut down completely.",
        d: "Firms automatically stop trading permits",
        correct: "c"
    },
    {
        question: "What is an environmental 'leakage' in international trade?",
        a: "Government using command laws to mandate green technologies.",
        b: "Disputing private parties working out a coasian agreement.",
        c: "The manufacturing firms fleeing to developing nations with weak environmental laws to evade domestic compliance costs.",
        d: "The government using price mechanisms to capture externalities",
        correct: "c"
    },
    {
        question: "What is a major practical problem when using pollution lawsuits to correct externalities?",
        a: "Courts are systematically slow.",
        b: "Litigation is extremely costly.",
        c: "It requires precise proof of who caused the harm and what the specific monetary damage is.",
        d: "All answers are correct",
        correct: "d"
    },
    {
        question: "The functional distribution of income show how national income is divided between:",
        a: "Employees.",
        b: "The urban population.",
        c: "Factors of production.",
        d: "The working population exclusively",
        correct: "c"
    },
    {
        question: "When a market is contestable, incumbent firms must do what to completely avoid the entry of new competitors?",
        a: "Behave like competitive firms.",
        b: "Agree to form a cartel.",
        c: "Differentiate their product lines.",
        d: "Practice extreme price discrimination",
        correct: "a"
    },
    {
        question: "A natural monopoly exhibits a declining path over a long range of output for which metric?",
        a: "Long-run marginal cost.",
        b: "Short-run marginal cost.",
        c: "Long-run average cost.",
        d: "Short-run average cost",
        correct: "c"
    },
    {
        question: "A profit-maximizing monopolist will never operate where the market demand curve is:",
        a: "Price inelastic.",
        b: "Price elastic.",
        c: "Unit elastic.",
        d: "Infinitely elastic",
        correct: "a"
    },
    {
        question: "The structural elasticity of substitution for a standard Cobb-Douglas production function is always:",
        a: "Less than one.",
        b: "Equal to one.",
        c: "Greater than one.",
        d: "Unidentified",
        correct: "b"
    },
    {
        question: "Which of the following is explicitly classified as a Pareto-improvement?",
        a: "Redistributing initial endowments from the rich to the poor.",
        b: "Redistributing initial endowments to equate the MRS for all consumers without reducing anyone's utility.",
        c: "Introducing food rationing to ensure supplies for the poor.",
        d: "None of the above",
        correct: "b"
    },
    {
        question: "The school of thought asserting that utility can be ranked or ordered but not measured cardinally is:",
        a: "Cardinal utility theory.",
        b: "Ordinal utility theory.",
        c: "Additive utility theory.",
        d: "Transitivity theory",
        correct: "b"
    },
    {
        question: "At the specific point of inflection, where MPP is rising and APP is also rising, what is true?",
        a: "MPP < APP.",
        b: "MPP = APP.",
        c: "MPP = 0.",
        d: "MPP > APP",
        correct: "d"
    },
    {
        question: "A line showing different combinations of two inputs that produce the exact same level of output is called a(n):",
        a: "Indifference curve.",
        b: "Production possibility curve.",
        c: "Isoquant.",
        d: "Isorevenue line",
        correct: "c"
    },
    {
        question: "The demand curve that explicitly includes both the substitution and income effects via a constant money income assumption is the:",
        a: "Derived demand curve.",
        b: "Ordinary (Marshallian) demand curve.",
        c: "Compensated demand curve.",
        d: "Hicksian demand curve",
        correct: "b"
    },
    {
        question: "What is the defining trade-off analyzed inside Marris's growth maximization model of a firm?",
        a: "Trade-off between utility maximization and cost controls.",
        b: "Trade-off between the growth rate of demand and the valuation ratio for the firm.",
        c: "Trade-off between linear programming parameters.",
        d: "Trade-off between sales maximization and asset size",
        correct: "b"
    },
    {
        question: "A monopolist charging different prices for different distinct ranges or brackets of output is practicing:",
        a: "First-degree price discrimination.",
        b: "Second-degree price discrimination.",
        c: "Third-degree price discrimination.",
        d: "Perfect price discrimination",
        correct: "b"
    },
    {
        question: "When two inputs are extremely close substitutes for each other, the price elasticity of factor demand will be:",
        a: "Less elastic.",
        b: "Perfectly elastic.",
        c: "More elastic.",
        d: "Completely inelastic",
        correct: "c"
    },
    {
        question: "A profit-maximizing firm's factor demand function depends directly on:",
        a: "Factor and output prices.",
        b: "Factor prices only.",
        c: "Output prices and input use intensity.",
        d: "Factor prices and output targets",
        correct: "a"
    },
    {
        question: "When Marshallian demand functions are substituted directly back into the consumer's utility function, we obtain the:",
        a: "Profit function.",
        b: "Cost function.",
        c: "Production function.",
        d: "Indirect utility function",
        correct: "d"
    },
    {
        question: "In monopolistic competition, firms always desire to sell more output at equilibrium because:",
        a: "Price equals marginal revenue.",
        b: "Price exceeds average variable cost.",
        c: "Price exceeds marginal cost.",
        d: "Average cost is minimized",
        correct: "c"
    },
    {
        question: "The marginal rate of substitution (MRS) for two goods can be derived via:",
        a: "The slope of the indifference curve.",
        b: "The slope of the budget line.",
        c: "The ratio of the first partial derivatives of the utility function.",
        d: "Both a and c are correct",
        correct: "d"
    },
    {
        question: "The marginal propensity to consume (MPC) tracks changes in consumption relative to changes in:",
        a: "Net financial wealth.",
        b: "Total national gross output.",
        c: "Disposable income.",
        d: "Autonomous investments",
        correct: "c"
    },
    {
        question: "Producer surplus is graphically defined as the area:",
        a: "Below the supply curve and above the market price.",
        b: "Below the demand curve and above the supply curve.",
        c: "Below the demand curve and above the market price.",
        d: "Above the supply curve and below the market price",
        correct: "d"
    },
    {
        question: "Economics is fundamentally defined as the study of how society manages its:",
        a: "Unlimited resources.",
        b: "Political systems.",
        c: "Scarce resources.",
        d: "Financial money supply channels",
        correct: "c"
    },
    {
        question: "Which of the following is a clear example of a price floor mechanism?",
        a: "The legal minimum wage.",
        b: "A statutory wheat support price policy.",
        c: "Rent control limits.",
        d: "Both a and b",
        correct: "d"
    },
    {
        question: "The Marginal Propensity to Consume (MPC) is structurally bounded as:",
        a: "Always greater than 1.",
        b: "Between zero and one (0 < MPC < 1).",
        c: "Exactly equal to one in the long run.",
        d: "Always less than zero",
        correct: "b"
    },
    {
        question: "The GDP deflator is formally referred to as the:",
        a: "Explicit price deflator for national output.",
        b: "Implicit price deflator for GDP.",
        c: "Consumer price index variation index.",
        d: "Wholesale industrial index",
        correct: "b"
    },
    {
        question: "Okun's law describes the empirical short-run relationship between GDP growth and changes in:",
        a: "The interest rate.",
        b: "The unemployment rate.",
        c: "Government spending deficits.",
        d: "The inflation rate",
        correct: "b"
    },
    {
        question: "Which of the following represents the most liquid asset configuration?",
        a: "Corporate long-term bonds.",
        b: "Public equity shares.",
        c: "Cash and checkable demand deposits.",
        d: "Fixed-term saving deposits",
        correct: "c"
    },
    {
        question: "Investment spent on goods that businesses set aside in storage yards or warehouses is called:",
        a: "Inventory investment.",
        b: "Residential investment.",
        c: "Business fixed investment.",
        d: "Autonomous tracking investment",
        correct: "a"
    },
    {
        question: "The Mundell-Fleming model represents a structural adaptation of the IS-LM framework tailored for a:",
        a: "Large closed economy.",
        b: "Small open economy.",
        c: "Small completely closed economy.",
        d: "Large non-trading economy",
        correct: "b"
    },
    {
        question: "An expansionary monetary policy in a standard closed IS-LM framework:",
        a: "Raises interest rates and raises income.",
        b: "Raises interest rates and lowers income.",
        c: "Lowers interest rates and raises income.",
        d: "Lowers interest rates and lowers income",
        correct: "c"
    },
    {
        question: "The total amount households, firms, and the government intend to spend on goods and services is called:",
        a: "Planned expenditure.",
        b: "Actual expenditure.",
        c: "Unplanned structural inventory surplus.",
        d: "Realized output balance",
        correct: "a"
    },
    {
        question: "A closed-economy aggregate demand curve shifts rightward due directly to an increase in:",
        a: "The overall cost of production inputs.",
        b: "The general price level.",
        c: "The money supply.",
        d: "Autonomous corporate taxes",
        correct: "c"
    },
    {
        question: "Aggregate supply maps the relationship between the quantity of goods and services supplied and the:",
        a: "General price level.",
        b: "Aggregate real income output level.",
        c: "Real interest rate structure.",
        d: "Input use intensity index",
        correct: "a"
    },
    {
        question: "Government purchases and tax rates are the main exogenous variables of:",
        a: "Price and trade policy.",
        b: "Monetary policy.",
        c: "Fiscal policy.",
        d: "Exchange rate control setups",
        correct: "c"
    },
    {
        question: "Equilibrium inside the money market directly determines which macroeconomic variable parameter?",
        a: "The long-run structural output level.",
        b: "The short-run nominal interest rate.",
        c: "The technology constant factor.",
        d: "The net foreign export balances",
        correct: "b"
    },
    {
        question: "In an open economy, when net exports (NX) are greater than zero, the country has a:",
        a: "Trade deficit.",
        b: "Balanced trade position.",
        c: "Trade surplus.",
        d: "Capital account deficit",
        correct: "c"
    },
    {
        question: "According to the short-run Phillips curve, policymakers control aggregate demand to navigate a trade-off between:",
        a: "Inflation and unemployment.",
        b: "Inflation and productivity growth.",
        c: "Interest rates and exchange rates.",
        d: "Balanced growth and structural structural parameters",
        correct: "a"
    },
    {
        question: "According to the Solow model, when technological progress causes output, capital, and effective labor to grow together at the same rate in steady state, it is called:",
        a: "Upward erratic growth.",
        b: "Unbalanced growth paths.",
        c: "Balanced growth.",
        d: "Endogenous structural divergence",
        correct: "c"
    },
    {
        question: "When savings behavior is positively related to the interest rate, a rightward shift in the investment schedule increases:",
        a: "The interest rate and the total volume of investment/savings.",
        b: "Government expenditure profiles exclusively.",
        c: "The nominal exchange rate alignment.",
        d: "The velocity parameter of currency cycles",
        correct: "a"
    },
    {
        question: "The Fisher effect describes a strict one-for-one relationship between:",
        a: "The inflation rate and the nominal interest rate.",
        b: "The inflation rate and the real interest rate.",
        c: "The money supply growth rate and real output growth.",
        d: "The unemployment rate and structural real wages",
        correct: "a"
    },
    {
        question: "If a nation's real exchange rate is high, it implies that:",
        a: "Domestic goods are relatively cheap compared to foreign goods.",
        b: "Foreign goods are relatively cheap compared to domestic goods.",
        c: "Domestic goods are relatively expensive compared to foreign goods.",
        d: "Both b and c",
        correct: "d"
    },
    {
        question: "In a classical mixed economy archetype, core economic allocation problems are solved by:",
        a: "The state planning apparatus exclusively.",
        b: "The decentralized market mechanism alone.",
        c: "A combination of government intervention and the market system.",
        d: "Traditional ancestral allocation customs",
        correct: "c"
    },
    {
        question: "If we subtract the value of capital depreciation from Gross Domestic Product (GDP) and adjust for net factor income from abroad, we obtain:",
        a: "Net National Product (NNP).",
        b: "National Income (NI).",
        c: "Gross National Product (GNP).",
        d: "Personal Disposable Income",
        correct: "a"
    },
    {
        question: "The most widely accepted measure of the standard of living across a country is:",
        a: "Real GDP per capita.",
        b: "Nominal GDP per capita.",
        c: "The gross growth rate of nominal GDP.",
        d: "The total aggregate real output index",
        correct: "a"
    },
    {
        question: "National saving ($S$) is algebraically defined in a macro system as:",
        a: "Private saving plus public saving ($S = (Y - T - C) + (T - G)$).",
        b: "Direct investment minus consumption expenditures.",
        c: "Foreign direct investment inflows plus capital accumulation.",
        d: "Total tax collections minus government transfer payouts",
        correct: "a"
    },
    {
        question: "Data collected on multiple economic variables at a single, fixed point in time is termed:",
        a: "Time series data.",
        b: "Longitudinal panel data.",
        c: "Pooled data configurations.",
        d: "Cross-sectional data",
        correct: "d"
    },
    {
        question: "The Population Regression Curve represents the locus of:",
        a: "Unconditional expectations of the dependent variable.",
        b: "Conditional means of the dependent variable for fixed values of the explanatory variable(s).",
        c: "Residual errors plotted against independent outliers.",
        d: "The variance path of error distributions",
        correct: "b"
    },
    {
        question: "The goodness of fit of an OLS model is deemed better the closer the coefficient of determination ($R^2$) is to:",
        a: "0.5",
        b: "1",
        c: "-0.5",
        d: "0",
        correct: "b"
    },
    {
        question: "The coefficient of determination ($R^2$) can be mathematically computed as:",
        a: "Explained Sum of Squares divided by Total Sum of Squares ($ESS / TSS$).",
        b: "Residual Sum of Squares divided by Total Sum of Squares ($RSS / TSS$).",
        c: "Residual Sum of Squares divided by Explained Sum of Squares ($RSS / ESS$).",
        d: "$1 - (ESS / TSS)$",
        correct: "a"
    },
    {
        question: "In the case of perfect multicollinearity among explanatory variables, the variances of OLS estimators become:",
        a: "Finite and small.",
        b: "Exactly equal to zero.",
        c: "Infinite.",
        d: "Equal to one",
        correct: "c"
    },
    {
        question: "When perfect collinearity exists within a data sample matrix, the Tolerance (Tol) metric is equal to:",
        a: "1",
        b: "0",
        c: "-1",
        d: "Infinity",
        correct: "b"
    },
    {
        question: "Observing a very high $R^2$ value alongside very few statistically significant $t$-ratios is a classic diagnostic symptom of:",
        a: "Heteroscedasticity.",
        b: "Multicollinearity.",
        c: "Autocorrelation.",
        d: "Specification bias",
        correct: "b"
    },
    {
        question: "Which econometric problem is most frequently encountered when dealing with cross-sectional data surveys?",
        a: "Autocorrelation.",
        b: "Heteroscedasticity.",
        c: "High random velocity anomalies.",
        d: "Strict time trend inertia",
        correct: "b"
    },
    {
        question: "The Spearman's Rank Correlation test is non-parametrically deployed to detect the presence of:",
        a: "Autocorrelation.",
        b: "Heteroscedasticity.",
        c: "Multicollinearity.",
        d: "Spurious time regression",
        correct: "b"
    },
    {
        question: "Excluding a relevant, active explanatory variable from a regression model creates:",
        a: "Omitted variable specification bias.",
        b: "A reduction in overall standard error parameters.",
        c: "Perfect multicollinearity conditions.",
        d: "Homoscedasticity violations",
        correct: "a"
    },
    {
        question: "The Durbin-Watson $d$ test is specifically formulated to detect:",
        a: "Heteroscedasticity across panels.",
        b: "Multicollinearity among variables.",
        c: "First-order serial autocorrelation in residuals.",
        d: "Structural breaks in cross sections",
        correct: "c"
    },
    {
        question: "If $E(u_i u_j) = 0$ for all $i \neq j$, it mathematically indicates:",
        a: "High autocorrelation profiles.",
        b: "The complete absence of serial autocorrelation.",
        c: "Severe multicollinearity inter-connections.",
        d: "Heteroscedastic error distributions",
        correct: "b"
    },
    {
        question: "Which econometric complication is most fundamentally systemic to time-series datasets?",
        a: "Autocorrelation.",
        b: "Heteroscedasticity.",
        c: "Micronumerosity.",
        d: "Cross-sectional structural sorting",
        correct: "a"
    },
    {
        question: "In the structural regression equation $y = \alpha + \beta x + \varepsilon$, what are the identities of $y$ and $x$?",
        a: "$y$ is the dependent variable (regressand), $x$ is the independent variable (regressor).",
        b: "$y$ is the regressor, $x$ is the regressand.",
        c: "$y$ is the independent variable, $x$ is the dependent variable.",
        d: "Both are unclassified endogenous variables",
        correct: "a"
    },
    {
        question: "The Latin phrase *ceteris paribus* means:",
        a: "All other things held constant.",
        b: "Changing everything by an equal amount.",
        c: "Allowing all variables to move fluidly together.",
        d: "Without considering outside influences",
        correct: "a"
    },
    {
        question: "If you regress $y$ on $x$ to find $\hat{y} = 3 + 4x$, what is the predicted change in $y$ if $x$ increases by 3 units?",
        a: "3",
        b: "4",
        c: "12",
        d: "15",
        correct: "c"
    },
    {
        question: "The basic theoretical criterion of standard Ordinary Least Squares (OLS) estimation is to:",
        a: "Maximize the $R^2$ value directly.",
        b: "Minimize the sum of squared residuals ($\sum \hat{u}_i^2$).",
        c: "Equate the parameter weights to zero.",
        d: "Eliminate independent outliers",
        correct: "b"
    },
    {
        question: "The standard mathematical range of the Durbin-Watson $d$ statistic is bounded between:",
        a: "-1 and 1",
        b: "0 and 1",
        c: "0 and 4",
        d: "-2 and 2",
        correct: "c"
    },
    {
        question: "If $E(u_i^2) = \sigma_i^2$ where $\sigma_i^2$ is NOT constant across observations, the model suffers from:",
        a: "Multicollinearity.",
        b: "Heteroscedasticity.",
        c: "Autocorrelation.",
        d: "Perfect linearity",
        correct: "b"
    },
    {
        question: "The Human Development Index (HDI) is a composite index tracking:",
        a: "Income levels and industrial manufacturing speed.",
        b: "Life expectancy and agricultural yield ratios.",
        c: "Income, life expectancy, and educational attainment metrics.",
        d: "Gini inequality indicators combined with inflation",
        correct: "c"
    },
    {
        question: "The structural Harrod-Domar growth model equation is frequently evaluated as $g = s/k$, where $s$ and $k$ are:",
        a: "National savings ratio ($s$) and national capital-output ratio ($k$).",
        b: "Social balance ($s$) and constant depreciation parameter ($k$).",
        c: "Speculative velocity ($s$) and capital depreciation footprint ($k$).",
        d: "Systemic consumption ($s$) and investment efficiency ($k$)",
        correct: "a"
    },
    {
        question: "The graphical curve plotting the actual quantitative relationship between cumulative percentages of population and cumulative income received is the:",
        a: "Production Possibility Frontier.",
        b: "Lorenz Curve.",
        c: "Kuznets Inequality Wave.",
        d: "Marshallian Expansion Path",
        correct: "b"
    },
    {
        question: "The absolute standard numerical range of the Gini coefficient lies between:",
        a: "-1 and +1",
        b: "0 and 1 (where 1 represents absolute maximum inequality)",
        c: "1 and 10",
        d: "0 and 100",
        correct: "b"
    },
    {
        question: "In international trade policy, an explicit legislative limit imposed on the physical quantity of a good imported is a:",
        a: "Tariff.",
        b: "Quota.",
        c: "Subsidy.",
        d: "Voluntary export enhancement",
        correct: "b"
    },
    {
        question: "The 'Vent-for-Surplus' theory of international trade, focusing on exploiting underutilized land and labor resources, was pioneered by:",
        a: "David Ricardo.",
        b: "John Stuart Mill.",
        c: "Adam Smith.",
        d: "Eli Heckscher",
        correct: "c"
    },
    {
        question: "Which model or theory explicitly emphasizes localized technological spillovers and knowledge creation to explain long-run growth dynamics?",
        a: "Romer Endogenous Growth Model.",
        b: "Harrod-Domar Growth Framework.",
        c: "Lewis Dual-Sector Surplus Labor Model.",
        d: "International False-Paradigm Framework",
        correct: "a"
    },
    {
        question: "When a single firm in an industry faces a perfectly horizontal demand curve at the market price, that industry is structuralized as:",
        a: "A pure monopoly.",
        b: "Perfect competition.",
        c: "An oligopoly network.",
        d: "Monopolistic competition",
        correct: "b"
    },
    {
        question: "In a perfectly competitive industry, single firms maximize short-run total profits by choosing an output where:",
        a: "Price exceeds average cost by the widest absolute margin.",
        b: "Marginal cost equals marginal revenue ($MC = MR = P$).",
        c: "Total revenue is perfectly minimized.",
        d: "Average variable cost is perfectly vertical",
        correct: "b"
    },
    {
        question: "The allocative inefficiency of a non-discriminating monopoly arises because at equilibrium:",
        a: "Price exceeds marginal cost ($P > MC$), leading to deadweight loss.",
        b: "Output exceeds the socially optimal target.",
        c: "Average cost is perfectly minimized.",
        d: "Total revenue matches total fixed costs",
        correct: "a"
    },
    {
        question: "According to the aggregate demand/aggregate supply model, an increase in the money supply in the long run causes:",
        a: "Prices to rise and real output to remain unchanged.",
        b: "Prices to fall and real output to rise.",
        c: "Both prices and output to remain totally fixed.",
        d: "Output to expand while prices deflate",
        correct: "a"
    },
    {
        question: "If a nation's real GDP expands at a steady rate of 2% annually, the approximate time required for output to double is:",
        a: "50 years",
        b: "35 years (via the rule of 70)",
        c: "20 years",
        d: "70 years",
        correct: "b"
    },
    {
        question: "An outward rightward shift of an economy's production possibilities curve indicates an expansion of:",
        a: "The cyclical nominal inflation trajectory.",
        b: "Potential real GDP capacity.",
        c: "Short-run labor demand trends.",
        d: "The domestic money velocity constant",
        correct: "b"
    },
    {
        question: "Rapid price increases for a primary input commodity (like oil or energy blocks) trigger which variant of inflation?",
        a: "Demand-pull inflation.",
        b: "Cost-push inflation.",
        c: "Structural hypervelocity deflation.",
        d: "Autonomous fiscal inflation",
        correct: "b"
    },
    {
        question: "During severe macro crises like the Great Depression, the dominant archetype of unemployment is:",
        a: "Structural unemployment.",
        b: "Cyclical unemployment.",
        c: "Frictional search unemployment.",
        d: "Voluntary lifestyle leisure choice",
        correct: "b"
    },
    {
        question: "A government is running a budget deficit when:",
        a: "Government expenditures exceed net tax revenues ($G > T$).",
        b: "Tax revenue exceeds domestic investment totals.",
        c: "National savings exceed gross consumption spending.",
        d: "Imports exceed physical export volumes",
        correct: "a"
    },
    {
        question: "Which of the following items is counted directly as an economic transfer payment?",
        a: "Public school teacher salaries.",
        b: "Unemployment insurance benefit checks.",
        c: "Military hardware procurements.",
        d: "State highway construction outlays",
        correct: "b"
    },
    {
        question: "The value of existing plant, property, and equipment worn down during manufacturing production cycles is tracked as:",
        a: "Intermediate value inventory.",
        b: "Depreciation (Consumption of Fixed Capital).",
        c: "Net investment injections.",
        d: "Gross National Surplus",
        correct: "b"
    },
    {
        question: "Gross Domestic Product (GDP) can be calculated using the expenditure method as the sum of:",
        a: "Consumption + Investment + Government Purchases + Net Exports ($C + I + G + NX$).",
        b: "Wages + Interest + Rents + Corporate Profit margins.",
        c: "Final goods value + Intermediate processing sales + Transfers.",
        d: "Disposable personal income plus net currency velocity balances",
        correct: "a"
    },
    {
        question: "If a leather shoe cobbler buys raw leather for $100 and thread for $50, then builds shoes sold to consumers for $500, the net addition to GDP is:",
        a: "$50",
        b: "$150",
        c: "$500 (final product market value)",
        d: "$650",
        correct: "c"
    },
    {
        question: "Which of the following is NOT a classic standard functional property of money?",
        a: "Hedge against inflation.",
        b: "Medium of exchange.",
        c: "Unit of account.",
        d: "Store of value",
        correct: "a"
    },
    {
        question: "Currency configurations that possess no intrinsic value and are backed strictly by government decree are called:",
        a: "Commodity money.",
        b: "Fiat money.",
        c: "Metallic standard money.",
        d: "Barter credit logs",
        correct: "b"
    },
    {
        question: "If a country's aggregate GDP exceeds its aggregate GNP, it structurally indicates that:",
        a: "Foreign nationals and foreign capital produce more within the borders than domestic citizens produce abroad.",
        b: "Domestic citizens produce more abroad than foreigners produce within the borders.",
        c: "Real output metrics are below nominal valuation levels.",
        d: "The trade account is in perfect state of deficit balance",
        correct: "a"
    },
    {
        question: "When a Central Bank buys or sells government Treasury bonds in the open market to manage money supply, it is running:",
        a: "Direct fiscal monetization protocols.",
        b: "Open-market operations (OMOs).",
        c: "Discount window lending guidelines.",
        d: "Statutory cash reserve ratio shifts",
        correct: "b"
    },
    {
        question: "The standard macroeconomic definition of the Consumer Price Index (CPI) basket is based on:",
        a: "The total production profile of all industrial factories.",
        b: "Goods and services typically purchased by an average urban consumer.",
        c: "Raw baseline materials acquired by corporate supply chains.",
        d: "Export commodities traded on regional exchanges",
        correct: "b"
    },
    {
        question: "If a production function exhibits constant returns to scale (CRS), doubling all inputs simultaneously will:",
        a: "More than double the total output.",
        b: "Leave total output completely unchanged.",
        c: "Exactly double the total output.",
        d: "Reduce the marginal returns to zero",
        correct: "c"
    },
    {
        question: "The core utility of structural economic models is to:",
        a: "Incorporate every single real-world complexity without abstraction.",
        b: "Emphasize basic economic relationships by abstracting away non-essential real-world complexities.",
        c: "Guarantee 100% accurate predictions of stock market pricing trends.",
        d: "Replace empirical data collection systems entirely",
        correct: "b"
    },
    {
        question: "When setting up an OLS multiple linear regression model, the number of distinct data observations ($n$) must exceed:",
        a: "The total number of explanatory parameters ($k$) being estimated.",
        b: "The number of independent constant terms plus one.",
        c: "The value of the calculated $R^2$ metric.",
        d: "The standard error variance threshold",
        correct: "a"
    },
    {
        question: "What is the economic definition of an externality?",
        a: "The private benefit that accrues directly to a buyer in a transaction.",
        b: "An uncompensated cost or benefit imposed on a third party outside the market transaction.",
        c: "The fee structure paid to external corporate consultants.",
        d: "The tariff premium applied to imported raw material inputs",
        correct: "b"
    },
    {
        question: "In the case of a standard Giffen good, an increase in the good's price leads to a(n):",
        a: "Increase in the quantity demanded due to a powerful negative income effect overriding the substitution effect.",
        b: "Immediate drop in quantity demanded to zero.",
        c: "Rightward parallel shift of the entire budget line.",
        d: "Perfect flattening of the consumer's indifference map",
        correct: "a"
    },
    {
        question: "The point where a firm's total revenue equals its total variable costs ($TR = TVC$ or $P = AVC$) is known as the:",
        a: "Break-even point.",
        b: "Shut-down point.",
        c: "Inflection optimization junction.",
        d: "Pareto-efficient boundary",
        correct: "b"
    },
    {
        question: "The economic principle stating that bad money drives good money out of circulation is:",
        a: "Okun's Law.",
        b: "Gresham's Law.",
        c: "The Fisher Effect.",
        d: "Say's Law",
        correct: "b"
    },
    {
        question: "A central bank's policy interest rate at which it lends short-run reserves to commercial banks is the:",
        a: "Prime retail rate.",
        b: "Discount rate (or Bank rate).",
        c: "Free market yield index.",
        d: "Deposit insurance premium cost",
        correct: "b"
    },
    {
        question: "If actual inflation turns out to be significantly greater than anticipated, wealth is redistributed from:",
        a: "Borrowers to lenders.",
        b: "Lenders to borrowers.",
        c: "The state to the central bank apparatus.",
        d: "Financial asset holders to cash hoarders",
        correct: "b"
    },
    {
        question: "What does the phrase 'heteroscedasticity' indicate about regression residuals?",
        a: "The error terms possess a mean value distinct from zero.",
        b: "The variance of the error terms is not constant across observations.",
        c: "The error terms are linearly dependent on one another.",
        d: "The errors follow a perfect asymmetric normal distribution",
        correct: "b"
    },
    {
        question: "The diagnostic check used to determine whether residuals follow a normal distribution profile is the:",
        a: "White Test.",
        b: "Jarque-Bera Test.",
        c: "Chow Test.",
        d: "Durbin-Watson d Test",
        correct: "b"
    },
    {
        question: "The economic concept that describes a situation where buyers and sellers have different information about a transaction is:",
        a: "Asymmetric Information.",
        b: "Market Signaling.",
        c: "Adverse Selection.",
        d: "Moral Hazard",
        correct: "a"
    },
    {
        question: "An indifference curve exhibits a downward slope and is convex to the origin due to the principle of:",
        a: "Diminishing marginal utility.",
        b: "Diminishing marginal rate of substitution (MRS).",
        c: "Diminishing marginal returns.",
        d: "Increasing opportunity costs",
        correct: "b"
    },
    {
        question: "If two goods are perfect substitutes, their indifference curves will appear as:",
        a: "L-shaped curves right-angled at the origin.",
        b: "Downward-sloping straight lines.",
        c: "Convex curves asymptotic to both axes.",
        d: "Perfectly vertical lines",
        correct: "b"
    },
    {
        question: "The theory of Purchasing Power Parity (PPP) implies that the exchange rate between two currencies adjusts to reflect changes in the nations':",
        a: "Aggregate output levels.",
        b: "Price levels (inflation differentials).",
        c: "Central bank gold reserves.",
        d: "BOP financial accounts",
        correct: "b"
    },
    {
        question: "The Lewis model explains how economic growth gets started in a less developed economy through:",
        a: "A negative average product of labor in agriculture.",
        b: "A downward-sloping supply curve of labor.",
        c: "A traditional agricultural sector transferring surplus labor to a modern capitalist industrial sector.",
        d: "A high marginal productivity of labor in traditional farming",
        correct: "c"
    },
    {
        question: "Sen's welfare and development theory focuses heavily on expanding:",
        a: "Individuals' material accomplishments.",
        b: "Individuals' choices and capabilities.",
        c: "Individuals' financial net worth.",
        d: "State-owned manufacturing infrastructure",
        correct: "b"
    },
    {
        question: "A value of 1 in a Gini index tracking national wealth distribution represents:",
        a: "Perfect economic equality.",
        b: "Absolute maximum inequality.",
        c: "A balanced distribution profile.",
        d: "A modern service economy structure",
        correct: "b"
    },
    {
        question: "A macroeconomic variable whose value is determined by factors inside the model framework is called a(n):",
        a: "Exogenous variable.",
        b: "Endogenous variable.",
        c: "Independent outlier parameter.",
        d: "Constant intercept term",
        correct: "b"
    },
    {
        question: "The terminology 'sticky prices' refers to prices that are:",
        a: "Slow to adjust to changes in supply and demand conditions.",
        b: "Highly flexible and change multiple times a day.",
        c: "Negotiable between buyers and sellers.",
        d: "Set exclusively by international trading treaties",
        correct: "a"
    },
    {
        question: "Nominal GDP shifts over the years due to changes in:",
        a: "Prices only.",
        b: "Quantities only.",
        c: "Both prices and quantities.",
        d: "Quality parameters exclusively",
        correct: "c"
    },
    {
        question: "Real GDP is mathematically calculated as:",
        a: "Nominal GDP minus the GDP deflator.",
        b: "Nominal GDP plus the GDP deflator.",
        c: "Nominal GDP divided by the GDP deflator.",
        d: "The GDP deflator divided by nominal GDP",
        correct: "c"
    },
    {
        question: "According to classical economists, aggregate output and employment levels are determined primarily by:",
        a: "The total level of aggregate demand.",
        b: "The quantity of inputs and the production function.",
        c: "Central bank monetary policy announcements.",
        d: "Government budget deficit targets",
        correct: "b"
    },
    {
        question: "Stabilization policy refers to macroeconomic actions taken by authorities to:",
        a: "Increase the severity of long-run economic fluctuations.",
        b: "Reduce the severity of short-run economic fluctuations (recessions and booms).",
        c: "Fix the price of consumer staples by decree.",
        d: "Eliminate foreign trade entirely",
        correct: "b"
    },
    {
        question: "The school of macroeconomic thought emphasizing that wage and price rigidities provide a strong rationale for active policy intervention is the:",
        a: "Classical school.",
        b: "Keynesian school (including New-Keynesians).",
        c: "Monetarist school.",
        d: "Mercantilist group",
        correct: "b"
    },
    {
        question: "To incorporate risk factors unique to specific countries, the Mundell-Fleming model assumes that the domestic interest rate equals the world interest rate ($r^*$) plus a:",
        a: "Currency appreciation factor.",
        b: "Risk premium ($\theta$).",
        c: "Deposit multiplier constant.",
        d: "Fiscal monetization index",
        correct: "b"
    },
    {
        question: "The cumulative sum of all past annual government budget deficits is called the:",
        a: "National (or Public) Debt.",
        b: "Annual trade gap parameter.",
        c: "Liquid reserve balance.",
        d: "Primary budget surplus log",
        correct: "a"
    },
    {
        question: "Which of the following is NOT a functional component of the standard M2 money supply definition?",
        a: "Currency in circulation.",
        b: "Checkable demand deposits.",
        c: "Public stock equity shares.",
        d: "Small-denomination time deposits",
        correct: "c"
    },
    {
        question: "An increase in the total money supply, ceteris paribus, causes short-run nominal interest rates to:",
        a: "Rise.",
        b: "Fall.",
        c: "Remain completely unchanged.",
        d: "Become highly volatile without trend",
        correct: "b"
    },
    {
        question: "Which of the following functions does NOT fall under the standard mandates of a Central Bank?",
        a: "Regulating the domestic currency issuance.",
        b: "Setting corporate and personal income tax rates.",
        c: "Serving as financial advisor to the government.",
        d: "Acting as custodian of commercial bank cash reserves",
        correct: "b"
    },
    {
        question: "Demand-pull inflation can be triggered by which of the following events?",
        a: "An increase in government spending or lower taxes.",
        b: "A sharp increase in nominal interest rates.",
        c: "An increase in raw material input costs.",
        d: "A severe contraction in net export parameters",
        correct: "a"
    },
    {
        question: "A simultaneous occurrence of rising inflation and falling real GDP is characteristic of:",
        a: "Demand-pull inflation.",
        b: "Stagflation (driven by cost-push supply shocks).",
        c: "A classical business cycle boom phase.",
        d: "Frictional labor adjustments",
        correct: "b"
    },
    {
        question: "In macro models, the opportunity cost of attending a university full-time includes:",
        a: "Tuition costs alone.",
        b: "The value of the next-best alternative usage of time (forgone labor income) plus direct tuition costs.",
        c: "The cost of basic living expenses like food and housing that would be paid anyway.",
        d: "None of the above",
        correct: "b"
    },
    {
        question: "The strategic process of dividing a heterogeneous total market into distinct groups with similar product needs is called:",
        a: "Market segmentation.",
        b: "Product differentiation.",
        c: "Target marketing diversification.",
        d: "Market conduct adaptation",
        correct: "a"
    },
    {
        question: "An analytical framework used by organizations to evaluate internal Strengths and Weaknesses alongside external Opportunities and Threats is a:",
        a: "SWOT analysis.",
        b: "Linear programming matrix.",
        c: "Cobb-Douglas check log.",
        d: "Durbin-Watson score map",
        correct: "a"
    },
    {
        question: "In micro theory, points located inside (below) a standard Production Possibilities Frontier (PPF) are:",
        a: "Efficient.",
        b: "Inefficient (underutilizing available resources).",
        c: "Unattainable with current technology.",
        d: "Normative policy points",
        correct: "b"
    },
    {
        question: "An accounting record entry made on the left side of a standard account ledger is classified as a:",
        a: "Debit.",
        b: "Credit.",
        c: "Liability balancing note.",
        d: "Equity asset log",
        correct: "a"
    },
    {
        question: "The economic slope of an isoquant curve maps out the:",
        a: "Marginal Rate of Substitution (MRS).",
        b: "Marginal Rate of Technical Substitution (MRTS).",
        c: "Marginal Rate of Transformation (MRT).",
        d: "Isocost expansion coefficient",
        correct: "b"
    },
    {
        question: "In an production framework, the locus connecting all points where the marginal product of an input equals zero is a:",
        a: "Ridge line.",
        b: "Expansion path line.",
        c: "Isocost cost line.",
        d: "Budget boundary path",
        correct: "a"
    },
    {
        question: "The cost-output elasticity ($\epsilon_c$) is calculated as the ratio of:",
        a: "Marginal Cost to Average Cost ($MC / AC$).",
        b: "Average Cost to Marginal Cost ($AC / MC$).",
        c: "Total Fixed Cost to Total Variable Cost.",
        d: "Price to Marginal Revenue",
        correct: "a"
    },
    {
        question: "The phrase 'economies of scope' refers to cost savings achieved by:",
        a: "Expanding the scale of a single product's output line.",
        b: "A multi-product firm producing multiple distinct goods jointly within a single plant rather than separately.",
        c: "Deploying very long-run capital structures.",
        d: "Standardizing raw material input chains globally",
        correct: "b"
    },
    {
        question: "Which of the following represents a non-factor input inside production functions?",
        a: "Labor hours.",
        b: "Physical capital tools.",
        c: "Raw financial money units.",
        d: "Acreage of fertile land",
        correct: "c"
    },
    {
        question: "A situation where all factor inputs are variable occurs within which analytical timeframe?",
        a: "The short run.",
        b: "The long run.",
        c: "The market period.",
        d: "The timeless equilibrium",
        correct: "b"
    },
    {
        question: "When marginal cost tracks below average total cost ($MC < ATC$), average total cost must be:",
        a: "Rising.",
        b: "Falling.",
        c: "Minimized.",
        d: "Exactly equal to fixed costs",
        correct: "b"
    },
    {
        question: "If a supply curve is highly responsive to price adjustments, its price elasticity coefficient is:",
        a: "Greater than one (Elastic).",
        b: "Less than one (Inelastic).",
        c: "Exactly equal to one.",
        d: "Zero",
        correct: "a"
    },
    {
        question: "When total utility ($TU$) is increasing at a diminishing rate, marginal utility ($MU$) is:",
        a: "Negative and increasing.",
        b: "Positive and declining.",
        c: "Exactly zero.",
        d: "Constant and vertical",
        correct: "b"
    },
    {
        question: "In microeconomics, a buyer's capacity to single-handedly depress market transaction prices below competitive levels is:",
        a: "Monopoly power.",
        b: "Monopsony power.",
        c: "Oligopoly control.",
        d: "Asymmetric signaling",
        correct: "b"
    },
    {
        question: "A game theoretic configuration where each firm selects the best strategy possible given the strategies chosen by competitors is a:",
        a: "Nash equilibrium.",
        b: "Collusive cartel agreement.",
        c: "Dominant pricing monopoly.",
        d: "Kinked demand resolution",
        correct: "a"
    },
    {
        question: "The economic paradigm describing an oligopoly setup where a firm assumes competitors will match price cuts but ignore price hikes is the:",
        a: "Cournot duopoly model.",
        b: "Kinked demand curve model.",
        c: "Stackelberg leadership framework.",
        d: "Bertrand price competition setup",
        correct: "b"
    },
    {
        question: "The non-parametric method used to check residual autocorrelation configurations via binary signs is the:",
        a: "Runs Test.",
        b: "Durbin's alternative $h$ test.",
        c: "Breusch-Godfrey LM test.",
        d: "Goldfeld-Quandt test",
        correct: "a"
    },
    {
        question: "In structural production functions, the expansion path tracks:",
        a: "The cheapest combinations of inputs required to produce various output levels.",
        b: "The pricing vector shifts across foreign markets.",
        c: "The consumer utility optimization path.",
        d: "The movement of profit margins over calendar quarters",
        correct: "a"
    },
    {
        question: "An econometric model that suffers from severe multicollinearity will typically exhibit:",
        a: "Imprecise OLS estimates with unusually large standard errors.",
        b: "Biased coefficient estimates that consistently overstate impacts.",
        c: "An artificially depressed $R^2$ value near zero.",
        d: "An error mean value that trends toward infinity",
        correct: "a"
    },
    {
        question: "The primary mathematical reason for inserting a random error term ($\varepsilon$) into structural regression models is to account for:",
        a: "Omitted variable influences, human randomness, and measurement errors.",
        b: "Calculated arithmetic computational mistakes.",
        c: "Intentional manipulation of data subsets.",
        d: "Predictable seasonal calendar trends",
        correct: "a"
    },
    {
        question: "In a simple linear regression mapping $Y$ against $X$, the OLS slope coefficient directly captures:",
        a: "The total percentage elasticity of $Y$ with respect to $X$.",
        b: "The absolute change in $Y$ per unit change in $X$ ($\Delta Y / \Delta X$).",
        c: "The correlation index squared.",
        d: "The conditional variance profile",
        correct: "b"
    },
    {
        question: "The economic framework arguing that global trade patterns are governed by differences in labor productivity across nations is:",
        a: "The Ricardian Comparative Advantage Model.",
        b: "The Heckscher-Ohlin Factor Endowment Model.",
        c: "The Leontief Paradox Framework.",
        d: "The Linder Income Preference Hypothesis",
        correct: "a"
    },
    {
        question: "Under the Heckscher-Ohlin framework, international trade leads to a convergence of input returns across borders, a theorem known as:",
        a: "The Stolper-Samuelson Theorem.",
        b: "The Factor-Price Equalization Theorem.",
        c: "The Rybczynski Theorem.",
        d: "The Coase Theorem Matrix",
        correct: "b"
    },
    {
        question: "Which trade framework asserts that high-income nations tend to trade intensively with other high-income nations because they share similar demand preferences?",
        a: "Linder Hypothesis.",
        b: "Gravity Model of Trade.",
        c: "Absolute Advantage Concept.",
        d: "Mercantilist Doctrine",
        correct: "a"
    },
    {
        question: "A domestic subsidy granted to an exporting industry shifts that industry's export supply curve:",
        a: "Rightward, increasing the volume of exports.",
        b: "Leftward, raising prices for foreign buyers.",
        c: "Vertical, creating immediate quantitative limits.",
        d: "None of the above",
        correct: "a"
    },
    {
        question: "The 'J-Curve Effect' in open-economy macro suggests that following a currency devaluation, a country's trade balance initially:",
        a: "Worsens before improving as price adjustments outpace volume adjustments in the short run.",
        b: "Improves immediately and then flatlines over multi-year horizons.",
        c: "Remains perfectly unchanged due to sticky exchange structures.",
        d: "Triggers hypervelocity capital flight profiles instantly",
        correct: "a"
    },
    {
        question: "Inside the classic IS-LM-BP (Mundell-Fleming) model, monetary policy is completely ineffective at altering output under:",
        a: "A fixed exchange rate regime paired with perfect capital mobility.",
        b: "A flexible exchange rate regime paired with perfect capital mobility.",
        c: "A closed-economy configuration with zero capital flight.",
        d: "A managed float architecture with high friction",
        correct: "a"
    },
    {
        question: "The monetary school of thought led by Milton Friedman argues that cyclical fluctuations in real output are caused primarily by:",
        a: "Erratic changes in the growth rate of the money supply.",
        b: "Sudden shifts in fiscal spending allocations.",
        c: "Shocks to the technological production boundary.",
        d: "Asymmetric psychological animal spirits",
        correct: "a"
    },
    {
        question: "The permanent income hypothesis (PIH) developed by Friedman asserts that consumption spending is a function of:",
        a: "Current transitory income changes.",
        b: "Long-run anticipated average lifetime income (permanent income).",
        c: "The absolute volume of liquid cash currency assets held in accounts.",
        d: "Autonomous government baseline spending logs",
        correct: "b"
    },
    {
        question: "According to Modigliani's life-cycle hypothesis, individuals accumulate savings during their working years primarily to:",
        a: "Finance consumption during retirement, achieving consumption smoothing.",
        b: "Maximize inheritance pools for ancestral lineages.",
        c: "Pay corporate income taxes on wealth storage blocks.",
        d: "Insulate accounts against sudden short-run deflation waves",
        correct: "a"
    },
    {
        question: "The economic school stating that competitive markets clear rapidly due to flexible wages/prices and rational expectations is the:",
        a: "Classical New Classical School.",
        b: "Traditional Keynesian School.",
        c: "Institutionalist Framework.",
        d: "Marxist Surplus Labor Bloc",
        correct: "a"
    },
    {
        question: "The regulatory rule stating that a central bank should adjust nominal interest rates systematically in response to inflation deviations and output gaps is the:",
        a: "Taylor Rule.",
        b: "Mundell-Fleming Condition.",
        c: "Okun Relationship Law.",
        d: "Fisher Identity Protocol",
        correct: "a"
    },
    {
        question: "In microeconomics, a consumption good whose income elasticity of demand is positive but strictly less than one ($0 < \eta_y < 1$) is a:",
        a: "Luxury good.",
        b: "Necessity (Normal good variant).",
        c: "Inferior good.",
        d: "Giffen configuration",
        correct: "b"
    },
    {
        question: "The economic cost savings that accrue to an individual firm due to the expansion of the entire localized industry cluster are:",
        a: "Internal economies of scale.",
        b: "External economies of scale.",
        c: "Internal economies of scope.",
        d: "Dynamic monopoly premiums",
        correct: "b"
    },
    {
        question: "If a production function exhibits diminishing marginal returns to labor, adding extra workers while holding capital fixed will cause total output to:",
        a: "Increase at a decreasing rate.",
        b: "Decrease immediately.",
        c: "Increase at an accelerating exponential rate.",
        d: "Flatten to absolute zero instantly",
        correct: "a"
    },
    {
        question: "In a standard Cournot duopoly model, competing firms select their profit-maximizing choices simultaneously based on:",
        a: "Output quantities, assuming the competitor's output remains fixed.",
        b: "Market prices, assuming the competitor's price remains fixed.",
        c: "Product attributes and advertising expenditure brackets.",
        d: "Sequential market entry timing patterns",
        correct: "a"
    },
    {
        question: "A market structural configuration dominated by a single buyer facing a single seller is a:",
        a: "Bilateral monopoly.",
        b: "Contestable market hub.",
        c: "Duopoly framework.",
        d: "Monopsonistic oligopoly",
        correct: "a"
    },
    {
        question: "A mathematical function designed to measure the economic welfare of an entire society by combining individual utility levels is a:",
        a: "Social Welfare Function.",
        b: "Indirect Utility Index.",
        c: "Production Possibility Frontier.",
        d: "Lorenz Distribution Matrix",
        correct: "a"
    },
    {
        question: "Arrow's Impossibility Theorem demonstrates that under a set of reasonable democratic criteria, no voting system can consistently aggregate:",
        a: "Individual ordinal preferences into a coherent social preference ordering without becoming dictatorial.",
        b: "Taxation revenues into a single budget deficit pool safely.",
        c: "Corporate market shares into perfect competitive setups.",
        d: "Macroeconomic variables into a single unified deflator scale",
        correct: "a"
    },
    {
        question: "The regulatory condition where a natural monopoly is forced by law to set its price equal to average total cost ($P = ATC$) is:",
        a: "Marginal-cost pricing regulation.",
        b: "Average-cost pricing (Fair-return regulation).",
        c: "Peak-load pricing configuration.",
        d: "First-degree discrimination control",
        correct: "b"
    },
    {
        question: "The Coase Theorem states that private parties can resolve externalities efficiently without government intervention provided that:",
        a: "Property rights are clearly defined and transaction costs are negligible.",
        b: "Taxes are levied symmetrically on all producers.",
        c: "The legal courts micro-manage pricing outputs directly.",
        d: "The asset is converted to a pure public good setup",
        correct: "a"
    },
    {
        question: "A public regulatory policy that mandates specific technological devices or standards to curb factory emissions is called:",
        a: "Command-and-control regulation.",
        b: "Market-based incentive scheme.",
        c: "Pigouvian internalizing taxation.",
        d: "Coasian voluntary alignment protocol",
        correct: "a"
    },
    {
        question: "In public finance, a tax whose average rate increases systematically as the taxpayer's income increases is a:",
        a: "Regressive tax.",
        b: "Proportional flat tax.",
        c: "Progressive tax.",
        d: "Ad valorem tariff stamp",
        correct: "c"
    },
    {
        question: "The economic phenomenon where an expansionary fiscal policy financed by government borrowing drives up interest rates and reduces private investment is:",
        a: "The multiplier effect.",
        b: "The crowding-out effect.",
        c: "The liquidity trap anomaly.",
        d: "The classical dichotomy split",
        correct: "b"
    },
    {
        question: "The situation where nominal interest rates hit zero and conventional monetary policy injections fail to lower them further is a:",
        a: "Liquidity trap.",
        b: "Credit multiplier ceiling.",
        c: "Fisher interest threshold.",
        d: "Velocity sterilization lock",
        correct: "a"
    },
    {
        question: "According to the Quantity Theory of Money, assuming velocity ($V$) and real output ($Y$) are fixed in the long run, an increase in the money supply ($M$) leads directly to a proportional increase in:",
        a: "The real interest rate.",
        b: "The price level ($P$).",
        c: "The technology parameter.",
        d: "The net foreign asset accounts",
        correct: "b"
    },
    {
        question: "The non-accelerating inflation rate of unemployment (NAIRU) represents the level of unemployment where:",
        a: "The inflation rate remains stable and constant.",
        b: "Cyclical unemployment is perfectly maximized.",
        c: "The economic output matches absolute zero.",
        d: "Wages and prices adjust daily without lag",
        correct: "a"
    },
    {
        question: "In an open economy with flexible exchange rates, an expansionary fiscal policy combined with perfect capital mobility triggers:",
        a: "A large expansion in real output output numbers.",
        b: "An appreciation of the currency that completely crowds out net exports, leaving output unchanged.",
        c: "An immediate devaluation of the nominal exchange framework.",
        d: "A drop in short-run nominal interest rates to zero",
        correct: "b"
    },
    {
        question: "The macroeconomic concept stating that variations in the money supply alter nominal variables but leave all real variables unchanged is:",
        a: "The Classical Dichotomy (Money Neutrality).",
        b: "The Keynesian Multiplier Effect.",
        c: "The Mundell-Fleming Dilemma.",
        d: "The Solow Steady State Convergence",
        correct: "a"
    },
    {
        question: "In the Solow growth model, an increase in the population growth rate shifts the capital widening requirement line:",
        a: "Upward, leading to a lower steady-state level of capital per worker ($k^*$).",
        b: "Downward, accelerating capital deep progress.",
        c: "Horizontal, leaving output trends unaffected.",
        d: "None of the above",
        correct: "a"
    },
    {
        question: "The econometric problem that occurs when an independent variable is highly correlated with the model's error term is:",
        a: "Endogeneity.",
        b: "Homoscedasticity.",
        c: "Perfect collinearity configuration.",
        d: "Micronumerosity defect",
        correct: "a"
    },
    {
        question: "To correct for serial autocorrelation in time-series residuals, researchers frequently deploy which iterative estimation technique?",
        a: "Cochrane-Orcutt iterative method.",
        b: "Standard ordinary minimum OLS.",
        c: "White's heteroscedastic correction.",
        d: "Jarque-Bera scalar conversion",
        correct: "a"
    },
    {
        question: "The econometric test used to evaluate whether a time-series variable possesses a non-stationary unit root is the:",
        a: "Augmented Dickey-Fuller (ADF) Test.",
        b: "Durbin-Watson $d$ test script.",
        c: "Goldfeld-Quandt parametric partition.",
        d: "Ramsey RESET functional test",
        correct: "a"
    },
    {
        question: "If two non-stationary time-series variables are integrated of the same order and form a stationary linear combination, they are:",
        a: "Cointegrated.",
        b: "Multicollinear.",
        c: "Heteroscedastic.",
        d: "Spurious outliers",
        correct: "a"
    },
    {
        question: "The structural model used to analyze the dynamic interdependencies among multiple time-series variables treating each as endogenous is the:",
        a: "Vector Autoregression (VAR) Model.",
        b: "Simple linear OLS formulation.",
        c: "Logit binary configuration matrix.",
        d: "Weighted Least Squares setup",
        correct: "a"
    },
    {
        question: "In binary choice models, a specification that limits the conditional probability values strictly between 0 and 1 using a cumulative normal distribution is the:",
        a: "Probit Model.",
        b: "Linear Probability Model (LPM).",
        c: "Ordinary OLS matrix setup.",
        d: "Vector error tracking framework",
        correct: "a"
    },
    {
        question: "The structural error configuration that arises when the true relationship between variables is curvilinear but modeled as a straight line is:",
        a: "Functional form misspecification error.",
        b: "Perfect multicollinearity overlap.",
        c: "Pure cross-sectional heteroscedasticity.",
        d: "Endogenous sorting distortion",
        correct: "a"
    },
    {
        question: "The test used to determine whether a subset of explanatory variables can be simultaneously dropped from a multiple regression model is the:",
        a: "F-Test (Joint Significance Test).",
        b: "Individual Student $t$-test.",
        c: "Durbin Watson $d$ calculation.",
        d: "Spearman's rank correlation test",
        correct: "a"
    },
    {
        question: "A mathematical tool used to track changes in a variable over time relative to a designated baseline calendar year is a(n):",
        a: "Index number.",
        b: "Variance coefficient.",
        c: "Regression parameter block.",
        d: "Stochastic residual weight",
        correct: "a"
    },
    {
        question: "The price index formula that tracks cost changes using a fixed market basket of goods determined from the base year is the:",
        a: "Laspeyres Price Index.",
        b: "Paasche Price Index.",
        c: "Fisher Ideal Index.",
        d: "Divisia chained scalar",
        correct: "a"
    },
    {
        question: "The Paasche Price Index formula differs from the Laspeyres formula because it updates weights using quantities from:",
        a: "The current year.",
        b: "The original baseline year.",
        c: "An average across all sample decades.",
        d: "The next upcoming fiscal period",
        correct: "a"
    },
    {
        question: "A sampling framework where every distinct subgroup within a population is represented systematically according to its share is:",
        a: "Stratified random sampling.",
        b: "Simple convenience clustering.",
        c: "Non-probability quota pooling.",
        d: "Snowball network chain tracking",
        correct: "a"
    },
    {
        question: "The statistical metric computed by dividing the standard deviation of a sample by the square root of the total sample size ($\sigma / \sqrt{n}$) is the:",
        a: "Standard error of the mean.",
        b: "Conditional variance index.",
        c: "Coefficient of determination.",
        d: "Adjusted $R^2$ scalar",
        correct: "a"
    },
    {
        question: "In hypothesis testing, a Type I error occurs when a researcher:",
        a: "Rejects a true null hypothesis.",
        b: "Fails to reject a false null hypothesis.",
        c: "Accepts an unvalidated alternative hypothesis.",
        d: "Miscalculates the degrees of freedom parameter",
        correct: "a"
    },
    {
        question: "The probability threshold below which a null hypothesis is confidently rejected is the:",
        a: "Significance level ($\alpha$).",
        b: "Statistical power index ($1-\beta$).",
        c: "Coefficient of variation.",
        d: "Confidence interval span",
        correct: "a"
    },
    {
        question: "The core economic theorem stating that a competitive market clearing equilibrium is automatically Pareto efficient under ideal conditions is the:",
        a: "First Fundamental Theorem of Welfare Economics.",
        b: "Second Fundamental Theorem of Welfare Economics.",
        c: "Coase Efficiency Maximization Rule.",
        d: "Arrow Possibility Structural Axiom",
        correct: "a"
    },
    {
        question: "The Second Fundamental Theorem of Welfare Economics states that any desired Pareto-efficient allocation can be achieved through competitive markets provided that:",
        a: "Initial endowments are redistributed via non-distortionary lump-sum transfers.",
        b: "The state controls industrial production outputs directly.",
        c: "All public goods are converted to private property blocks.",
        d: "Monopoly firms practice perfect price discrimination",
        correct: "a"
    },
    {
        question: "In micro theory, the envelope theorem states that the derivative of an optimized value function with respect to an exogenous parameter equals the:",
        a: "Partial derivative of the objective function with respect to that parameter evaluated at the optimal choice.",
        b: "Total value of the marginal revenue function.",
        c: "Slope coefficient of the structural budget line.",
        d: "Inverse of the indirect utility gradient",
        correct: "a"
    },
    {
        question: "A cost function must fulfill which of the following mathematical properties with respect to input prices?",
        a: "Homogeneous of degree one and concave in input prices.",
        b: "Homogeneous of degree zero and convex in input prices.",
        c: "Linear and vertical across all parameter inputs.",
        d: "Strictly decreasing as input values grow",
        correct: "a"
    },
    {
        question: "Shephard's Lemma states that the partial derivative of an optimized cost function with respect to an input price yields the:",
        a: "Hicksian (compensated) demand function for that factor input.",
        b: "Marshallian demand function for the final output good.",
        c: "Marginal physical product of the variable input.",
        d: "Total overhead fixed cost parameter",
        correct: "a"
    },
    {
        question: "Roy's Identity provides a mathematical method to derive Marshallian demand functions by taking the ratio of partial derivatives of the:",
        a: "Indirect utility function.",
        b: "Direct consumer utility function map.",
        c: "Optimized expenditure minimizing function.",
        d: "Production transformation frontier",
        correct: "a"
    },
    {
        question: "In general equilibrium analysis, Walras's Law states that the total sum of excess demand values across all markets must equal:",
        a: "Exactly zero at any vector of prices.",
        b: "The aggregate volume of circulating currency.",
        c: "The value of total government expenditures.",
        d: "The net foreign balance gap",
        correct: "a"
    },
    {
        question: "An economic agent whose utility function exhibits a negative second derivative with respect to wealth ($U''(w) < 0$) is:",
        a: "Risk-averse.",
        b: "Risk-neutral.",
        c: "Risk-loving.",
        d: "Completely indifferent to variance parameters",
        correct: "a"
    },
    {
        question: "The Arrow-Pratt measure of absolute risk aversion ($A(w)$) is calculated as:",
        a: "$-U''(w) / U'(w)$",
        b: "$U'(w) / U''(w)$",
        c: "$-w \cdot [U''(w) / U'(w)]$",
        d: "$U''(w) \cdot U'(w)$",
        correct: "a"
    },
    {
        question: "In insurance markets, the tendency for higher-risk individuals to purchase insurance contracts more intensively than low-risk individuals is:",
        a: "Adverse selection.",
        b: "Moral hazard.",
        c: "Asymmetric signaling compliance.",
        d: "Principal-agent tracking deviation",
        correct: "a"
    },
    {
        question: "The behavioral distortion that occurs when a signed contract alters an individual's incentives, leading them to act less cautiously, is:",
        a: "Moral hazard.",
        b: "Adverse selection.",
        c: "Screening validation friction.",
        d: "Market signaling optimization",
        correct: "a"
    },
    {
        question: "In labor economics, the theory suggesting that employers use educational credentials primarily to sort workers based on unobserved innate ability is the:",
        a: "Signaling (or Screening) Model.",
        b: "Human Capital Investment Theory.",
        c: "Efficiency Wage Hypothesis.",
        d: "Dual Labor Segment Framework",
        correct: "a"
    },
    {
        question: "The efficiency wage theory asserts that firms maximize profits by paying wages above competitive clearing levels because higher wages:",
        a: "Boost worker productivity, reduce turnover, and discourage shirking.",
        b: "Artificially lower corporate tax liabilities.",
        c: "Eliminate the need to track industrial depreciation timelines.",
        d: "Completely satisfy labor union bargaining targets",
        correct: "a"
    },
    {
        question: "A labor market characterized by a single employer dominating employment choices within an isolated town is a:",
        a: "Monopsony.",
        b: "Bilateral oligopoly.",
        c: "Contestable labor station.",
        d: "Pure monopoly setup",
        correct: "a"
    },
    {
        question: "An industry concentration index computed by summing the squared market shares of all competing firms is the:",
        a: "Herfindahl-Hirschman Index (HHI).",
        b: "Four-Firm Concentration Ratio ($CR_4$).",
        c: "Gini Concentration Deflator.",
        d: "Lorenz Monopolization Scale",
        correct: "a"
    },
    {
        question: "A strategic market situation where an incumbent firm deliberately maintains excess capacity or sets low prices to deter entry is:",
        a: "Strategic entry deterrence.",
        b: "Perfect Bertrand clearance.",
        c: "Natural monopoly alignment.",
        d: "Pareto-efficient optimization",
        correct: "a"
    },
    {
        question: "The regulatory paradigm where a company's permissible pricing limits are tied directly to the audited value of capital investments is:",
        a: "Rate-of-return regulation.",
        b: "Price-cap regulation ($CPI - X$).",
        c: "Peak-load dynamic balancing.",
        d: "Lump-sum franchise licensing",
        correct: "a"
    },
    {
        question: "Price-cap regulation ($CPI - X$) incentivizes regulated utilities to improve efficiency because the firm can:",
        a: "Keep any profits generated by reducing costs below the price cap tier.",
        b: "Pass all operational cost overruns directly onto consumers.",
        c: "Arbitrarily adjust the value of the technology factor.",
        d: "Evade standard antitrust overview investigations",
        correct: "a"
    },
    {
        question: "A public good that can be enjoyed by extra consumers at zero marginal cost but where access can be restricted via pricing is a:",
        a: "Club good (Excludable non-rival good).",
        b: "Common-pool resource (Non-excludable rival good).",
        c: "Pure public good matrix.",
        d: "Private consumer asset",
        correct: "a"
    },
    {
        question: "The economic paradigm describing the tendency for individuals to under-contribute to the financing of a public good because they cannot be excluded from its benefits is the:",
        a: "Free-rider problem.",
        b: "Tragedy of the commons.",
        c: "Coasian allocation friction.",
        d: "Pigouvian fiscal distortion",
        correct: "a"
    },
    {
        question: "The optimal provision of a public good requires that the sum of individual marginal benefits equals marginal cost, a condition known as the:",
        a: "Samuelson Condition.",
        b: "Euler Identity Condition.",
        c: "Slutsky Equation Alignment.",
        d: "Walras Market Rule",
        correct: "a"
    },
    {
        question: "A corrective tax levied on a firm to match the exact value of marginal external damages generated by pollution is a:",
        a: "Pigouvian Tax.",
        b: "Lump-sum revenue stamp.",
        c: "Ad valorem tariff quota.",
        d: "Ramsey optimal consumption tax",
        correct: "a"
    },
    {
        question: "The Double Dividend Hypothesis suggests that replacing distortionary income taxes with revenue-neutral environmental pollution taxes yields:",
        a: "A cleaner environment plus improved economic efficiency through lower tax distortions.",
        b: "An immediate balance in the foreign trade account deficit.",
        c: "An elimination of short-run cyclical business adjustments.",
        d: "A guarantee of zero frictional structural unemployment",
        correct: "a"
    },
    {
        question: "In intertemporal choice models, the rate at which an economic agent values current consumption over future consumption is the:",
        a: "Marginal rate of time preference.",
        b: "Real market interest rate trajectory.",
        c: "Inflation discount multiplier.",
        d: "Capital depreciation coefficient",
        correct: "a"
    },
    {
        question: "The macroeconomic proposition stating that financing government spending through current taxes or future debt has identical effects on aggregate demand is:",
        a: "Ricardian Equivalence.",
        b: "The Keynesian Multiplier Effect.",
        c: "The Lucas Critique Warning.",
        d: "The Fisher Identity Effect",
        correct: "a"
    },
    {
        question: "The Lucas Critique warns macroeconomic policymakers that tracking historical empirical relationships to predict the effects of policy shifts is invalid because:",
        a: "Economic agents will alter their expectations and behavior when regimes change.",
        b: "Data metrics are subject to measurement errors.",
        c: "The money supply growth rate is inherently unstable.",
        d: "Central bank interventions cancel out fiscal spending multipliers",
        correct: "a"
    },
    {
        question: "Inside the structural Real Business Cycle (RBC) models, economic fluctuations are caused primarily by:",
        a: "Exogenous shocks to technology and productivity parameters.",
        b: "Volatile changes in circulating money supply aggregates.",
        c: "Shifts in autonomous government budget deficits.",
        d: "Asymmetric consumer psychological mood waves",
        correct: "a"
    },
    {
        question: "The macroeconomic configuration where nominal interest rates hit a lower bound and central banks conduct large-scale asset purchases is:",
        a: "Quantitative Easing (QE).",
        b: "Conventional open market bond sales.",
        c: "Sterilized foreign exchange intervention.",
        d: "Discount window reserve adjustments",
        correct: "a"
    },
    {
        question: "The empirical rule highlighting that a central bank can target only two of three options: free capital flow, fixed exchange rate, and independent monetary policy is the:",
        a: "Impossible Trinity (Policy Trilemma).",
        b: "Mundell-Fleming Price Condition.",
        c: "Taylor Monetary Feedback Rule.",
        d: "Fisher Open Interest Identity",
        correct: "a"
    },
    {
        question: "In economic growth theory, the golden rule level of capital accumulation inside the Solow model maximizes steady-state:",
        a: "Consumption per capita ($c^*$).",
        b: "Output per worker ($y^*$).",
        c: "Gross savings accumulation pools.",
        d: "Capital-output structural ratio blocks",
        correct: "a"
    },
    {
        question: "Endogenous growth models differ fundamentally from the Solow model because they assume capital accumulation exhibits:",
        a: "Constant or increasing marginal returns at the aggregate economy level.",
        b: "Diminishing marginal returns that limit long-run progress.",
        c: "An absolute dependence on population growth vectors.",
        d: "An asymptotic baseline path matching zero",
        correct: "a"
    },
    {
        question: "The mathematical condition ensuring that an optimization problem's objective function is localized safely at a maximum through checking secondary partials is the:",
        a: "Second-Order Condition (SOC).",
        b: "First-Order Condition (FOC).",
        c: "Kuhn-Tucker Boundary Criterion.",
        d: "Euler-Lagrange Vector Identity",
        correct: "a"
    },
    {
        question: "In multiple regression models, adding extra explanatory variables to a script will always cause the raw $R^2$ value to:",
        a: "Increase or remain constant, regardless of the variable's actual explanatory power.",
        b: "Decline systematically due to standard error dilution.",
        c: "Converge exactly to match the Durbin-Watson statistic.",
        d: "Fluctuate strictly in response to error variance shifts",
        correct: "a"
    },
    {
        question: "The Adjusted R-square ($\bar{R}^2$) metric is preferred over raw $R^2$ because it incorporates a penalty for adding:",
        a: "Explanatory variables that do not improve the model's predictive power relative to degrees of freedom.",
        b: "Extra data observations to cross-sectional surveys.",
        c: "Random error parameters that lack normal distribution paths.",
        d: "Constant intercept elements inside matrices",
        correct: "a"
    },
    {
        question: "The problem of sample selection bias that occurs when observed data groups are non-randomly self-selected into treatment pools can be corrected using:",
        a: "Heckman Two-Stage Correction Method.",
        b: "Standard ordinary minimum linear OLS.",
        c: "Durbin's alternative $h$ adjustment parameter.",
        d: "White's robust covariance transform matrix",
        correct: "a"
    },
    {
        question: "An econometric model that specifies the dependent variable as the log of odds ratio to process binary outcomes is a:",
        a: "Logit Model.",
        b: "Linear Probability Model (LPM).",
        c: "Weighted Least Squares setup.",
        d: "Vector Autoregression model frame",
        correct: "a"
    },
    {
        question: "The econometric complication where a model excludes an active relevant explanatory variable that correlates with included regressors causes OLS parameters to be:",
        a: "Biased and inconsistent.",
        b: "Unbiased but highly inefficient.",
        c: "Perfectly collinear with error terms.",
        d: "Homoscedastic by definition",
        correct: "a"
    },
    {
        question: "The structural transformation of an economy from primarily agricultural production to high-productivity manufacturing and services is termed:",
        a: "Structural change (or Structural transformation).",
        b: "Balanced technological catch-up.",
        c: "The Kuznets inverse transition.",
        d: "Endogenous growth capital balancing",
        correct: "a"
    },
    {
        question: "The economic development index designed to capture overlapping individual deprivations across health, education, and standard of living is the:",
        a: "Multidimensional Poverty Index (MPI).",
        b: "Headcount Poverty Ratio ($P_0$).",
        c: "Gini Inequality Distribution Scale.",
        d: "Lorenz Cumulative Welfare Index",
        correct: "a"
    },{
        question: "According to the Law of One Price, if transaction costs are zero, identical goods sold in different countries must sell for the same price when expressed in:",
        a: "The local currency of the exporter",
        b: "The same currency",
        c: "SDR allocation units",
        d: "Terms of trade coefficients",
        correct: "b"
    }, //
    {
        question: "The theory of Purchasing Power Parity (PPP) implies that the exchange rate between two currencies adjusts to reflect changes in the nations':",
        a: "Aggregate output levels",
        b: "Price levels (inflation differentials)",
        c: "Central bank gold reserves",
        d: "BOP financial accounts",
        correct: "b"
    }, //
    {
        question: "If a country operating under a flexible exchange rate system faces massive capital flight, its currency will experience a sudden:",
        a: "Revaluation",
        b: "Depreciation",
        c: "Appreciation",
        d: "Sterilization",
        correct: "b"
    }, //
    {
        question: "The absolute size of the monetary base ($M_0$) consists of currency in circulation plus:",
        a: "Time deposits at commercial banks",
        b: "Commercial bank reserves held at the central bank",
        c: "Short-term treasury bills held by households",
        d: "Savings certificates in foreign exchange",
        correct: "b"
    }, //
    {
        question: "The money multiplier decreases in value if commercial banks decide to hold a higher rate of:",
        a: "Government bonds",
        b: "Excess reserves",
        c: "Required reserve deposits",
        d: "Foreign currency balances",
        correct: "b"
    }, //
    {
        question: "When the central bank purchases government bonds in the open market, the immediate consequence is a(n):",
        a: "Decrease in the monetary base",
        b: "Increase in commercial bank reserves and the money supply",
        c: "Contraction in aggregate credit extensions",
        d: "Upward shift in short-term policy interest rates",
        correct: "b"
    }, //
    {
        question: "According to the Baumol-Tobin model of cash management, the transaction demand for money varies inversely with the:",
        a: "Price level of consumer items",
        b: "Interest rate (opportunity cost of holding cash)",
        c: "Cost of making a trip to the bank",
        d: "Total level of real output",
        correct: "b"
    }, //
    {
        question: "The structural macroeconomic problem of 'Hysteresis' implies that a prolonged cyclical recession can permanently increase a nation's:",
        a: "Gold reserve accumulation velocity",
        b: "Natural rate of unemployment (NAIRU)",
        c: "Marginal propensity to save",
        d: "Balanced budget surplus margin",
        correct: "b"
    }, //
    {
        question: "The structural operational policy rule that instructs central banks to adjust nominal interest rates systematically in response to inflation deviations and output gaps is the:",
        a: "Friedman K-Percent Rule",
        b: "Taylor Rule",
        c: "Tobin Q Ratio alignment",
        d: "Mundell budget guideline",
        correct: "b"
    }, //
    {
        question: "In the Solow growth model, an increase in the population growth rate causes the steady-state capital-labor ratio ($k^*$) to:",
        a: "Rise to a higher trajectory",
        b: "Fall to a lower level",
        c: "Remain completely unaffected",
        d: "Oscillate around the golden rule line",
        correct: "b"
    }, //
    {
        question: "The endogenous growth model popularized by Paul Romer attributes long-run economic expansion to private and public investments in:",
        a: "Unskilled labor training systems",
        b: "Research and Development (R&D) and the creation of new ideas",
        c: "Heavy industrial physical mining facilities",
        d: "Import tariff expansion infrastructure",
        correct: "b"
    }, //
    {
        question: "A technical property of ideas and knowledge in endogenous growth models is that they are fundamentally:",
        a: "Rival and completely excludable",
        b: "Non-rival in nature",
        c: "Subject to rapid physical asset wear and depreciation",
        d: "Categorized under private consumer goods",
        correct: "b"
    }, //
    {
        question: "A pricing scenario where an entry-seeking firm faces an incumbent that sets prices below average variable cost to inflict financial harm is:",
        a: "Peak-load optimization pricing",
        b: "Predatory pricing",
        c: "Block tariff structuring",
        d: "Markup cost allocation",
        correct: "b"
    }, //
    {
        question: "The pricing system utilized by utilities where higher unit rates are charged during periods of absolute peak network utilization is:",
        a: "Two-part tariff pricing",
        b: "Peak-load pricing",
        c: "First-degree price discrimination",
        d: "Resale price maintenance",
        correct: "b"
    }, //
    {
        question: "A pricing contract where a customer pays a fixed upfront entry fee plus a constant usage fee per unit consumed is a:",
        a: "Tie-in sale arrangement",
        b: "Two-part tariff",
        c: "Bundled commodity pricing",
        d: "Second-degree discrimination scheme",
        correct: "b"
    }, //
    {
        question: "The market standard where a manufacturer legally forces retail stores to sell its product at or above a specified price floor is:",
        a: "Exclusive dealing clauses",
        b: "Resale price maintenance (RPM)",
        c: "Predatory cost containment",
        d: "Dual distribution structuring",
        correct: "b"
    }, //
    {
        question: "The industrial market index calculated by summing the squared market shares of all firms in an industry is the:",
        a: "Four-Firm Concentration Ratio",
        b: "Herfindahl-Hirschman Index (HHI)",
        c: "Gini structural tracker",
        d: "Lerner coefficient scale",
        correct: "b"
    }, //
    {
        question: "A market structure containing exactly two dominant competing manufacturing firms is alternative defined as a(n):",
        a: "Monopoly",
        b: "Duopoly",
        c: "Cartel coalition",
        d: "Monopsony",
        correct: "b"
    }, //
    {
        question: "The key microeconomic property defining a monopsony market is the presence of a:",
        a: "Single dominant seller of a product",
        b: "Single dominant buyer of an input or good",
        c: "Small group of tightly colluding cartel leaders",
        d: "Complete absence of barriers to industry exit",
        correct: "b"
    }, //
    {
        question: "In a labor monopsony, a firm hires workers up to the point where the marginal revenue product of labor equals the input's:",
        a: "Market average variable cost",
        b: "Marginal factor cost of labor ($MFC_L$)",
        c: "Nominal market wage rate floor",
        d: "Average physical product trajectory",
        correct: "b"
    }, //
    {
        question: "The marginal factor cost curve of a monopsonist employer is located:",
        a: "Perfect below the market labor supply curve",
        b: "Above the upward-sloping market labor supply curve",
        c: "Completely horizontal at all wage checkpoints",
        d: "Identical to the marginal product curve",
        correct: "b"
    }, //
    {
        question: "A market structure where a single labor union (monopoly seller of labor) faces a single monopsony employer creates a situation of:",
        a: "Perfect competition equilibrium",
        b: "Bilateral monopoly",
        c: "Contestable franchise deadlock",
        d: "Vertical integration pricing",
        correct: "b"
    }, //
    {
        question: "An econometric variable that takes values of zero or one to model qualitative shifts across sample strata is a:",
        a: "Stochastic disturbance term",
        b: "Dummy variable",
        c: "Continuous parameter estimator",
        d: "Instrumental proxy index",
        correct: "b"
    }, //
    {
        question: "If a regression model contains 4 distinct seasonal categories, how many seasonal dummy variables should be added to avoid the dummy variable trap?",
        a: "Four dummies",
        b: "Three dummies",
        c: "Five dummies",
        d: "Two dummies",
        correct: "b"
    }, //
    {
        question: "Falling into the dummy variable trap creates what severe mathematical limitation for an OLS regression engine?",
        a: "Severe first-order residual heteroscedasticity",
        b: "Perfect multicollinearity, making matrix inversion impossible",
        c: "Spurious time-series cointegration trends",
        d: "A permanent drop in the model's total R-squared",
        correct: "b"
    }, //
    {
        question: "The econometric specification error that occurs when a researcher leaves out a relevant explanatory factor is:",
        a: "Inclusion of an irrelevant variable",
        b: "Omitted variable bias",
        c: "Measurement error parameter shifting",
        d: "Functional form distortion",
        correct: "b"
    }, //
    {
        question: "Omitted variable bias causes the remaining OLS parameter estimates to become structurally:",
        a: "Efficient and consistent in large samples",
        b: "Biased and inconsistent",
        c: "Completely blue and unbiased",
        d: "Symmetrical around true population limits",
        correct: "b"
    }, //
    {
        question: "Including an completely irrelevant independent variable in an OLS specification results in a loss of parameter:",
        a: "Unbiasedness",
        b: "Efficiency (standard errors become larger)",
        c: "Linearity attributes",
        d: "Sample observation size",
        correct: "b"
    }, //
    {
        question: "The Ramsey RESET test is an architectural diagnostic tool executed to confirm if a model suffers from:",
        a: "Residual non-normality",
        b: "Incorrect functional form or omitted variables (misspecification)",
        c: "Perfect multicollinearity anomalies",
        d: "Higher-order lag autocorrelation",
        correct: "b"
    }, //
    {
        question: "If a researcher encounters measurement error inside the dependent variable, the OLS error term variance will:",
        a: "Drop to perfect zero",
        b: "Increase, but the estimators remain unbiased",
        c: "Cause parameter estimates to bias toward zero",
        d: "Eliminate structural heteroscedastic factors",
        correct: "b"
    }, //
    {
        question: "Measurement error specifically inside the independent explanatory variable causes OLS estimates to experience:",
        a: "Zero structural distortion properties",
        b: "Attenuation bias (estimates are biased toward zero)",
        c: "An exponential rise in parameter efficiency",
        d: "Perfect alignment with Gauss-Markov ideals",
        correct: "b"
    }, //
    {
        question: "The classic econometric test applied to verify if sample parameters are structurally stable across different time breaks or subsamples is the:",
        a: "White Test",
        b: "Chow Test",
        c: "Hausman Specification Test",
        d: "Breusch-Pagan Indicator",
        correct: "b"
    }, //
    {
        question: "The mathematical slope of a consumer's budget line under standard two-good frameworks corresponds to the:",
        a: "Marginal Rate of Substitution (MRS)",
        b: "Ratio of the two product prices (relative price ratio)",
        c: "Marginal utility of the luxury asset",
        d: "Income elasticity coefficient index",
        correct: "b"
    }, //
    {
        question: "If a consumer's nominal budget expands by 100% while the market prices of all goods also rise by exactly 100%, the budget line will:",
        a: "Shift outward parallel to the old axis",
        b: "Remain perfectly unchanged",
        c: "Rotate inward along the vertical intercept",
        d: "Become perpendicular to the original orientation",
        correct: "b"
    }, //
    {
        question: "A basic axiom of consumer choice asserting that if bundle A is preferred to B, and B is preferred to C, then A must be preferred to C is:",
        a: "Completeness",
        b: "Transitivity",
        c: "Non-satiation",
        d: "Strict convexity",
        correct: "b"
    }, //
    {
        question: "The economic phenomenon where a consumer desires a good less because others are visibly consuming it is the:",
        a: "Bandwagon effect",
        b: "Snob effect",
        c: "Veblen paradox track",
        d: "Giffen price inversion",
        correct: "b"
    }, //
    {
        question: "The economic phenomenon where a consumer's demand increases simply because others are buying the product is the:",
        a: "Snob effect",
        b: "Bandwagon effect",
        c: "Income expansion effect",
        d: "Substitution tracking state",
        correct: "b"
    }, //
    {
        question: "If a production function displays constant returns to scale, its long-run average cost (LRAC) curve will be drawn as:",
        a: "An upward-sloping straight line",
        b: "A perfectly flat horizontal line",
        c: "A downward-sloping asymptotic arc",
        d: "A vertical path at full capacity",
        correct: "b"
    }, //
    {
        question: "The vertical distance between a firm's Total Cost (TC) curve and its Total Variable Cost (TVC) curve equals:",
        a: "Marginal Cost (MC)",
        b: "Total Fixed Cost (TFC)",
        c: "Average Total Cost (ATC)",
        d: "Economic profit margin",
        correct: "b"
    }, //
    {
        question: "As a firm expands output, its Average Fixed Cost (AFC) curve will continuously:",
        a: "Rise at an accelerating rate",
        b: "Decline, approaching the horizontal axis asymptotically",
        c: "Remain perfectly horizontal across all scales",
        d: "Drop to a minimum and then spike upward",
        correct: "b"
    }, //
    {
        question: "The short-run Marginal Cost (MC) curve cuts both the short-run AVC and ATC curves at their:",
        a: "Absolute peak inflection points",
        b: "Absolute minimum points",
        c: "Horizontal axis intersection coordinates",
        d: "Origin baselines",
        correct: "b"
    }, //
    {
        question: "Under perfect competition, the industry's long-run supply curve is perfectly flat if the sector is a:",
        a: "Increasing-cost industry",
        b: "Constant-cost industry",
        c: "Decreasing-cost industry",
        d: "Regulated monopoly sector",
        correct: "b"
    }, //
    {
        question: "In an increasing-cost industry, long-run economic expansion shifts the individual firm's cost curves upward because:",
        a: "Firms deploy obsolete software packages",
        b: "Input prices increase as industry output expands",
        c: "The government raises corporate taxes incrementally",
        d: "Worker physical efficiency plummets",
        correct: "b"
    }, //
    {
        question: "A progressive tax structure implies that as an individual's taxable income increases, their average tax rate will:",
        a: "Decline steadily",
        b: "Increase",
        c: "Stay perfectly identical",
        d: "Drop instantly to zero",
        correct: "b"
    }, //
    {
        question: "The economic index that relates the percentage change in quantity demanded to a 1% change in product price is the:",
        a: "Income elasticity tracker",
        b: "Price elasticity of demand",
        c: "Cross-price substitution ratio",
        d: "Marginal rate of technical exchange",
        correct: "b"
    }, //
    {
        question: "If a product's price elasticity of demand is exactly equal to 2, a 10% price drop will cause quantity demanded to:",
        a: "Decrease by 20%",
        b: "Increase by 20%",
        c: "Increase by 5%",
        d: "Remain completely steady",
        correct: "b"
    }, //
    {
        question: "When a market demand curve is perfectly vertical, the price elasticity of demand is:",
        a: "Infinitely large (elastic)",
        b: "Perfect zero (completely inelastic)",
        c: "Equal to one (unitary)",
        d: "A negative fractional value",
        correct: "b"
    }, //
    {
        question: "If a firm increases its product price and finds its total revenue increases, the demand for its product must be:",
        a: "Price elastic",
        b: "Price inelastic",
        c: "Unitary elastic",
        d: "Infinitely elastic",
        correct: "b"
    }, //
    {
        question: "The economic parameter tracking how much a consumer is willing to give up of one good to obtain an extra unit of another good is the:",
        a: "Marginal rate of technical substitution",
        b: "Marginal rate of substitution (MRS)",
        c: "Elasticity of scale factor",
        d: "Transformation opportunity frontier",
        correct: "b"
    }, //
    {
        question: "The locus of input combinations that yield an identical total monetary cost profile to a firm is the:",
        a: "Isoquant",
        b: "Isocost line",
        c: "Expansion path",
        d: "Production contract curve",
        correct: "b"
    }, //
    {
        question: "If a firm's inputs double and its output increases by exactly 100%, the production process displays:",
        a: "Increasing returns to scale",
        b: "Constant returns to scale",
        c: "Decreasing returns to scale",
        d: "Diminishing factor returns",
        correct: "b"
    }, //
    {
        question: "The total cost of production recorded on accounting ledger sheets that involves direct monetary outlays is called:",
        a: "Implicit cost",
        b: "Explicit cost",
        c: "Opportunity cost",
        d: "Sunk expense",
        correct: "b"
    }, //
    {
        question: "To maximize short-run total profits, any firm must select an operational output level where:",
        a: "Total revenue matches total cost profiles",
        b: "Marginal revenue equals marginal cost",
        c: "Average total cost drops to its absolute floor",
        d: "Price is equal to average variable cost",
        correct: "b"
    }, //
    {
        question: "In the long-run equilibrium of a perfectly competitive industry, all surviving firms operate at:",
        a: "Maximum economic profit thresholds",
        b: "The minimum point of their long-run average cost curve (zero economic profit)",
        c: "A level dictated by central trade boards",
        d: "Negative structural accounting margins",
        correct: "b"
    }, //
    {
        question: "A market sector dominated by a single seller supplying a unique item with zero close substitutes is a:",
        a: "Perfect competition framework",
        b: "Monopoly",
        c: "Monopolistic competition sector",
        d: "Oligopoly",
        correct: "b"
    }, //
    {
        question: "The core defining property of monopolistic competition that differentiates it from perfect competition is:",
        a: "Extremely high operational barriers to entry",
        b: "Product differentiation among sellers",
        c: "Mutual structural pricing interdependence",
        d: "Price-taking behavior across all scales",
        correct: "b"
    }, //
    {
        question: "The practice of charging different prices to different consumer segments for the same exact commodity is called:",
        a: "Markup cost allocation",
        b: "Price discrimination",
        c: "Predatory containment styling",
        d: "Marginal cost optimization",
        correct: "b"
    }, //
    {
        question: "An allocation of society's resources is Pareto efficient if it is entirely impossible to make one citizen better off without:",
        a: "Levying a high income tax surcharge",
        b: "Making at least one other citizen worse off",
        c: "Inducing a structural trade deficit",
        d: "Halting capital investment projects",
        correct: "b"
    }, //
    {
        question: "The contract curve traced within an Edgeworth Box framework represents the locus of points where:",
        a: "Consumer disposable income profile is balanced",
        b: "The consumers' indifference curves are tangent (MRS are equal)",
        c: "The marginal product charts intersect perfectly",
        d: "Market price allocations are fixed by courts",
        correct: "b"
    }, //
    {
        question: "A factory operating upwind that discharges smoke without paying for the downwind agricultural crop damage creates a:",
        a: "Pure public good anomaly",
        b: "Negative externality",
        c: "Asymmetric information deadlock",
        d: "Monopoly deadweight distortion",
        correct: "b"
    }, //
    {
        question: "The macroeconomic calculation of GDP using the expenditure approach sums consumption, investment, government purchases, and:",
        a: "Gross national asset balances",
        b: "Net exports (Exports minus Imports)",
        c: "Total intermediate wholesale receipts",
        d: "Transfer wealth vouchers",
        correct: "b"
    }, //
    {
        question: "Real GDP measures a nation's final output adjusted explicitly to eliminate distortions caused by:",
        a: "Population migration trends",
        b: "Price changes (inflation or deflation)",
        c: "Capital depreciation modifications",
        d: "Foreign asset ownership transactions",
        correct: "b"
    }, //
    {
        question: "Unemployment that occurs naturally as workers leave positions to search for alternative matching career roles is:",
        a: "Cyclical unemployment",
        b: "Frictional unemployment",
        c: "Structural unemployment",
        d: "Disguised unemployment",
        correct: "b"
    }, //
    {
        question: "Structural unemployment is primarily driven by:",
        a: "A temporary cyclical reduction in aggregate demand",
        b: "A fundamental mismatch between worker skill sets and evolving industry needs",
        c: "Regular calendar weather variations",
        d: "The standard search timelines of recent graduates",
        correct: "b"
    }, //
    {
        question: "The vertical orientation of the Long-Run Aggregate Supply (LRAS) curve demonstrates that long-run output is determined by:",
        a: "The nominal central bank money supply",
        b: "Factors of production (labor, capital) and technology",
        c: "The absolute scale of national prices",
        d: "Short-run fiscal expansion metrics",
        correct: "b"
    }, //
    {
        question: "The multi-stage spending chain where an initial autonomous increase in government spending results in a larger final shift in aggregate demand is the:",
        a: "Acceleration principle",
        b: "Keynesian Multiplier effect",
        c: "Fisher translation loop",
        d: "Solow residual calculation",
        correct: "b"
    }, //
    {
        question: "The velocity of money tracking metric captures the average frequency with which a unit of currency is used to buy:",
        a: "Financial equities and treasury bonds within a year",
        b: "Final goods and services included in GDP over a given timeframe",
        c: "Imported industrial raw inputs",
        d: "Central bank credit intervention notes",
        correct: "b"
    }, //
    {
        question: "An inflation tax represents the structural revenue generated by governments when they:",
        a: "Levy a high sales tax on retail commodities",
        b: "Print money to finance expenditures, which erodes the purchasing power of public cash balances",
        c: "Tax capital gains at an accelerated inflation index rate",
        d: "Impose structural fines on price-hiking corporations",
        correct: "b"
    }, //
    {
        question: "If actual inflation turns out to be lower than economic agents anticipated, wealth is redistributed from:",
        a: "Lenders to borrowers",
        b: "Borrowers to lenders",
        c: "Domestic retailers to foreign exporters",
        d: "The fiscal authority to commercial banking syndicates",
        correct: "b"
    }, //
    {
        question: "The Lucas Critique argues that macroeconomic evaluation models are unreliable if they assume human behavioral parameters remain constant when:",
        a: "The sample dataset is expanded",
        b: "Economic agents alter their expectations due to a change in policy rules",
        c: "The central bank modifies its base deflation index year",
        d: "Tariff protection parameters are dismantled",
        correct: "b"
    }, //
    {
        question: "The Life-Cycle Hypothesis states that rational individuals smooth consumption across time by:",
        a: "Spending all income while young",
        b: "Accumulating savings during peak working years and dissaving during retirement",
        c: "Relying on state welfare payouts exclusively in old age",
        d: "Limiting tracking to necessity baskets permanently",
        correct: "b"
    }, //
    {
        question: "In the simple Quantity Theory of Money framework, assuming velocity ($V$) and real output ($Y$) are perfectly fixed, a 10% monetary base expansion produces:",
        a: "A 10% reduction in nominal policy rates",
        b: "A 10% increase in the aggregate price level ($P$)",
        c: "A 5% surge in real national income",
        d: "Zero change across nominal pricing metrics",
        correct: "b"
    }, //
    {
        question: "The marginal product of labor tracks the additional physical output created by adding one unit of labor, holding:",
        a: "The market price of the good fixed",
        b: "All other productive factors (like capital) constant",
        c: "The nominal wage parameter steady",
        d: "The corporate total profit target steady",
        correct: "b"
    }, //
    {
        question: "A Cobb-Douglas production function whose parameter exponents sum to exactly one ($\alpha + \beta = 1$) exhibits:",
        a: "Increasing returns to scale",
        b: "Constant returns to scale",
        c: "Decreasing returns to scale",
        d: "Diminishing marginal returns across all variables simultaneously",
        correct: "b"
    }, //
    {
        question: "For an inferior good, a positive increase in consumer disposable income shifts the individual demand curve:",
        a: "Rightward and upward",
        b: "Leftward and downward",
        c: "Into a perfectly vertical line",
        d: "Without altering baseline intercept configurations",
        correct: "b"
    }, //
    {
        question: "The Envelope Theorem implies that when maximizing a system, the first derivative of the optimized value function with respect to an exogenous parameter equals the:",
        a: "Second derivative of the direct utility curve",
        b: "Partial derivative of the objective function evaluated directly at optimal parameters",
        c: "Total sum of squared econometric residual values",
        d: "Slope of the long-run marginal cost expansion path",
        correct: "b"
    }, //
    {
        question: "A pure monopolist maximizes total profits by setting output where marginal revenue equals marginal cost, yielding a market price that is:",
        a: "Equal to marginal cost parameters",
        b: "Greater than marginal cost",
        c: "Less than marginal cost parameters",
        d: "Equal to average fixed overhead floors",
        correct: "b"
    }, //
    {
        question: "The deadweight loss of a monopoly measures the economic inefficiency caused by producing an output level that is:",
        a: "Greater than the socially optimal competitive output level",
        b: "Less than the socially optimal competitive output level",
        c: "Equal to the absolute physical capacity threshold of manufacturing plants",
        d: "Priced below average variable production costs",
        correct: "b"
    }, //
    {
        question: "The Second Fundamental Theorem of Welfare Economics states that any Pareto efficient allocation can be sustained as a competitive market equilibrium, provided:",
        a: "The fiscal authority fixes all resource prices directly",
        b: "Society's initial endowments can be redistributed via lump-sum transfers",
        c: "All private monopolies are instantly dismantled by courts",
        d: "Transaction inputs are completely eliminated from trade networks",
        correct: "b"
    }, //
    {
        question: "The Pareto criterion states that a policy modification is highly desirable if it makes at least one person better off without:",
        a: "Altering the total tax receipts gathered by the state treasury",
        b: "Making any other individual in society worse off",
        c: "Requiring a shift in baseline factor calibrations",
        d: "Causing a contraction in real GDP growth metrics",
        correct: "b"
    }, //
    {
        question: "The Arrow Impossibility Theorem proves that no voting system can translate individual preferences into a rational social ranking without violating axioms like:",
        a: "The law of diminishing marginal substitution",
        b: "Non-dictatorship and the independence of irrelevant alternatives",
        c: "The transitivity of cardinal accounting tracking systems",
        d: "The first-order optimization settings of welfare grids",
        correct: "b"
    }, //
    {
        question: "The econometric problem that occurs when the variance of the residuals is not constant across observations is known as:",
        a: "Autocorrelation",
        b: "Heteroscedasticity",
        c: "Multicollinearity",
        d: "Endogeneity",
        correct: "b"
    }, //
    {
        question: "When a time-series regression exhibits a high $R^2$ but a very low Durbin-Watson statistic between non-stationary variables, it is a:",
        a: "Cointegrated system",
        b: "Spurious regression",
        c: "BLUE specification",
        d: "Stationary sequence",
        correct: "b"
    }, //
    {
        question: "The diagnostic test used to check whether residuals match a normal distribution profile is the:",
        a: "White test",
        b: "Jarque-Bera test",
        d: "RESET test",
        c: "Chow validation test",
        correct: "b"
    }, //
    {
        question: "If an econometrician omits a relevant variable from a regression model, the remaining parameters suffer from:",
        a: "Simultaneity tracking",
        b: "Omitted variable bias",
        c: "Measurement error distortion",
        d: "Heteroscedastic smoothing",
        correct: "b"
    }, //
    {
        question: "The integration order of a time-series variable that must be differenced exactly once to achieve stationarity is:",
        a: "I(0)",
        b: "I(1)",
        c: "I(2)",
        d: "I(3)",
        correct: "b"
    }
	,{
        question: "An indifference curve exhibits a downward slope and is convex to the origin due to the principle of:",
        a: "Diminishing marginal utility",
        b: "Diminishing marginal rate of substitution (MRS)",
        c: "Diminishing marginal returns to an input",
        d: "Increasing opportunity costs of consumption",
        correct: "b"
    }, //
    {
        question: "If two goods are perfect substitutes, the indifference curves will graphically appear as:",
        a: "L-shaped curves right-angled at the origin",
        b: "Downward-sloping straight lines",
        c: "Convex curves asymptotic to both axes",
        d: "Perfectly vertical lines",
        correct: "b"
    }, //
    {
        question: "The locus of utility-maximizing consumption bundles as a consumer's income varies, holding prices constant, is the:",
        a: "Price-consumption curve",
        b: "Income-consumption curve",
        c: "Engel curve",
        d: "Demand trajectory",
        correct: "b"
    }, //
    {
        question: "An Engel curve for a necessity good exhibits what graphical property?",
        a: "An upward slope at a decreasing rate",
        b: "An upward slope at an increasing rate",
        c: "A perfectly horizontal path",
        d: "A downward slope throughout",
        correct: "a"
    }, //
    {
        question: "The substitution effect measures the change in consumption results solely from a change in relative prices, holding:",
        a: "Nominal income perfectly constant",
        b: "Real income or utility constant",
        c: "The prices of all other items constant",
        d: "The consumer's budget allocation constant",
        correct: "b"
    }, //
    {
        question: "According to Slutsky's breakdown method, the substitution effect keeps which of the following constant?",
        a: "The original utility level",
        b: "The original purchasing power (ability to buy the original bundle)",
        c: "The nominal savings rate",
        d: "The consumer surplus metric",
        correct: "b"
    }, //
    {
        question: "For a Veblen good, the quantity demanded increases when the price rises because consumers perceive it as a symbol of:",
        a: "Inelastic supply conditions",
        b: "High social status or exclusivity",
        c: "Inferior material construction",
        d: "Government price subsidization",
        correct: "b"
    }, //
    {
        question: "The law of diminishing marginal returns states that as more units of a variable input are added to a fixed input, eventually:",
        a: "Total product begins to fall instantly",
        b: "The marginal product of the variable input declines",
        c: "Average variable cost drops to zero",
        d: "The expansion path shifts inward",
        correct: "b"
    }, //
    {
        question: "When Marginal Physical Product (MPP) is exactly equal to Average Physical Product (APP), the APP curve is:",
        a: "Rising at its maximum acceleration",
        b: "At its absolute maximum point",
        c: "Falling steadily toward the horizontal axis",
        d: "Equal to zero",
        correct: "b"
    }, //
    {
        question: "An isocost line illustrates all combinations of two productive inputs that can be purchased for a given:",
        a: "Level of total physical output",
        b: "Total monetary expenditure or cost",
        c: "Rate of technological efficiency",
        d: "Level of producer surplus",
        correct: "b"
    }, //
    {
        question: "A production system exhibits decreasing returns to scale if doubling all inputs causes total output to:",
        a: "Double exactly",
        b: "Less than double",
        c: "More than double",
        d: "Drop to absolute zero",
        correct: "b"
    }, //
    {
        question: "The long-run average cost (LRAC) curve is often called an 'envelope curve' because it wraps around a series of:",
        a: "Long-run marginal cost paths",
        b: "Short-run average total cost (SRATC) curves",
        c: "Short-run marginal revenue lines",
        d: "Isocost trajectory matrices",
        correct: "b"
    }, //
    {
        question: "In economic theory, accounting profit equals total revenue minus:",
        a: "Implicit costs exclusively",
        b: "Explicit cash costs exclusively",
        c: "Both explicit and implicit costs",
        d: "Sunk structural overheads",
        correct: "b"
    }, //
    {
        question: "An individual firm operating under a perfectly competitive market faces a demand curve that is:",
        a: "Downward-sloping and highly inelastic",
        b: "Perfectly horizontal (infinitely elastic)",
        c: "Perfectly vertical (infinitely inelastic)",
        d: "Unitary elastic at all production checkpoints",
        correct: "b"
    }, //
    {
        question: "A perfectly competitive firm will temporarily shut down operations in the short run if the market price drops below the minimum of:",
        a: "Average Total Cost (ATC)",
        b: "Average Variable Cost (AVC)",
        c: "Marginal Cost (MC)",
        d: "Average Fixed Cost (AFC)",
        correct: "b"
    }, //
    {
        question: "Under monopoly conditions, the firm's marginal revenue is less than price (MR < P) because the firm faces a:",
        a: "Horizontal individual demand line",
        b: "Downward-sloping market demand curve",
        c: "Perfectly inelastic regulatory supply limit",
        d: "Highly competitive pricing floor",
        correct: "b"
    }, //
    {
        question: "The supply curve of a pure monopolist firm is theoretically:",
        a: "The marginal cost curve above average variable cost",
        b: "Undefined, as no single unique price-quantity supply relationship exists independent of demand",
        c: "Perfectly vertical at full capacity output",
        d: "Identical to the average variable cost trajectory",
        correct: "b"
    }, //
    {
        question: "Third-degree price discrimination involves segmenting buyers based on distinct differences in their:",
        a: "Total historical volume of consumption",
        b: "Price elasticity of demand",
        c: "Absolute geographic proximity to manufacturing plants",
        d: "Age and gender categories alone",
        correct: "b"
    }, //
    {
        question: "The Lerner Index measures a firm's degree of monopoly power and is mathematically expressed as:",
        a: "(P + MC) / P",
        b: "(P - MC) / P",
        c: "(MC - P) / MC",
        d: "P / (P - MC)",
        correct: "b"
    }, //
    {
        question: "A Nash equilibrium strategy is a dominant strategy if it is a player's optimal choice:",
        a: "Only if the opponent plays their worst possible move",
        b: "Regardless of the strategies chosen by any other players",
        c: "Only within a cooperative matching coalition setting",
        d: "If the game is iterated an infinite number of times",
        correct: "b"
    }, //
    {
        question: "The Cournot duopoly model assumes that competing firms make decisions by choosing their:",
        a: "Prices simultaneously",
        b: "Quantities simultaneously",
        c: "Prices sequentially",
        d: "Market shares via collusion",
        correct: "b"
    }, //
    {
        question: "The kinked-demand curve model of oligopoly explains why prices in such markets tend to be:",
        a: "Highly volatile and unpredictable",
        b: "Rigid or sticky over time",
        c: "Equal to marginal cost at all points",
        d: "Determined purely by government mandate",
        correct: "b"
    }, //
    {
        question: "The market problem where healthy individuals avoid purchasing health insurance, leaving a pool of high-risk buyers, is:",
        a: "Moral hazard",
        b: "Adverse selection",
        c: "Market signaling",
        d: "Principal-agent distortion",
        correct: "b"
    }, //
    {
        question: "An action taken by an uninformed party to induce an informed party to reveal private information is called:",
        a: "Signaling",
        b: "Screening",
        c: "Bargaining",
        d: "Internalizing",
        correct: "b"
    }, //
    {
        question: "The social cost of a negative externality can be illustrated as the vertical distance between the:",
        a: "Private demand and social demand curves",
        b: "Private marginal cost and social marginal cost curves",
        c: "Average variable cost and marginal cost lines",
        d: "Total revenue and total cost parameters",
        correct: "b"
    }, //
    {
        question: "A public good is non-rival in consumption, which means that:",
        a: "It is impossible to exclude anyone from using it",
        b: "One person's use of the good does not reduce its availability to others",
        c: "The good is provided free of charge by private firms",
        d: "There are zero transaction costs involved in production",
        correct: "b"
    }, //
    {
        question: "The tragedy of the commons occurs because common resources are characteristically:",
        a: "Excludable but non-rival",
        b: "Non-excludable but rival",
        c: "Non-excludable and non-rival",
        d: "Excludable and rival",
        correct: "b"
    }, //
    {
        question: "Gross Domestic Product (GDP) is defined as the total market value of all:",
        a: "Intermediate and final goods produced by a nation's citizens globally",
        b: "Final goods and services produced within a country's borders in a given year",
        c: "Consumer products sold in domestic retail networks",
        d: "Financial assets and equities traded within a year",
        correct: "b"
    }, //
    {
        question: "To calculate Net Domestic Product (NDP), we subtract what metric from Gross Domestic Product?",
        a: "Indirect business taxes",
        b: "Depreciation (consumption of fixed capital)",
        c: "Net foreign factor income",
        d: "Total government transfer payments",
        correct: "b"
    }, //
    {
        question: "The consumer price index (CPI) is a fixed-weight index that tends to suffer from:",
        a: "Implicit deflator compression",
        b: "Substitution bias, overstating the true cost of living",
        c: "Quality deterioration omission, understating inflation",
        d: "Volatile chain-weighted matching adjustments",
        correct: "b"
    }, //
    {
        question: "If the nominal interest rate is 8% and the inflation rate is 3%, what is the exact real interest rate based on the Fisher identity?",
        a: "11%",
        b: "5%",
        c: "2.6%",
        d: "24%",
        correct: "b"
    }, //
    {
        question: "The natural rate of unemployment is defined as the sum of:",
        a: "Cyclical and structural unemployment",
        b: "Frictional and structural unemployment",
        c: "Cyclical and frictional unemployment",
        d: "Seasonal and disguised unemployment",
        correct: "b"
    }, //
    {
        question: "According to classical macroeconomic theory, money neutrality implies that changes in the money supply affect:",
        a: "Both real output and nominal prices",
        b: "Nominal variables only, leaving real variables unchanged",
        c: "Real variables only, leaving nominal values unchanged",
        d: "Neither nominal nor real variables in the long run",
        correct: "b"
    }, //
    {
        question: "The mathematical slope of the IS curve depends heavily on the size of the multiplier and the:",
        a: "Income elasticity of the money supply",
        b: "Interest sensitivity of investment expenditure",
        c: "Price elasticity of aggregate imports",
        d: "Velocity coefficient of checking deposits",
        correct: "b"
    }, //
    {
        question: "The LM curve will shift to the right if there is an increase in the:",
        a: "Domestic aggregate price level",
        b: "Nominal supply of money by the central bank",
        c: "Transaction demand for cash assets",
        d: "Autonomous corporate tax baseline",
        correct: "b"
    }, //
    {
        question: "In a small open economy with a fixed exchange rate system, an expansionary monetary policy causes:",
        a: "A large, permanent increase in real national income",
        b: "No change in income as central bank reserves flow out to defend the peg",
        c: "An immediate appreciation of the nominal currency value",
        d: "A structural drop in the domestic price index",
        correct: "b"
    }, //
    {
        question: "In a small open economy with a flexible exchange rate system, a fiscal expansion fails to change GDP because it leads to:",
        a: "A drop in the money supply",
        b: "An appreciation of the currency that crowds out net exports completely",
        c: "A structural decline in the domestic interest rate",
        d: "A massive flight of foreign capital",
        correct: "b"
    }, //
    {
        question: "According to Milton Friedman's permanent income hypothesis, the marginal propensity to consume out of transitory income is close to:",
        a: "One",
        b: "Zero",
        c: "The long-run average savings rate",
        d: "Minus one",
        correct: "b"
    }, //
    {
        question: "The sacrifice ratio measures the percentage of a year's real GDP that must be foregone to reduce inflation by:",
        a: "Five percent",
        b: "One percentage point",
        c: "Ten percentage points",
        d: "A standard deviation unit",
        correct: "b"
    }, //
    {
        question: "The structural view that inflation is always and everywhere a monetary phenomenon is a core tenet of:",
        a: "Keynesian Economics",
        b: "Monetarism",
        c: "New Classical Macroeconomics",
        d: "Real Business Cycle Theory",
        correct: "b"
    }, //
    {
        question: "In the Solow-Swan growth model, the economy reaches a steady state when saving per worker balances:",
        a: "The marginal product of labor",
        b: "Depreciation and capital widening requirements per worker",
        c: "The real wage index of industrial sectors",
        d: "The autonomous balance of payments account",
        correct: "b"
    }, //
    {
        question: "The 'Golden Rule' level of capital accumulation in the Solow growth model maximizes steady-state:",
        a: "Total output per capita",
        b: "Consumption per worker",
        c: "Gross national saving rates",
        d: "Capital-labor ratios",
        correct: "b"
    }, //
    {
        question: "Endogenous growth models differ from the Solow model because they assume production functions exhibit:",
        a: "Diminishing returns to aggregate capital accumulation",
        b: "Constant or increasing returns to scale for aggregate capital",
        c: "Perfect wage flexibility across labor markets",
        d: "Exogenous technological shocks exclusively",
        correct: "b"
    }, //
    {
        question: "The economic situation where low-income countries grow faster than high-income countries, catching up over time, is called:",
        a: "Structural divergence",
        b: "Convergence",
        c: "The Lewis transformation",
        d: "Agglomeration economics",
        correct: "b"
    }, //
    {
        question: "The absolute quantitative index used to measure the extent of inequality in an income distribution is the:",
        a: "Lorenz coefficient",
        b: "Gini Coefficient",
        c: "Theil Entropy tracker",
        d: "Headcount ratio",
        correct: "b"
    }, //
    {
        question: "The absolute poverty headcount index measures the proportion of a nation's population living below:",
        a: "The average national median wage income",
        b: "A strictly specified, scientifically determined minimum consumption threshold",
        c: "The tax exemption limit set by the ministry of finance",
        d: "The global per capita wealth average",
        correct: "b"
    }, //
    {
        question: "The concept of 'Missing Markets' under rural development environments is primarily caused by:",
        a: "Excessive central government planning models",
        b: "High transaction costs and severe asymmetric information issues",
        c: "Rapid educational attainment among agricultural workers",
        d: "A structural surplus of foreign aid capital",
        correct: "b"
    }, //
    {
        question: "The classic 'Big Push' development model emphasizes the necessity of coordinated public investment to overcome:",
        a: "Agricultural crop diseases",
        b: "Market indivisibilities and scale complementaries",
        c: "Floating exchange rate volatility",
        d: "Omitted variable parameter bias",
        correct: "b"
    }, //
    {
        question: "The Prebisch-Singer hypothesis argues that over the long run, developing countries face a secular decline in their:",
        a: "Absolute labor force growth rates",
        b: "Commodity terms of trade relative to manufactured imports",
        c: "Gross infrastructure depreciation thresholds",
        d: "Marginal propensity to import capital goods",
        correct: "b"
    }, //
    {
        question: "A cornerstone econometric property of Ordinary Least Squares (OLS) estimators under the Gauss-Markov theorem is that they are:",
        a: "Biased but perfectly consistent in small sample frames",
        b: "Unbiased and have the minimum variance among all linear estimators",
        c: "Non-linearly distributed around zero expected error values",
        d: "Calculated without referencing residual sum metrics",
        correct: "b"
    }, //
    {
        question: "The coefficient of determination ($R^2$) represents the proportion of total variation in the dependent variable explained by:",
        a: "The error term variations exclusively",
        b: "The independent variables included within the regression model",
        c: "The structural sample size choices",
        d: "The individual parameter standard errors",
        correct: "b"
    }, //
    {
        question: "The adjusted R-squared ($\bar{R}^2$) index corrects for standard $R^2$ flaws by explicitly penalizing the inclusion of:",
        a: "Categorical dummy data points",
        b: "Additional explanatory independent variables that add little explanatory power",
        c: "Logarithmic variables in cross-sectional models",
        d: "Non-stationary time series vectors",
        correct: "b"
    }, //
    {
        question: "In an OLS setting, what diagnostic error occurs when the variance of the residuals changes across observations?",
        a: "Autocorrelation",
        b: "Heteroscedasticity",
        c: "Multicollinearity",
        d: "Endogeneity",
        correct: "b"
    }, //
    {
        question: "The Durbin-Watson diagnostic statistic ($d$) yields a value close to 2 if a regression model contains:",
        a: "Severe positive first-order autocorrelation",
        b: "Zero first-order autocorrelation among residuals",
        c: "Severe negative first-order autocorrelation",
        d: "Perfect linear collinearity across regressors",
        correct: "b"
    }, //
    {
        question: "If an econometric model exhibits severe multicollinearity, the estimated OLS coefficients become highly sensitive to:",
        a: "The specific diagnostic software used to run the estimation",
        b: "Small changes or updates to the sample observations",
        c: "The choice of the base year for inflation deflation",
        d: "The elimination of qualitative dummy categories",
        correct: "b"
    }, //
    {
        question: "The problem of endogeneity occurs when an explanatory independent variable is structurally correlated with:",
        a: "The dependent variable directly",
        b: "The stochastic error term of the model",
        c: "The qualitative baseline dummy state",
        d: "The model's intercepted tracking parameter",
        correct: "b"
    }, //
    {
        question: "Which of the following test metrics evaluates whether a subset of regression coefficients are simultaneously equal to zero?",
        a: "The individual t-test",
        b: "The joint F-test",
        c: "The Durbin-Watson test",
        d: "The Dickey-Fuller indicator",
        correct: "b"
    }, //
    {
        question: "The Breusch-Godfrey test is superior to the standard Durbin-Watson test because it can detect:",
        a: "Heteroscedasticity across multiple categorical groupings",
        b: "Higher-order autocorrelation and works in models with lagged dependent variables",
        c: "Perfect structural endogeneity among instrumental parameters",
        d: "Non-normal distributions within cross-sectional errors",
        correct: "b"
    }, //
    {
        question: "A time-series variable that requires first-differencing to become stationary is classified as being integrated of order:",
        a: "Zero — I(0)",
        b: "One — I(1)",
        c: "Two — I(2)",
        d: "Three — I(3)",
        correct: "b"
    }, //
    {
        question: "Running an OLS regression between two completely independent, non-stationary I(1) variables often produces a highly misleading:",
        a: "Spurious regression, characterized by a high $R^2$ and a low Durbin-Watson statistic",
        b: "Cointegrated system with minimum standard error values",
        c: "BLUE parameters estimation dashboard",
        d: "Stationary white-noise residual sequence",
        correct: "a"
    }, //
    {
        question: "The error correction model (ECM) is structurally utilized to link the short-run dynamics of a system to its:",
        a: "Cross-sectional dummy classifications",
        b: "Long-run cointegrated equilibrium state",
        c: "Instrumental variable tracking variances",
        d: "Omitted variable structural bias factors",
        correct: "b"
    }, //
    {
        question: "Which test statistic is specifically used to confirm whether the residuals from a linear regression match a normal distribution?",
        a: "The White test statistic",
        b: "The Jarque-Bera test statistic",
        c: "The Dickey-Fuller root metric",
        d: "The Durbin h-statistic",
        correct: "b"
    }, //
    {
        question: "David Ricardo's international trade framework assumes that the primary underlying factor determining production costs is:",
        a: "Physical machinery capital assets",
        b: "Labor time requirements",
        c: "The abundance of arable land infrastructure",
        d: "Central bank credit allocations",
        correct: "b"
    }, //
    {
        question: "The production possibility frontier (PPF) is concave to the origin due to:",
        a: "Constant opportunity costs of specialization",
        b: "Increasing opportunity costs as production of a good expands",
        c: "Diminishing consumer preferences for luxury items",
        d: "The presence of structural market failures",
        correct: "b"
    }, //
    {
        question: "If an economy is operating on its Production Possibility Frontier, it implies the nation:",
        a: "Is free from inflation and cyclical unemployment",
        b: "Is utilizing all available resources efficiently",
        c: "Has eliminated scarcity from its borders entirely",
        d: "Imports more goods than it exports",
        correct: "b"
    }, //
    {
        question: "An exceptional market condition where a price drop causes a reduction in quantity demanded describes a:",
        a: "Normal good",
        b: "Giffen good",
        c: "Luxury good",
        d: "Public good",
        correct: "b"
    }, //
    {
        question: "The cross-price elasticity of demand between two goods is positive if the items are:",
        a: "Complements",
        b: "Substitutes",
        c: "Inferior products",
        d: "Independent commodities",
        correct: "b"
    }, //
    {
        question: "The mathematical slope of an isoquant represents the:",
        a: "Marginal Rate of Substitution (MRS)",
        b: "Marginal Rate of Technical Substitution (MRTS)",
        c: "Ratio of input prices",
        d: "Elasticity of factor substitution",
        correct: "b"
    }, //
    {
        question: "A firm experiences constant returns to scale if doubling all inputs causes output to:",
        a: "Increase by exactly 100 percent",
        b: "Increase by exactly 200 percent",
        c: "Remain perfectly constant",
        d: "Increase by 50 percent",
        correct: "a"
    }, //
    {
        question: "Economic costs differ from accounting costs because economic costs include:",
        a: "Sunk costs and terminal taxes",
        b: "Implicit opportunity costs of owner-supplied inputs",
        c: "Explicit operational overhead expenditures",
        d: "Asset depreciation calculations alone",
        correct: "b"
    }, //
    {
        question: "To maximize total profit, any firm across any market structure must produce where:",
        a: "Price equals average total cost",
        b: "Marginal revenue equals marginal cost",
        c: "Total revenue reaches its absolute maximum",
        d: "Average variable cost is minimized",
        correct: "b"
    }, //
    {
        question: "In the long run, perfectly competitive firms earn zero economic profit because of:",
        a: "Collusive price-fixing agreements",
        b: "The freedom of entry and exit for firms",
        c: "Aggressive product differentiation strategies",
        d: "High government corporate tax tracking",
        correct: "b"
    }, //
    {
        question: "A market structure with many sellers offering slightly differentiated products is called:",
        a: "Perfect competition",
        b: "Monopolistic competition",
        c: "Oligopoly",
        d: "Monopoly",
        correct: "b"
    }, //
    {
        question: "First-degree price discrimination is alternatively known as:",
        a: "Block pricing segmentation",
        b: "Perfect price discrimination",
        c: "Market segment separation",
        d: "Peak-load optimization pricing",
        correct: "b"
    }, //
    {
        question: "An allocation of resources is Pareto efficient if:",
        a: "Income is distributed completely equally among all citizens",
        b: "It is impossible to make someone better off without making someone else worse off",
        c: "Total government tax revenues are maximized",
        d: "All markets clear without any consumer surplus",
        correct: "b"
    }, //
    {
        question: "The contract curve inside an Edgeworth Box maps the locus of points where:",
        a: "Consumers maximize their nominal income profiles",
        b: "The consumers' indifference curves are tangent to one another",
        c: "The budget constraints intersect at a right angle",
        d: "The marginal product of labor equals the real wage",
        correct: "b"
    }, //
    {
        question: "A negative spillover cost imposed on a third party without financial compensation is a:",
        a: "Public good market failure",
        b: "Negative externality",
        c: "Asymmetric information imbalance",
        d: "Monopoly deadweight distortion",
        correct: "b"
    }, //
    {
        question: "The calculation of GDP using the income approach aggregates wages, interest, corporate profits, and:",
        a: "Household consumption expenditures",
        b: "Indirect business taxes and depreciation allowances",
        c: "Net exports of goods and services",
        d: "Gross private domestic capital investments",
        correct: "b"
    }, //
    {
        question: "Real GDP measures a nation's total economic output evaluated at:",
        a: "Current market prices",
        b: "Constant base-year prices",
        c: "The global purchasing power parity average",
        d: "The wholesale producer cost limit",
        correct: "b"
    }, //
    {
        question: "Unemployment that tracks the regular seasonal patterns or cycles of specific industries is:",
        a: "Frictional unemployment",
        b: "Seasonal unemployment",
        c: "Structural unemployment",
        d: "Cyclical unemployment",
        correct: "b"
    }, //
    {
        question: "Cyclical unemployment is primarily driven by:",
        a: "Rapid structural technological shifts in the economy",
        b: "Shortfalls in aggregate demand during macroeconomic recessions",
        c: "The standard job matching timelines of recent graduates",
        d: "Regular calendar weather pattern changes",
        correct: "b"
    }, //
    {
        question: "The short-run Aggregate Supply curve slopes upward because of sticky wages or sticky prices, whereas the Long-Run Aggregate Supply curve is vertical because in the long run:",
        a: "Prices and wages are perfectly flexible and output depends on factors of production and technology",
        b: "The money supply becomes completely controlled by global trade",
        c: "Government spending drives out all private consumption choices",
        d: "The tax rates adjust automatically to inflation changes",
        correct: "a"
    }, //
    {
        question: "The Keynesian multiplier effect implies that an autonomous increase in government spending will shift Aggregate Demand by:",
        a: "An amount exactly equal to the initial expenditure increase",
        b: "An amount greater than the initial expenditure increase",
        c: "An amount less than the initial expenditure increase",
        d: "An amount determined by the nominal velocity of money",
        correct: "b"
    }, //
    {
        question: "The velocity of money measures the average frequency with which a unit of currency is used to buy:",
        a: "Stocks and corporate bonds in a given year",
        b: "Final goods and services included in GDP over a given period",
        c: "Imported commodities from foreign trading partners",
        d: "Central bank short-term reserve notes",
        correct: "b"
    }, //
    {
        question: "An inflation tax represents the structural revenue a government generates by:",
        a: "Levying a high excise tax on consumer items experiencing price jumps",
        b: "Printing money to pay for spending, which lowers the value of currency held by the public",
        c: "Taxing capital gains at an accelerated rate matching inflation indexes",
        d: "Imposing penalties on businesses that increase retail prices",
        correct: "b"
    }, //
    {
        question: "If actual inflation is lower than expected, wealth is redistributed from:",
        a: "Lenders to borrowers",
        b: "Borrowers to lenders",
        c: "Exporters to domestic firms",
        d: "The government to commercial banking groups",
        correct: "b"
    }, //
    {
        question: "The Lucas Critique argues that traditional policy evaluations are flawed if they assume that historical parameters remain unchanged when:",
        a: "The sample size of the dataset is expanded",
        b: "Economic agents change their expectations due to a change in policy rules",
        c: "The central bank shifts its base deflation index year",
        d: "Foreign trade barriers are systematically removed",
        correct: "b"
    }, //
    {
        question: "The Life-Cycle Hypothesis states that individuals smooth their consumption over time by:",
        a: "Spending all their income when they are young",
        b: "Saving during their peak working years and dissaving during retirement",
        c: "Relying entirely on government transfer payments in old age",
        d: "Limiting purchases to necessity items indefinitely",
        correct: "b"
    }, //
    {
        question: "In the simple Quantity Theory of Money framework, assuming velocity ($V$) and real output ($Y$) are constant, a 10% increase in the money supply leads to:",
        a: "A 10% decrease in the nominal interest rate",
        b: "A 10% increase in the aggregate price level ($P$)",
        c: "A 5% surge in real national output",
        d: "No change in nominal price thresholds",
        correct: "b"
    }, //
    {
        question: "The marginal product of labor represents the additional output generated by adding one more unit of labor, holding:",
        a: "The market price of the good constant",
        b: "All other productive inputs (like capital) constant",
        c: "The nominal wage rate perfectly fixed",
        d: "The firm's total profit profile steady",
        correct: "b"
    }, //
    {
        question: "A Cobb-Douglas production function with parameter exponents that sum to exactly one ($\alpha + \beta = 1$) exhibits:",
        a: "Increasing returns to scale",
        b: "Constant returns to scale",
        c: "Decreasing returns to scale",
        d: "Diminishing marginal returns across all inputs concurrently",
        correct: "b"
    }, //
    {
        question: "For an inferior good, an increase in consumer income shifts the individual demand curve:",
        a: "Rightward and upward",
        b: "Leftward and downward",
        c: "Into a perfectly vertical line",
        d: "Without altering the initial equilibrium points",
        correct: "b"
    }, //
    {
        question: "The Envelope Theorem implies that when optimizing a system, the first derivative of the optimized value function with respect to an exogenous parameter equals the:",
        a: "Second derivative of the direct utility curve",
        b: "Partial derivative of the objective function evaluated at the optimal choices",
        c: "Total sum of squared econometric residual factors",
        d: "Slope of the long-run marginal cost expansion path",
        correct: "b"
    }, //
    {
        question: "A pure monopolist maximizes profit by setting an output where marginal revenue equals marginal cost, resulting in a price that is:",
        a: "Equal to marginal cost",
        b: "Greater than marginal cost",
        c: "Less than marginal cost",
        d: "Equal to average fixed cost",
        correct: "b"
    }, //
    {
        question: "The deadweight loss of a monopoly measures the inefficiency caused by the firm producing an output level that is:",
        a: "Greater than the socially optimal competitive competitive output level",
        b: "Less than the socially optimal competitive output level",
        c: "Equal to the absolute capacity maximum of physical plants",
        d: "Priced below average variable production costs",
        correct: "b"
    }, //
    {
        question: "The Second Fundamental Theorem of Welfare Economics states that any Pareto efficient allocation can be achieved as a competitive market equilibrium, provided:",
        a: "The government fixes all resource prices directly",
        b: "Society's initial endowments can be redistributed via lump-sum transfers",
        c: "All private manufacturing monopolies are permanently outlawed",
        d: "Transaction costs are completely eliminated from trade networks",
        correct: "b"
    }, //
    {
        question: "The Pareto criterion is a method of evaluating economic changes where a policy modification is desirable if it makes at least one person better off without:",
        a: "Altering the total tax revenues gathered by the state",
        b: "Making any other individual in society worse off",
        c: "Requiring a shift in initial factor asset allocations",
        d: "Causing a contraction in real GDP growth metrics",
        correct: "b"
    }, //
    {
        question: "The Arrow Impossibility Theorem mathematically proves that no voting system can translate individual preferences into a clear social preference ranking without violating axioms like:",
        a: "The law of diminishing marginal substitution",
        b: "Non-dictatorship and the independence of irrelevant alternatives",
        c: "The transitivity of cardinal accounting measurements",
        d: "The first-order optimization criteria of welfare grids",
        correct: "b"
    }
	,{
        question: "The absolute cost advantage theory of international trade was originally formulated by:",
        a: "David Ricardo",
        b: "Adam Smith",
        c: "Eli Heckscher",
        d: "Alfred Marshall",
        correct: "b"
    }, //
    {
        question: "According to David Ricardo's theory, international trade is mutually beneficial if countries specialize based on:",
        a: "Absolute advantage",
        b: "Comparative advantage",
        c: "Factor endowments",
        d: "Economies of scale",
        correct: "b"
    }, //
    {
        question: "The Heckscher-Ohlin theory states that a capital-abundant country will export commodities that are:",
        a: "Labor-intensive",
        b: "Capital-intensive",
        c: "Land-intensive",
        d: "Technology-intensive",
        correct: "b"
    }, //
    {
        question: "The Leontief Paradox famously found that which country exported labor-intensive goods despite being capital-abundant?",
        a: "The United Kingdom",
        b: "Japan",
        c: "The United States",
        d: "Germany",
        correct: "c"
    }, //
    {
        question: "A tax levied as a fixed percentage of the value of an imported commodity is called a(n):",
        a: "Specific tariff",
        b: "Ad valorem tariff",
        c: "Compound tariff",
        d: "Prohibitive tariff",
        correct: "b"
    }, //
    {
        question: "A domestic policy that sets a legal limit on the absolute physical quantity of a good allowed to be imported is a:",
        a: "Tariff",
        b: "Quota",
        c: "Subsidy",
        d: "Voluntary export restraint",
        correct: "b"
    }, //
    {
        question: "The terms of trade of a nation measure the ratio of:",
        a: "Export prices to import prices",
        b: "Import prices to export prices",
        c: "Total revenue to total cost",
        d: "Domestic prices to foreign prices",
        correct: "a"
    }, //
    {
        question: "Which type of economic integration involves removing internal trade barriers and establishing a common external tariff?",
        a: "Free Trade Area",
        b: "Customs Union",
        c: "Common Market",
        d: "Economic Union",
        correct: "b"
    }, //
    {
        question: "The J-Curve effect demonstrates that following a currency depreciation or devaluation, a country's trade balance initially:",
        a: "Improves immediately",
        b: "Worsens before it improves",
        c: "Remains perfectly unchanged",
        d: "Flutes unpredictably",
        correct: "b"
    }, //
    {
        question: "The international organization established in 1995 to oversee global trade rules and resolve disputes is the:",
        a: "IMF",
        b: "World Bank",
        c: "GATT",
        d: "WTO",
        correct: "d"
    }, //
    {
        question: "In the balance of payments, short-term unilateral transfers and merchandise trade are recorded in the:",
        a: "Capital account",
        b: "Financial account",
        c: "Current account",
        d: "Official reserve account",
        correct: "c"
    }, //
    {
        question: "A system where the central bank intervenes occasionally to stabilize a currency that otherwise floats freely is a:",
        a: "Fixed exchange rate system",
        b: "Managed or dirty float system",
        c: "Perfect flexible system",
        d: "Currency board arrangement",
        correct: "b"
    }, //
    {
        question: "The dumping of goods below cost in a foreign market to eliminate local competitors is classified as:",
        a: "Sporadic dumping",
        b: "Predatory dumping",
        c: "Persistent dumping",
        d: "Reverse dumping",
        correct: "b"
    }, //
    {
        question: "Under OLS regression, the assumption that error terms are uncorrelated with one another over time is known as the absence of:",
        a: "Heteroscedasticity",
        b: "Autocorrelation",
        c: "Multicollinearity",
        d: "Endogeneity",
        correct: "b"
    }, //
    {
        question: "If an OLS regression model contains an endogenous independent variable, the OLS estimators become:",
        a: "Biased and inconsistent",
        b: "Unbiased but inefficient",
        c: "Efficient and consistent",
        d: "Completely blue",
        correct: "a"
    }, //
    {
        question: "The velocity of money is theoretically defined as:",
        a: "The rate at which money changes hands",
        b: "The rate at which money loses purchasing power",
        c: "The growth rate of central bank reserves",
        d: "The real speed of physical currency printing",
        correct: "a"
    }, //
    {
        question: "Countries that employ an inflation tax do so primarily because:",
        a: "The government has high expenditures and inadequate tax collections or difficulty borrowing",
        b: "It is the most progressive tax option available to the state",
        c: "The central bank wants to increase commercial interest rates quickly",
        d: "It ensures a perfectly stable distribution of household savings",
        correct: "a"
    }, //
    {
        question: "If actual inflation turns out to be structurally greater than people expected, wealth is redistributed from:",
        a: "Borrowers to lenders",
        b: "Lenders to borrowers",
        c: "The public sector to private sector",
        d: "Exporters to domestic retailers",
        correct: "b"
    }, //
    {
        question: "The Lucas Critique argues that macroeconomic evaluation models are unreliable if they fail to account for changes in:",
        a: "Historical baseline parameters",
        b: "People’s expectations and behavior when policy changes",
        c: "Nominal exchange rate depreciation values",
        d: "Gross infrastructure depreciation rates",
        correct: "b"
    }, //
    {
        question: "The lifecycle hypothesis of consumption asserts that individuals plan their consumption and savings behavior to:",
        a: "Maximize consumption only in old age",
        b: "Smooth consumption over their entire lifetime",
        c: "Spend everything when income is at its absolute peak",
        d: "Avoid paying tax obligations entirely",
        correct: "b"
    }, //
    {
        question: "In the classical quantity theory of money equation (MV = PY), which variables are assumed to be stable or fixed in the short run?",
        a: "M and V",
        b: "V and Y",
        c: "P and Y",
        d: "M and P",
        correct: "b"
    }, //
    {
        question: "The marginal product of labor (MPL) curve is downward-sloping because of:",
        a: "The law of diminishing returns",
        b: "Technological obsolescence",
        c: "An increase in worker wages",
        d: "A shift in final consumer preferences",
        correct: "a"
    }, //
    {
        question: "A classical production function that exhibits constant returns to scale implies that doubling all inputs will:",
        a: "Double output exactly",
        b: "Triple output completely",
        c: "Keep output perfectly identical",
        d: "Cause output to rise exponentially",
        correct: "a"
    }, //
    {
        question: "In microeconomics, a Giffen good must structurally be an inferior good for which the:",
        a: "Substitution effect is exactly equal to the income effect",
        b: "Income effect outweighs the substitution effect",
        c: "Substitution effect outweighs the income effect",
        d: "Price elasticity of demand is zero",
        correct: "b"
    }, //
    {
        question: "The Envelope Theorem simplifies optimization complications by evaluating how a function's optimal value changes relative to changes in its:",
        a: "Endogenous choices",
        b: "Exogenous parameters",
        c: "Calculated error factors",
        d: "Second derivative roots",
        correct: "b"
    }, //
    {
        question: "Under monopoly conditions, the marginal revenue (MR) curve is located:",
        a: "Perfect over the market demand curve",
        b: "Below the downward-sloping market demand curve",
        c: "Completely horizontal at all points",
        d: "Perpendicular to the marginal cost baseline",
        correct: "b"
    }, //
    {
        question: "The deadweight loss associated with an excise tax or monopoly reflects:",
        a: "The net loss in total surplus to society",
        b: "The specific revenue gathered by the government treasury",
        c: "The raw cost increases absorbed by production plants",
        d: "The total expenditure changes of private buyers",
        correct: "a"
    }, //
    {
        question: "The First Fundamental Theorem of Welfare Economics asserts that under perfect competition, any market equilibrium is:",
        a: "Equitably distributed",
        b: "Pareto efficient",
        c: "Completely stable over time",
        d: "Free of transaction inputs",
        correct: "b"
    }, //
    {
        question: "Which criterion evaluates project benefits by assessing whether winners could theoretically compensate losers?",
        a: "Pareto Criterion",
        b: "Kaldor-Hicks Criterion",
        c: "Rawlsian Criterion",
        d: "Benthamite Social Function",
        correct: "b"
    }, //
    {
        question: "The Arrow Impossibility Theorem shows that no social choice mechanism can convert individual preferences into a rational ranking without violating:",
        a: "Transitivity criteria",
        b: "Democratic and non-dictatorial axioms",
        c: "Cardinal measurement expectations",
        d: "Pareto consistency parameters",
        correct: "b"
    }, //
    {
        question: "When a single firm controls a market because it has an absolute cost advantage across the entire range of output, it is a:",
        a: "Legal monopoly",
        b: "Natural monopoly",
        c: "Regulated oligopoly",
        d: "Contestable franchise",
        correct: "b"
    }, //
    {
        question: "In game theory, a Nash equilibrium represents a situation where each player chooses a strategy that is optimal, given:",
        a: "The average history of prior iterations",
        b: "The strategies chosen by all other players",
        c: "A cooperative binding coalition treaty",
        d: "The worst possible threat output matrix",
        correct: "b"
    }, //
    {
        question: "A classic example of a dominant strategy game where individual rationality leads to an inefficient outcome is:",
        a: "The Battle of the Sexes",
        b: "The Prisoner's Dilemma",
        c: "The Cournot Duopoly Game",
        d: "The Hawk-Dove matching scenario",
        correct: "b"
    }, //
    {
        question: "In the Bertrand duopoly model, firms compete by setting:",
        a: "Quantities simultaneously",
        b: "Prices simultaneously",
        c: "Quantities sequentially",
        d: "Market geographic territories",
        correct: "b"
    }, //
    {
        question: "The Stackelberg duopoly model assumes that competing firms select their output choices:",
        a: "Simultaneously",
        b: "Sequentially with a market leader",
        c: "By building a joint collusive cartel",
        d: "Through secret price cutting",
        correct: "b"
    }, //
    {
        question: "An asymmetric info scenario where an individual changes their risk behavior after buying insurance is called:",
        a: "Adverse selection",
        b: "Moral hazard",
        c: "Screening validation",
        d: "Signaling cost",
        correct: "b"
    }, //
    {
        question: "The foundational Coase Theorem implies that externalities can be efficiently resolved via private bargaining if:",
        a: "Taxes match marginal social cost perfectly",
        b: "Property rights are well-defined and transaction costs are zero",
        c: "The government dictates the final output levels",
        d: "Lawsuits are permanently banned by the state",
        correct: "b"
    }, //
    {
        question: "A public good is characterized fundamentally by being:",
        a: "Rival and excludable",
        b: "Non-rival and non-excludable",
        c: "Rival but non-excludable",
        d: "Non-rival but excludable",
        correct: "b"
    }, //
    {
        question: "The free-rider problem describes a structural market failure where individuals:",
        a: "Are legally banned from utilizing common infrastructure",
        b: "Consume a non-excludable good without paying for it",
        c: "Pay high taxes for services they never utilize",
        d: "Sell public goods in an informal market space",
        correct: "b"
    }, //
    {
        question: "A Pigouvian tax is an optimal policy response designed to internalize:",
        a: "Monopoly excess profits",
        b: "Negative externalities",
        c: "Positive production spillovers",
        d: "Structural unemployment costs",
        correct: "b"
    }, //
    {
        question: "The discount rate that equates the present value of expected project costs to expected project benefits is the:",
        a: "Net Present Value (NPV)",
        b: "Internal Rate of Return (IRR)",
        c: "Benefit-Cost Ratio (BCR)",
        d: "Social Discount Factor",
        correct: "b"
    }, //
    {
        question: "The Harrod-Domar growth model implies that a nation's economic growth rate depends directly on the:",
        a: "Labor force growth rate and automation speed",
        b: "Savings rate and national capital-output ratio",
        c: "Inflation baseline and real velocity of money",
        d: "Import tariff coverage and infrastructure size",
        correct: "b"
    }, //
    {
        question: "In the Solow-Swan growth model, long-run growth in income per capita is driven entirely by:",
        a: "The capital accumulation rate",
        b: "Exogenous technological progress",
        c: "An increase in the domestic savings rate",
        d: "A decrease in the depreciation rate",
        correct: "b"
    }, //
    {
        question: "The Lewis dual-economy model describes the structural transformation of an economy by moving surplus labor from:",
        a: "Urban industry to rural spaces",
        b: "Traditional agriculture to modern manufacturing",
        c: "Public administration to international trading hubs",
        d: "Formal banking to informal credit markets",
        correct: "b"
    }, //
    {
        question: "The structural economic concept of 'Underdevelopment' in Dependency Theory is viewed as the direct result of:",
        a: "A lack of domestic savings and investment capital",
        b: "Exploitative relationships between the Core and Periphery countries",
        c: "High population metrics and low worker training",
        d: "Inadequate deployment of central planning metrics",
        correct: "b"
    }, //
    {
        question: "The balanced growth strategy popularized by Ragnar Nurkse advocates for simultaneous investment in:",
        a: "A single primary export commodity crop",
        b: "A wide variety of industries to generate mutual demand",
        c: "Heavy industrial mining projects exclusively",
        d: "The public administrative management system",
        correct: "b"
    }, //
    {
        question: "Albert Hirschman’s unbalanced growth theory stresses the strategic importance of investing in sectors with strong:",
        a: "Foreign aid support systems",
        b: "Backward and forward linkages",
        c: "Tax protection exemptions",
        d: "Short-run output consumption properties",
        correct: "b"
    }, //
    {
        question: "The Human Development Index (HDI) calculated by the UNDP combines metrics on life expectancy, education, and:",
        a: "The Gini Coefficient",
        b: "Gross National Income (GNI) per capita",
        c: "The Consumer Price Index",
        d: "Net balance of trade performance",
        correct: "b"
    }, //
    {
        question: "The Kuznets inverted-U hypothesis regarding development suggests that as per capita income rises, economic inequality initially:",
        a: "Falls and then rises steadily",
        b: "Rises and then falls beyond a threshold",
        c: "Stays perfectly stable indefinitely",
        d: "Approaches zero immediately",
        correct: "b"
    }, //
    {
        question: "An economic situation where a country's growth is stunted because it cannot generate domestic savings or attract investment is a:",
        a: "Liquidity trap",
        b: "Vicious circle of poverty",
        c: "Stagflationary spiral",
        d: "Contestable market threshold",
        correct: "b"
    }, //
    {
        question: "The OLS econometric estimator is considered a BLUE estimator. The acronym BLUE stands for:",
        a: "Best Linear Unbiased Estimator",
        b: "Biased Linear Uniform Estimator",
        c: "Balanced Linear Unbiased Error",
        d: "Base Linear Unit Estimator",
        correct: "a"
    }, //
    {
        question: "A standard test used to identify if error variances are non-constant (Heteroscedasticity) by regressing squared residuals on independent variables is the:",
        a: "Durbin-Watson Test",
        b: "White Test",
        c: "Dickey-Fuller Test",
        d: "Chow Test",
        correct: "b"
    }, //
    {
        question: "The presence of severe multicollinearity in an OLS dataset causes the individual parameter confidence intervals to become:",
        a: "Extremely narrow",
        b: "Extremely wide",
        c: "Perfectly zero",
        d: "Asymmetrical",
        correct: "b"
    }, //
    {
        question: "If an econometric model omits a variable that is highly relevant to the equation, the remaining OLS coefficients suffer from:",
        a: "Simultaneity bias",
        b: "Omitted variable bias",
        c: "Measurement error distortion",
        d: "Heteroscedastic smoothing",
        correct: "b"
    }, //
    {
        question: "The inclusion of an irrelevant variable in a linear regression model causes the model estimates to lose:",
        a: "Unbiasedness",
        b: "Efficiency",
        c: "Consistency",
        d: "Linearity",
        correct: "b"
    }, //
    {
        question: "A dummy variable is used in econometric modeling to capture data that is fundamentally:",
        a: "Continuous and mathematical",
        b: "Qualitative and categorical",
        c: "Logarithmically transformed",
        d: "Integrated of order two",
        correct: "b"
    }, //
    {
        question: "To test whether two linear regression structures are statistically different across subgroups, we implement a:",
        a: "White Test",
        b: "Chow Test",
        c: "Hausman Test",
        d: "Jarque-Bera Test",
        correct: "b"
    }, //
    {
        question: "The Jarque-Bera test statistic evaluates whether a model's residual series matches a:",
        a: "Poisson distribution",
        b: "Normal distribution",
        c: "Binomial distribution",
        d: "Uniform distribution",
        correct: "b"
    }, //
    {
        question: "A time-series data process is considered stationary if its mean, variance, and autocovariances are:",
        a: "Rising at a linear trend rate",
        b: "Constant and independent of time",
        c: "Fluctuating exponentially",
        d: "Completely untraceable",
        correct: "b"
    }, //
    {
        question: "An econometric test executed to verify the presence of a non-stationary unit root in time-series sequences is the:",
        a: "Durbin-Watson Test",
        b: "Augmented Dickey-Fuller (ADF) Test",
        c: "Breusch-Godfrey Test",
        d: "Goldfeld-Quandt Test",
        correct: "b"
    }, //
    {
        question: "If two time-series variables are individually non-stationary but a linear combination of them is stationary, they are:",
        a: "Autocorrelated",
        b: "Cointegrated",
        c: "Heteroscedastic",
        d: "Multicollinear",
        correct: "b"
    }, //
    {
        question: "The instrument variable (IV) approach is explicitly used to correct for OLS issues caused by:",
        a: "Pure multicollinearity",
        b: "Endogeneity or simultaneity",
        c: "A lack of categorical sample points",
        d: "Non-normality of residuals",
        correct: "b"
    }, //
    {
        question: "The IS curve traces the loci of interest rates and income combinations where which market clears?",
        a: "The money market",
        b: "The goods market",
        c: "The labor market",
        d: "The foreign exchange market",
        correct: "b"
    }, //
    {
        question: "The LM curve exhibits a positive upward slope because a higher national income increases the:",
        a: "Supply of real cash balances",
        b: "Transaction demand for money",
        c: "Precautionary saving rate",
        d: "Opportunity cost of capital investment",
        correct: "b"
    }, //
    {
        question: "Under a system of perfectly fixed exchange rates, fiscal policy becomes:",
        a: "Completely ineffective",
        b: "Highly effective",
        c: "Asymptotically neutral",
        d: "Unstable and random",
        correct: "b"
    }, //
    {
        question: "Under a system of perfectly flexible exchange rates, monetary policy is:",
        a: "Completely ineffective",
        b: "Highly effective",
        c: "Constrained by central reserves",
        d: "Rendered structurally inert",
        correct: "b"
    }, //
    {
        question: "According to the permanent income hypothesis, a temporary or transitory one-time bonus tax cut will cause:",
        a: "A huge surge in current consumption",
        b: "An increase primarily in personal savings",
        c: "A permanent shift in lifelong consumption trend",
        d: "A dramatic decrease in aggregate supply",
        correct: "b"
    }, //
    {
        question: "The dynamic policy problem where central banks deviate from long-run inflation commitments to expand short-run employment is:",
        a: "The Lucas Paradox",
        b: "Time Inconsistency",
        c: "The Hysteresis effect",
        d: "The Crowding-out threshold",
        correct: "b"
    }, //
    {
        question: "The economic phenomenon where expansionary government spending drives up interest rates and reduces private investment is:",
        a: "The multiplier acceleration",
        b: "Crowding out",
        c: "The liquidity trap",
        d: "Capital deepening",
        correct: "b"
    }, //
    {
        question: "The speculative demand for money varies negatively with respect to changes in the:",
        a: "National price index",
        b: "Market interest rate",
        c: "Real output metrics",
        d: "Velocity velocity metric",
        correct: "b"
    }, //
    {
        question: "A situation at very low interest rates where the LM curve becomes perfectly horizontal is called a:",
        a: "Credit crunch",
        b: "Liquidity trap",
        c: "Solvency crisis",
        d: "Inflationary peak",
        correct: "b"
    }, //
    {
        question: "The real business cycle (RBC) theory asserts that macroeconomic fluctuations are driven primarily by shocks to:",
        a: "The central money supply",
        b: "Technology and productivity",
        c: "Government tax adjustments",
        d: "Household asset allocations",
        correct: "b"
    }, //
    {
        question: "In microeconomics, if the cross-price elasticity of demand between two goods is negative, the items are:",
        a: "Substitutes",
        b: "Complements",
        c: "Giffen goods",
        d: "Luxury commodities",
        correct: "b"
    }, //
    {
        question: "A cost that has already been incurred and cannot be recovered by any future operational choices is a:",
        a: "Variable cost",
        b: "Sunk cost",
        c: "Opportunity cost",
        d: "Implicit cost",
        correct: "b"
    }, //
    {
        question: "The expansion path of a firm shows the locus of cost-minimizing input combinations as:",
        a: "Input price ratios fluctuate",
        b: "The firm's output level expands",
        c: "Technology becomes obsolete",
        d: "Short-run capital assets depreciate",
        correct: "b"
    }, //
    {
        question: "Under perfect competition, the short-run supply curve of an individual firm corresponds to the:",
        a: "Entire marginal cost curve",
        b: "Marginal cost curve above the average variable cost (AVC) minimum",
        c: "Average total cost curve beyond marginal revenue",
        d: "Horizontal market price clearing track",
        correct: "b"
    }, //
    {
        question: "The economic concept of 'Scarcity' implies that human wants are unlimited while productive resources are:",
        a: "Completely unallocated",
        b: "Finite and limited",
        c: "Expanding exponentially",
        d: "Free of cost properties",
        correct: "b"
    }, //
    {
        question: "The curve that maps all combinations of two goods that an economy can maximize using its fixed resource base is the:",
        a: "Indifference map",
        b: "Production Possibility Frontier (PPF)",
        c: "Contract curve",
        d: "Isocost trajectory",
        correct: "b"
    }, //
    {
        question: "If an economy is producing at a point inside its Production Possibility Frontier, resources are:",
        a: "Completely exhausted",
        b: "Underutilized or inefficiently allocated",
        c: "Growing continuously",
        d: "Operating at full capacity",
        correct: "b"
    }, //
    {
        question: "An inward shift of an economy's entire Production Possibility Frontier could be caused by:",
        a: "A decrease in the domestic unemployment rate",
        b: "A massive natural disaster destroying core capital infrastructure",
        c: "An increase in the domestic savings index",
        d: "The successful introduction of new manufacturing software",
        correct: "b"
    }, //
    {
        question: "A luxury good has an income elasticity of demand that is:",
        a: "Negative",
        b: "Greater than one",
        c: "Between zero and one",
        d: "Perfectly zero",
        correct: "b"
    }, //
    {
        question: "The price elasticity of supply measures how responsive the quantity supplied of a product is to changes in:",
        a: "Consumer disposable income",
        b: "The commodity's market price",
        c: "The price of close input substitutes",
        d: "The level of industrial regulation",
        correct: "b"
    }, //
    {
        question: "The marginal rate of technical substitution (MRTS) represents the mathematical slope of a(n):",
        a: "Indifference curve",
        b: "Isoquant",
        c: "Isocost line",
        d: "Budget constraint",
        correct: "b"
    }, //
    {
        question: "If a production system's output triples when all inputs are doubled, it displays:",
        a: "Constant returns to scale",
        b: "Increasing returns to scale",
        c: "Decreasing returns to scale",
        d: "Diminishing marginal returns",
        correct: "b"
    }, //
    {
        question: "The economic cost of production includes both explicit cash outflows and:",
        a: "Sunk cost metrics",
        b: "Implicit opportunity costs",
        c: "Historical asset values",
        d: "Accounting audit fees",
        correct: "b"
    }, //
    {
        question: "A firm achieves absolute profit maximization at the output level where:",
        a: "Average cost equals price",
        b: "Marginal revenue equals marginal cost",
        c: "Total revenue reaches its peak",
        d: "Variable costs are completely minimized",
        correct: "b"
    }, //
    {
        question: "In a perfectly competitive market, the long-run economic profit of any participating firm settles at:",
        a: "An infinitely high level",
        b: "Zero economic profit",
        c: "A level determined by fixed entry tariffs",
        d: "A negative structural margin",
        correct: "b"
    }, //
    {
        question: "A market structure characterized by a small group of large, mutually interdependent firms is an:",
        a: "Oligopoly",
        b: "Monopoly",
        c: "Monopolistic competition",
        d: "Perfect competitive sector",
        correct: "a"
    }, //
    {
        question: "The fundamental distinguishing feature of monopolistic competition compared to perfect competition is:",
        a: "The existence of heavy barriers to entry",
        b: "Product differentiation",
        c: "The mutual interdependence of all participants",
        d: "Price-taking behavior across all scales",
        correct: "b"
    }, //
    {
        question: "The pricing strategy where a firm charges each individual consumer their absolute maximum willingness to pay is:",
        a: "First-degree price discrimination",
        b: "Second-degree price discrimination",
        c: "Third-degree price discrimination",
        d: "Peak-load pricing allocation",
        correct: "a"
    }, //
    {
        question: "An allocation of resources is described as Pareto efficient if it is impossible to make one person better off without:",
        a: "Making everyone else equally wealthy",
        b: "Making at least one other person worse off",
        c: "Increasing total public tax collection rates",
        d: "Forcing a drop in capital output metrics",
        correct: "b"
    }, //
    {
        question: "The contract curve in an Edgeworth Box maps the locus of all resource allocations that are:",
        a: "Equally distributed among consumers",
        b: "Pareto efficient",
        c: "Free of competitive choices",
        d: "In equilibrium with macro policies",
        correct: "b"
    }, //
    {
        question: "The market problem where a factory does not pay for the respiratory illness caused by its emissions is an example of a:",
        a: "Asymmetric distribution asset",
        b: "Negative externality",
        c: "Positive production spillover",
        d: "Public property compliance failure",
        correct: "b"
    }, //
    {
        question: "The macroeconomic calculation of GDP via the expenditure approach aggregates consumption, investment, government purchases, and:",
        a: "Gross national saving indexes",
        b: "Net exports (Exports minus Imports)",
        c: "Total intermediate corporate sales",
        d: "Transfer payment allocations",
        correct: "b"
    }, //
    {
        question: "Real GDP measures economic output adjusted explicitly for changes in:",
        a: "The employment rate",
        b: "The aggregate price level (inflation)",
        c: "The total size of the population",
        d: "Foreign asset ownership records",
        correct: "b"
    }, //
    {
        question: "Unemployment that occurs naturally as workers transition between jobs or search for matching career options is:",
        a: "Cyclical unemployment",
        b: "Frictional unemployment",
        c: "Structural unemployment",
        d: "Seasonal variations",
        correct: "b"
    }, //
    {
        question: "Structural unemployment is primarily driven by:",
        a: "Short-run drops in consumer aggregate demand",
        b: "A fundamental mismatch between worker skills and market requirements",
        c: "Regular, predictable calendar weather shifts",
        d: "The standard job search timelines of recent graduates",
        correct: "b"
    }, //
    {
        question: "The short-run Aggregate Supply (SRAS) curve is traditionally drawn with an upward slope because of:",
        a: "Perfect price flexibility across all industries",
        b: "Sticky wages or misperceptions about price changes",
        c: "Constant long-run technological trends",
        d: "The fixed capacity of manufacturing plants",
        correct: "b"
    }, //
    {
        question: "The vertical Long-Run Aggregate Supply (LRAS) curve implies that long-run output is determined entirely by:",
        a: "The central bank money supply",
        b: "Factors of production and technology",
        c: "The nominal level of national prices",
        d: "Short-run fiscal expenditure inputs",
        correct: "b"
    }, //
    {
        question: "The multi-stage mathematical loop where an initial injection of government spending yields a larger final shift in aggregate demand is the:",
        a: "Acceleration principle",
        b: "Keynesian Multiplier effect",
        c: "Fisher identity transformation",
        d: "Solow residual tracker",
        correct: "b"
    }
	,{
        question: "Why does society study environmental economics?",
        a: "To bring harmony to the economic system and the environment.",
        b: "To bring harmony to the economic system and the political system.",
        c: "To find harmony with oneself.",
        d: "To find harmony with other people.",
        correct: "a"
    }, // [cite: 425, 426]
    {
        question: "When economists say a product has a 'high cost for a good', what does it implicitly mean?",
        a: "Good is available in large quantities to the market.",
        b: "A monopoly is supplying goods.",
        c: "Demand is very high relative to supply.",
        d: "All answers above are correct.",
        correct: "c"
    }, // [cite: 430, 433]
    {
        question: "What is an open-access resource?",
        a: "Property owned by everyone or characterized by an absence of ownership.",
        b: "Property owned and exclusively controlled by the government.",
        c: "An LLP company owns the property.",
        d: "None of the answers above is correct.",
        correct: "a"
    }, // [cite: 456, 457]
    {
        question: "In economics, what is the meaning of equity?",
        a: "People own equally all of the society’s resources.",
        b: "Government representatives only have the right to use resources.",
        c: "Law representatives only have the right to use resources.",
        d: "None of the answers above is correct.",
        correct: "a"
    }, // [cite: 461, 462]
    {
        question: "Empirically, which countries are documented as big recyclers?",
        a: "Low-income countries.",
        b: "Low population countries.",
        c: "High population countries.",
        d: "High-income countries.",
        correct: "d"
    }, // [cite: 466, 470]
    {
        question: "Which factor dynamically allows a society to produce more goods and services over time?",
        a: "Financial growth.",
        b: "Economic growth.",
        c: "Population growth.",
        d: "Economic stagflation.",
        correct: "b"
    }, // [cite: 471, 473]
    {
        question: "Why is the world’s population growth rate historically slowing down?",
        a: "People are becoming more educated.",
        b: "Children are expensive in both money and time.",
        c: "Governments provide little support to their people.",
        d: "Taxes are increasing over time.",
        correct: "b"
    }, // [cite: 476, 478]
    {
        question: "If many industries are expanding concurrently within a country, what is occurring?",
        a: "Nothing is changing.",
        b: "The people’s welfare is decreasing.",
        c: "The mortality level is increasing.",
        d: "The economy is expanding and we have economic growth.",
        correct: "d"
    }, // [cite: 481, 485]
    {
        question: "What is the impact of high market prices on an industrial society?",
        a: "Industries expand to the higher demand and price.",
        b: "Firms want to supply more products to the market.",
        c: "The high market price spurs technological progress.",
        d: "All answers above are correct.",
        correct: "d"
    }, // [cite: 486, 489]
    {
        question: "Which of the following is NOT true about the Environmental Kuznets Curve (EKC)?",
        a: "Pollution increases initially as a country develops its industry and then begins to decline.",
        b: "In early stages, degradation increases, but beyond some per capita income, the trend reverses.",
        c: "High-income levels per capita lead to environmental improvements.",
        d: "Economic inequality decreases over time while a country develops, then later increases.",
        correct: "d"
    }, // [cite: 490, 494]
    {
        question: "Which explanation does NOT refer to the structural logic of the Environmental Kuznets Curve?",
        a: "A natural transition from agrarian economies, to heavy industries, and finally to clean services.",
        b: "High-income countries export their pollution to less developed countries.",
        c: "Environmental quality is a flow variable that improves automatically over time.",
        d: "High-income countries can afford to pay the higher pollution abatement costs.",
        correct: "c"
    }, // [cite: 496, 499]
    {
        question: "According to empirical research, the amount of environmental regulation increases with income because:",
        a: "Pollution damages get higher priority after investments in health and education are attained.",
        b: "High-income societies have more staff and funds to enforce compliance.",
        c: "Higher income and education empower local communities to enforce tougher standards.",
        d: "All of the above answers are true.",
        correct: "d"
    }, // [cite: 506, 511]
    {
        question: "What are the structural institutional problems often seen in the developing world?",
        a: "Urbanization.",
        b: "Corruption and lack of democracy.",
        c: "Lack of information/education.",
        d: "All answers above are correct.",
        correct: "d"
    }, // [cite: 517, 520]
    {
        question: "Why do industries from developed countries often relocate to developing countries?",
        a: "Developing countries have cheaper labor and lax regulations.",
        b: "They want to help developing countries create jobs.",
        c: "They want to increase economic growth in developing countries.",
        d: "They want to pay higher corporate taxes.",
        correct: "a"
    }, // [cite: 521, 522]
    {
        question: "Why is urbanization increasing rapidly in the developing world?",
        a: "Urban areas are cheaper to live in.",
        b: "People want to be closer to friends and family.",
        c: "Urban areas have stronger government regulations.",
        d: "Urban areas tend to create the jobs.",
        correct: "d"
    }, // [cite: 527, 530]
    {
        question: "What benefits occur when developing countries transition successfully into high-income societies?",
        a: "Their population growth rates slow down.",
        b: "They acquire the capital capacity to invest in green technologies.",
        c: "They may replenish their renewable resources.",
        d: "All answers are correct.",
        correct: "d"
    }, // [cite: 531, 534]
    {
        question: "If the government finds an endangered species living on your private property, then:",
        a: "The owner faces severe restrictions on their property use.",
        b: "The government effectively takes the property by limiting choices.",
        c: "The government traditionally does not compensate to protect the species.",
        d: "All answers are correct.",
        correct: "d"
    }, // [cite: 539, 542]
    {
        question: "What does a market failure fundamentally imply?",
        a: "Wastefulness or economic inefficiency.",
        b: "It lowers the transaction costs involved in making a transaction.",
        c: "Goods are always supplied optimally by the producer.",
        d: "The consumers get the lowest prices and highest quantities.",
        correct: "a"
    }, // [cite: 557, 558]
    {
        question: "What kind of market failure is present if a pharmaceutical company pollutes the air while producing medicines?",
        a: "Asymmetric Information.",
        b: "Monopoly power.",
        c: "Negative Externality.",
        d: "Open access property problem.",
        correct: "c"
    }, // [cite: 562, 565]
    {
        question: "Which of the following answers is NOT classified as a structural market failure?",
        a: "Asymmetric Information.",
        b: "Monopolies.",
        c: "Externalities.",
        d: "Economies of scale.",
        correct: "d"
    }, // [cite: 571, 575]
    {
        question: "How can a government correct the over-exploitation of open access property, like over-fishing?",
        a: "Allow one firm to control the resource entirely.",
        b: "Create a permit/quota system.",
        c: "Prohibit access to the property completely.",
        d: "All answers above are correct.",
        correct: "b"
    }, // [cite: 580, 582]
    {
        question: "Market failure can occur structurally when which conditions exist?",
        a: "Monopoly power exists in the market.",
        b: "Property rights are not well-defined.",
        c: "Moral hazard and adverse selection exist.",
        d: "All of the above.",
        correct: "d"
    }, // [cite: 591, 594]
    {
        question: "Access to a broadcast signal from a commercial radio station is structurally categorized as a:",
        a: "Private good, but the station itself is a public good.",
        b: "Public good, but the station itself is a private good.",
        c: "Both the radio station and broadcast signal are private goods.",
        d: "Both the radio station and broadcast signal are public goods.",
        correct: "b"
    }, // [cite: 600, 602]
    {
        question: "Goods such as hamburgers and French fries are examples of:",
        a: "Rival goods.",
        b: "Non-rival goods.",
        c: "Pure public goods.",
        d: "Nonexclusive goods.",
        correct: "a"
    }, // [cite: 605, 606]
    {
        question: "What is the primary drawback of completely prohibiting or outlawing pollution?",
        a: "The prohibition systematically lowers firms' costs.",
        b: "New firms rush into the market to supply outlawed products.",
        c: "The prohibition creates massive job losses as industry shuts down.",
        d: "Firms may purchase or sell permits in an open market.",
        correct: "c"
    }, // [cite: 609, 611]
    {
        question: "What allows a nation's courts to intervene in a market to address externalities?",
        a: "Protocols.",
        b: "Lawsuits.",
        c: "Command-and-control regulations.",
        d: "Open access property regimes.",
        correct: "b"
    }, // [cite: 626, 627]
    {
        question: "The functional distribution of income shows how national income is divided between:",
        a: "Employees.",
        b: "The general population.",
        c: "Factors of production.",
        d: "The working population.",
        correct: "c"
    }, // [cite: 630, 633]
    {
        question: "When a market is contestable, incumbent firms must do what to avoid the entry of new competitors?",
        a: "Behave like competitive firms.",
        b: "Agree to act together cartellistically.",
        c: "Differentiate their products heavily.",
        d: "Practice extensive price discrimination.",
        correct: "a"
    }, // [cite: 635, 637]
    {
        question: "Which of the following describes a Pareto-improvement?",
        a: "Redistribute initial endowments from the rich to the poor.",
        b: "Redistribute initial endowments to equate the MRS for all consumers.",
        c: "Introduce rationing to ensure food supplies for the poor.",
        d: "None of the above.",
        correct: "d"
    }, // [cite: 653, 657]
    {
        question: "Utility that allows different commodities to be ranked or ordered but not explicitly measured is called:",
        a: "Cardinal utility.",
        b: "Ordinal utility.",
        c: "Additive utility.",
        d: "Transitivity of preference utility.",
        correct: "b"
    }, // [cite: 658, 659]
    {
        question: "A line which shows the different combinations of two inputs which produce the exact same output level is called an:",
        a: "Indifference curve.",
        b: "Production possibility curve.",
        c: "Isoquant.",
        d: "Isorevenue line.",
        correct: "c"
    }, // [cite: 667, 669]
    {
        question: "For which type of goods does an increase in income lead directly to a decrease in quantity demanded?",
        a: "Normal goods.",
        b: "Inferior goods.",
        c: "Luxury goods.",
        d: "Veblen goods.",
        correct: "b"
    }, // [cite: 671, 672]
    {
        question: "A model that evaluates the trade-off between a firm's growth rate and its valuation ratio is the:",
        a: "Utility maximization model.",
        b: "Linear programming technique.",
        c: "Growth maximization model.",
        d: "Sales maximization model.",
        correct: "c"
    }, // [cite: 679, 681]
    {
        question: "When a monopolist charges several different prices for different ranges or blocks of output, it is called:",
        a: "First-degree price discrimination.",
        b: "Second-degree price discrimination.",
        c: "Third-degree price discrimination.",
        d: "Perfect price discrimination.",
        correct: "b"
    }, // [cite: 683, 685]
    {
        question: "When two inputs are highly close substitutes for each other, the price elasticity of factor demand will be:",
        a: "Less elastic.",
        b: "Perfectly elastic.",
        c: "More elastic.",
        d: "Completely inelastic.",
        correct: "c"
    }, // [cite: 688, 690]
    {
        question: "In monopolistic competition, long-run equilibrium firms still desire to sell more output at the market price because:",
        a: "Price is equal to marginal revenue.",
        b: "Price is greater than average variable cost.",
        c: "Price is greater than average cost.",
        d: "Price is greater than marginal cost.",
        correct: "d"
    }, // [cite: 701, 704]
    {
        question: "The Marginal Rate of Substitution (MRS) for two goods can be formally obtained from the:",
        a: "Slope of the indifference curve.",
        b: "Slope of the budget line.",
        c: "Ratio of the first derivatives of the utility function.",
        d: "Both A and C are correct.",
        correct: "d"
    }, // [cite: 705, 707]
    {
        question: "The Marginal Propensity to Consume (MPC) tracks the amount by which consumption changes with an increase in:",
        a: "Net income.",
        b: "Total national output.",
        c: "Disposable income.",
        d: "None of the above.",
        correct: "c"
    }, // [cite: 709, 712]
    {
        question: "Which of the following is a classic macroeconomic example of a legal price floor?",
        a: "The minimum wage.",
        b: "Agricultural wheat support prices.",
        c: "Rent control limits.",
        d: "Both a and b.",
        correct: "d"
    }, // [cite: 726, 729]
    {
        question: "The GDP deflator is also formally identified in accounting as the:",
        a: "Explicit price deflator for GDP.",
        b: "Implicit price deflator for GDP.",
        c: "Real purchasing index.",
        d: "Both 'a' and 'b'.",
        correct: "b"
    }, // [cite: 740, 741]
    {
        question: "Which of the following is considered the most liquid asset in an economy?",
        a: "Bonds.",
        b: "Shares/Equities.",
        c: "Fixed deposits.",
        d: "Saving account deposits.",
        correct: "d"
    }, // [cite: 748, 751]
    {
        question: "Investment in those goods that businesses put aside securely in storage is termed:",
        a: "Inventory investment.",
        b: "Residential investment.",
        c: "Business fixed investment.",
        d: "Unplanned capital consumption.",
        correct: "a"
    }, // [cite: 752]
    {
        question: "An expansionary monetary policy typically causes what short-run shifts in a closed IS-LM framework?",
        a: "Raises interest rates and raises income.",
        b: "Raises interest rates and lowers income.",
        c: "Lowers interest rates and raises income.",
        d: "Lowers interest rates and lowers income.",
        correct: "c"
    }, // [cite: 760, 762]
    {
        question: "The absolute amount households, firms, and the government would actively like to spend on goods and services is:",
        a: "Planned expenditure.",
        b: "Actual expenditure.",
        c: "Unplanned expenditure.",
        d: "Autonomous leakages.",
        correct: "a"
    }, // [cite: 764, 765]
    {
        question: "The classical Aggregate Demand (AD) curve shifts downward and leftward due to negative changes in the:",
        a: "Cost of production.",
        b: "Output prices.",
        c: "Money supply.",
        d: "None of the above.",
        correct: "c"
    }, // [cite: 769, 771]
    {
        question: "Aggregate supply (AS) represents the direct relationship between the quantity of goods supplied and the:",
        a: "Price level.",
        b: "Output level.",
        c: "Real interest rate.",
        d: "Level of input use.",
        correct: "a"
    }, // [cite: 773, 774]
    {
        question: "Government purchases (G) and net tax collections (T) represent the vital exogenous variables of:",
        a: "Price policy.",
        b: "Monetary policy.",
        c: "Fiscal policy.",
        d: "Commercial trade policy.",
        correct: "c"
    }, // [cite: 787, 789]
    {
        question: "In an open economy framework, when net exports (NX) are greater than zero, it implies a:",
        a: "Trade deficit.",
        b: "Balanced trade equilibrium.",
        c: "Trade surplus.",
        d: "Capital account deficit.",
        correct: "c"
    }, // [cite: 795, 797]
    {
        question: "According to the Philips curve, short-run macroeconomic policymakers face a tradeoff between:",
        a: "Inflation and unemployment.",
        b: "Inflation and employment expansion.",
        c: "Both 'a' and 'b'.",
        d: "None of the above.",
        correct: "c"
    }, // [cite: 799, 802]
    {
        question: "In the Solow growth model, steady-state technological progress causing multiple key variables to rise together is called:",
        a: "Upward growth.",
        b: "Downward growth.",
        c: "Unbalanced growth.",
        d: "Balanced growth.",
        correct: "d"
    }
,{
        question: "What is Environmental Economics?",
        a: "The branch of economics that studies how environmental and natural resources are developed and managed.",
        b: "The branch of economics that shows how to exploit natural resources as quickly as possible.",
        c: "The psychological study of relationships between humans and natural resources.",
        d: "All answers above are correct.",
        correct: "a"
    }, // [cite: 434, 435, 436, 437, 438]
    {
        question: "Which of the following applies to a renewable natural resource?",
        a: "Once the renewable natural resource is used, it is gone forever.",
        b: "Renewable resources can be replenished over time.",
        c: "Renewable resources are always costly to extract.",
        d: "Renewable resources can be harvested at any rate without harming future supplies.",
        correct: "b"
    }, // [cite: 439, 440, 441, 442, 443]
    {
        question: "Which of the following answers is a non-renewable natural resource?",
        a: "Fish and cattle.",
        b: "Petroleum.",
        c: "Human Resources.",
        d: "All answers above are correct.",
        correct: "b"
    }, // [cite: 444, 445, 446, 447, 448]
    {
        question: "Which of the following items is an example of a positive externality?",
        a: "Public Immunization.",
        b: "Traffic jams.",
        c: "A neighbor’s barking dog.",
        d: "All answers above are correct.",
        correct: "a"
    }, // [cite: 459, 460, 461, 462, 463]
    {
        question: "If British Telecom supplies telephone services with a 100% market share, what kind of market structure is it?",
        a: "Oligopoly.",
        b: "Duopoly.",
        c: "Monopoly.",
        d: "None of the answers above is correct.",
        correct: "c"
    }, // [cite: 464, 465, 466, 467, 468, 469]
    {
        question: "Which of the following is considered a pure public good?",
        a: "Military and national police protection.",
        b: "The used car market.",
        c: "Insurance from a private company.",
        d: "Petroleum imported from a government-controlled oil field.",
        correct: "a"
    }, // [cite: 470, 471, 472, 473, 474]
    {
        question: "What is the primary objective of a Cost-Benefit Analysis?",
        a: "To help choosing a project with the lowest benefits and highest costs.",
        b: "To help choosing a project with the highest net social benefits (highest benefits, lowest costs).",
        c: "To maximize both absolute benefits and costs simultaneously.",
        d: "To minimize both absolute benefits and costs simultaneously.",
        correct: "b"
    }, // [cite: 475, 476, 477, 478, 479]
    {
        question: "What is the inverted-U shape property of the Environmental Kuznets Curve (EKC) implying?",
        a: "Environmental degradation decreases initially and then rises indefinitely.",
        b: "Environmental quality is a flow variable that improves steadily across all income levels.",
        c: "In early stages of economic growth, pollution increases, but beyond a threshold income per capita, the trend reverses.",
        d: "Economic inequality decreases over time while a country is developing.",
        correct: "c"
    }, // [cite: 514, 516, 519, 520]
    {
        question: "What is a bundle of rights that describes an owner’s privileges and limitations for the use of a resource?",
        a: "Private goods layout.",
        b: "Public goods index.",
        c: "Property rights.",
        d: "State-property regimes.",
        correct: "c"
    }, // [cite: 572, 573, 574, 575]
    {
        question: "When fishermen catch too many fish, depleting populations to a level that hurts future yields, it illustrates:",
        a: "Asymmetric Information.",
        b: "Monopoly control.",
        c: "An open-access property problem (Tragedy of the Commons).",
        d: "A positive consumption externality.",
        correct: "c"
    }, // [cite: 600, 601, 602, 603, 608]
    {
        question: "A situation in which a buyer and a seller possess different information about a transaction is called:",
        a: "Adverse selection.",
        b: "Asymmetric information.",
        c: "Market signaling.",
        d: "Moral hazard.",
        correct: "b"
    }, // [cite: 631, 632]
    {
        question: "What term describes manufacturing firms fleeing to developing countries with weak environmental laws to avoid costs?",
        a: "Command-and-control regulation.",
        b: "Coasean bargaining.",
        c: "Environmental leakage.",
        d: "Pigouvian internalization.",
        correct: "c"
    }, // [cite: 642, 646]
    {
        question: "A natural monopoly typically displays which long-run cost property over a wide range of output?",
        a: "A steadily declining long-run marginal cost curve.",
        b: "A completely flat short-run marginal cost.",
        c: "A continuously declining long-run average cost (LRAC) curve.",
        d: "An increasing short-run average cost curve.",
        correct: "c"
    }, // [cite: 665, 666, 667, 668]
    {
        question: "A monopolist will never choose to produce at an output level where the market demand curve is:",
        a: "Price inelastic.",
        b: "Price elastic.",
        c: "Unit elastic.",
        d: "Marginal cost is positive.",
        correct: "a"
    }, // [cite: 669, 670, 671]
    {
        question: "What is the value of the elasticity of substitution ($\sigma$) for a standard Cobb-Douglas production function?",
        a: "Less than one.",
        b: "Equal to one.",
        c: "Greater than one.",
        d: "Unidentified.",
        correct: "b"
    }, // [cite: 673, 674, 675, 676]
    {
        question: "At the point of inflection, where the Marginal Physical Product (MPP) is rising and Average Physical Product (APP) is rising:",
        a: "MPP < APP.",
        b: "MPP = APP.",
        c: "MPP = 0.",
        d: "MPP > APP.",
        correct: "d"
    }, // [cite: 686, 687, 688, 689, 690]
    {
        question: "The demand curve that is structurally isolated to include both the substitution and income effects is known as the:",
        a: "Derived demand curve.",
        b: "Ordinary (Marshallian) demand curve.",
        c: "Compensated (Hicksian) demand curve.",
        d: "None of the above.",
        correct: "b"
    }, // [cite: 699, 700, 702]
    {
        question: "When we substitute the Marshallian demand functions back into the direct utility function, we obtain the:",
        a: "Profit function.",
        b: "Cost minimization function.",
        c: "Indirect utility function.",
        d: "Production expansion function.",
        correct: "c"
    }, // [cite: 720, 721, 722, 723, 724]
    {
        question: "Producer surplus is graphically defined as the area:",
        a: "Below the supply curve and above the horizontal price line.",
        b: "Below the demand curve and above the supply curve.",
        c: "Below the demand curve and above the market price.",
        d: "Above the supply curve and below the market price line.",
        correct: "d"
    }, // [cite: 742, 743, 744, 745]
    {
        question: "Okun’s law formalizes the negative macroeconomic relationship between:",
        a: "Employment and real GDP growth.",
        b: "Unemployment and real GDP growth.",
        c: "Government expenditures and inflation.",
        d: "Money supply growth and structural interest rates.",
        correct: "b"
    }, // [cite: 768, 769, 770]
    {
        question: "The Mundell-Fleming framework adapts the foundational IS-LM model specifically for a:",
        a: "Large closed economy.",
        b: "Small open economy.",
        c: "Small closed economy.",
        d: "Large closed economy with fixed capital.",
        correct: "b"
    }, // [cite: 780, 781, 782, 783]
    {
        question: "The Fisher effect describes a structural one-for-one long-run relationship between the:",
        a: "Inflation rate and nominal interest rate.",
        b: "Inflation rate and real interest rate.",
        c: "Money supply growth rate and real output velocity.",
        d: "Unemployment rate and expected inflation changes.",
        correct: "a"
    }, // [cite: 842, 843, 844]
    {
        question: "Data collected on one or more variables across multiple economic units at the exact same point in time is called:",
        a: "Time series data.",
        b: "Longitudinal/Panel data.",
        c: "Pooled data.",
        d: "Cross-sectional data.",
        correct: "d"
    }, // [cite: 873, 874, 875, 876]
    {
        question: "In the case of perfect multicollinearity, the variance and standard errors of OLS estimators individually are:",
        a: "Finite.",
        b: "Zero.",
        c: "Infinite.",
        d: "Equal to one.",
        correct: "c"
    }, // [cite: 895, 896, 897, 898, 899]
    {
        question: "An econometric model displaying a very high R-squared ($R^2$) but featuring few significant t-ratios indicates:",
        a: "Severe Heteroscedasticity.",
        b: "Severe Multicollinearity.",
        c: "Zero Autocorrelation.",
        d: "Micronumerosity.",
        correct: "b"
    }, // [cite: 904, 905, 906, 907]
    {
        question: "Which of the following is the most common diagnostic problem encountered in cross-sectional data analysis?",
        a: "Autocorrelation.",
        b: "Linear trend distortion.",
        c: "Heteroscedasticity.",
        d: "Structural time breaks.",
        correct: "c"
    }, // [cite: 908, 911, 912]
    {
        question: "What does the term 'heteroscedasticity' explicitly mean regarding regression error terms?",
        a: "The variance of the error terms is not constant.",
        b: "The variance of the dependent variable is not constant.",
        c: "The errors are not linearly independent of one another.",
        d: "The error terms possess a non-zero expected mean.",
        correct: "a"
    }, // [cite: 795]
    {
        question: "Which of the following classical diagnostic tests is explicitly designed to detect auto-correlation in time-series errors?",
        a: "The Park Test.",
        b: "The Glejser Test.",
        c: "The Spearman's Rank Correlation Test.",
        d: "The Durbin-Watson d Test.",
        correct: "d"
    }, // [cite: 921, 922, 923, 924]
    {
        question: "In general, completely omitting a relevant explanatory variable from an OLS specification creates:",
        a: "Bias and increases parameter variance.",
        b: "Bias and decreases parameter variance.",
        c: "No bias but increases parameter variance.",
        d: "No bias and decreases parameter variance.",
        correct: "b"
    }, // [cite: 966, 967, 968, 969, 970]
    {
        question: "The quantitative measurement of inequality represented by the Gini Coefficient may mathematically vary between:",
        a: "-1 and +1.",
        b: "0 and 1.",
        c: "1 and 10.",
        d: "1 and 5.",
        correct: "b"
    },

	{
            question: "What is Environmental Economics?",
            a: "The branch of economics that studies how environmental and natural resources are developed and managed.",
            b: "The branch of economics that shows how to exploit natural resources as quickly as possible.",
            c: "The psychological study of relationships between humans and natural resources.",
            d: "All answers above are correct.",
            correct: "a"
        },
        {
            question: "Which of the following answers applies to a renewable natural resource?",
            a: "Once the renewable natural resource is used, it is gone forever.",
            b: "Renewable resources can be replenished.",
            c: "Renewable resources are costly to extract.",
            d: "Renewable resources can be harvested at any rate without harming future supplies.",
            correct: "b"
        },
        {
            question: "Which of the following answers is a non-renewable natural resource?",
            a: "Fish and cattle.",
            b: "Petroleum.",
            c: "Human Resources.",
            d: "All answers above are correct.",
            correct: "b"
        },
        {
            question: "Why study environmental economics?",
            a: "Environmental economics brings harmony to the economic system and the environment.",
            b: "Study environmental economics to bring harmony to the economic system and the political system.",
            c: "Study environmental economics to find harmony with oneself.",
            d: "Study environmental economics to find harmony with other people.",
            correct: "a"
        },
        {
            question: "Which item from the list below is a positive externality?",
            a: "Public Immunization.",
            b: "Traffic jams.",
            c: "A neighbor’s barking dog.",
            d: "All answers above are correct.",
            correct: "a"
        },
        {
            question: "Which good is a public good?",
            a: "Military and police.",
            b: "Used car market.",
            c: "Insurance from a private company.",
            d: "Petroleum imported from a government-controlled oil field.",
            correct: "a"
        },
        {
            question: "What is Cost-Benefit Analysis?",
            a: "Helps a person or institution to choose a project with lowest benefits and highest costs.",
            b: "Helps a person or institution to choose a project with highest benefits and lowest costs.",
            c: "Helps a person or institution to choose a project with the highest benefits and costs.",
            d: "Helps a person or institution to choose a project with the lowest benefits and costs.",
            correct: "b"
        },
        {
            question: "What is an open access resource?",
            a: "Property owned by everyone or absence of ownership.",
            b: "Property owned by the government.",
            c: "An LLP company owns the property.",
            d: "None of the answers above is correct.",
            correct: "a"
        },
        {
            question: "What is the meaning of equity?",
            a: "People own equally all of the society’s resources.",
            b: "Government representatives only have the right to use resources.",
            c: "Law representatives only have the right to use resources.",
            d: "None of the answers above is correct.",
            correct: "a"
        },
        {
            question: "Which explanation does not refer to the Environmental Kuznets Curve?",
            a: "A natural transition of economic development from agrarian economies to heavy polluting industries, and finally to cleaner service economies.",
            b: "High-income countries export their pollution to less developed countries.",
            c: "Environmental quality is a flow variable that improves over time.",
            d: "High-income countries can afford to pay the higher pollution abatement costs.",
            correct: "c"
        },
        {
            question: "What is the potential cause of open-access resource depletion, such as fishermen catching too many fish?",
            a: "Asymmetric Information.",
            b: "Monopolies.",
            c: "Negative Externality.",
            d: "Open access Property (Tragedy of the Commons).",
            correct: "d"
        },
        {
            question: "What is a leakage in environmental economics?",
            a: "Government uses laws and regulations that dictate standards to reduce pollution.",
            b: "Disputing parties work out a private agreement that is efficient for society.",
            c: "The government uses price mechanisms to internalize externalities.",
            d: "The manufacturing firms flee to developing countries with weak environmental laws.",
            correct: "d"
        },
    

    
        {
            question: "When economists say a product has a 'high cost' relative to its market state, what does it structurally mean?",
            a: "Good is available in large quantities to the market.",
            b: "A monopoly is supplying goods.",
            c: "Demand is very high relative to supply.",
            d: "All answers above are correct.",
            correct: "c"
        },
        {
            question: "Since 1886, British Telecom has supplied telephone and communication services to its citizens with a 100% market share. What kind of market structure is this?",
            a: "Oligopoly.",
            b: "Duopoly.",
            c: "Monopoly.",
            d: "None of the answers above is correct.",
            correct: "c"
        },
        {
            question: "When the market is contestable, incumbent firms must perform how to avoid the entry of new competitors?",
            a: "Behave like competitive firms.",
            b: "Agree to act together.",
            c: "Differentiate their products.",
            d: "Practice price discrimination.",
            correct: "a"
        },
        {
            question: "A natural monopoly has a declining ________ over a long range of output.",
            a: "Long-run marginal cost.",
            b: "Short-run marginal cost.",
            c: "Long-run average cost.",
            d: "Short-run average cost.",
            correct: "c"
        },
        {
            question: "A monopolist will never produce at a point where:",
            a: "Demand is price inelastic.",
            b: "Demand is price elastic.",
            c: "Marginal cost is positive.",
            d: "Marginal cost is increasing.",
            correct: "a"
        },
        {
            question: "The elasticity of substitution for a standard Cobb-Douglas production function is always:",
            a: "Less than one.",
            b: "Equal to one.",
            c: "Greater than one.",
            d: "Unidentified.",
            correct: "b"
        },
        {
            question: "The utility of different commodities can be ranked or ordered but not explicitly measured under:",
            a: "Cardinal utility.",
            b: "Ordinal utility.",
            c: "Additive utility.",
            d: "Transitivity of preference utility.",
            correct: "b"
        },
        {
            question: "At the point of inflection, where MPP is rising and APP is also rising, then:",
            a: "MPP < APP.",
            b: "MPP = APP.",
            c: "MPP = 0.",
            d: "MPP > APP.",
            correct: "d"
        },
        {
            question: "A line which shows the different combinations of two inputs which produce the same output level is called a(n):",
            a: "Indifference curve.",
            b: "Production possibility curve.",
            c: "Isoquant.",
            d: "Isorevenue line.",
            correct: "c"
        },
        {
            question: "For which type of goods does an increase in income lead to a decrease in quantity demanded?",
            a: "Normal goods.",
            b: "Inferior goods.",
            c: "Luxury goods.",
            d: "Giffen goods.",
            correct: "b"
        },
        {
            question: "The demand curve which explicitly includes both the substitution and income effects is called the:",
            a: "Derived demand curve.",
            b: "Ordinary (Marshallian) demand curve.",
            c: "Compensated demand curve.",
            d: "None of the above.",
            correct: "b"
        },
        {
            question: "The monopolist is able to charge several different prices for different ranges or groups of output. This is called:",
            a: "First degree of price discrimination.",
            b: "Second degree of price discrimination.",
            c: "Third degree of price discrimination.",
            d: "Perfect price discrimination.",
            correct: "b"
        },
        {
            question: "When we substitute the Marshallian demand function back into the direct utility function, we obtain the:",
            a: "Profit function.",
            b: "Cost function.",
            c: "Production function.",
            d: "Indirect utility function.",
            correct: "d"
        },
        {
            question: "In monopolistic competition, firms desire to sell more output at equilibrium because:",
            a: "Price is equal to marginal revenue.",
            b: "Price is greater than average variable cost.",
            c: "Price is greater than average cost.",
            d: "Price is greater than marginal cost.",
            correct: "d"
        },
        {
            question: "Producer surplus is defined as the area:",
            a: "Below the supply curve and above the price.",
            b: "Below the demand curve and above the supply curve.",
            c: "Below the demand curve and above the price.",
            d: "Above the supply curve and below the price.",
            correct: "d"
        },
        {
            question: "Which of the following is a classic example of a price floor?",
            a: "The minimum wage.",
            b: "Rent control ceilings.",
            c: "Wheat support prices fixed above equilibrium.",
            d: "Both a and c.",
            correct: "d"
        },
        {
            question: "Under perfectly competitive market equilibrium, the difference between the Expected Future Price (Pf) and Current Price (Pc) equals:",
            a: "Storage Cost.",
            b: "Transportation cost.",
            c: "Processing Costs.",
            d: "All of them.",
            correct: "a"
        },
   
        {
            question: "The functional distribution of income shows how national income is divided between:",
            a: "Employees.",
            b: "The general population.",
            c: "Factors of production.",
            d: "The working population.",
            correct: "c"
        },
        {
            question: "The marginal propensity to consume (MPC) is the amount by which consumption changes with an increase in:",
            a: "Net income.",
            b: "Total income.",
            c: "Disposable income.",
            d: "None of the above.",
            correct: "c"
        },
        {
            question: "The GDP deflator is also alternative termed as the:",
            a: "Explicit price deflator for GDP.",
            b: "Implicit price deflator for GDP.",
            c: "Real value index.",
            d: "Net balance deflator.",
            correct: "b"
        },
        {
            question: "Okun’s law describes the analytical relationship between:",
            a: "Employment and GDP.",
            b: "Unemployment and GDP.",
            c: "Government spending and GDP.",
            d: "All of the above.",
            correct: "b"
        },
        {
            question: "Which of the following assets represents the most liquid asset?",
            a: "Bonds.",
            b: "Shares.",
            c: "Fixed deposits.",
            d: "Currency/Saving accounts deposit.",
            correct: "d"
        },
        {
            question: "The investment on those goods that businesses put aside in storage is classified as:",
            a: "Inventory investment.",
            b: "Residential investment.",
            c: "Business fixed investment.",
            d: "None of the above.",
            correct: "a"
        },
        {
            question: "The Mundell-Fleming model is structurally built as the IS-LM framework extended to a:",
            a: "Large open economy.",
            b: "Small open economy.",
            c: "Small closed economy.",
            d: "Large closed economy.",
            correct: "b"
        },
        {
            question: "An expansionary monetary policy achieves what initial shifts in the money market?",
            a: "Raises interest rate and raises income.",
            b: "Raises interest rate and lowers income.",
            c: "Lowers interest rate and raises income.",
            d: "Lowers interest rate and lowers income.",
            correct: "c"
        },
        {
            question: "The amount households, firms, and the government would like to spend on goods and services is termed as:",
            a: "Planned expenditure.",
            b: "Actual expenditure.",
            c: "Unplanned expenditure.",
            d: "All of the above.",
            correct: "a"
        },
        {
            question: "Government purchases and taxes serve as the main exogenous variables of:",
            a: "Price policy.",
            b: "Monetary policy.",
            c: "Fiscal policy.",
            d: "None of the above.",
            correct: "c"
        },
        {
            question: "In an open economy, when net exports (NX) are greater than zero, the economy runs a:",
            a: "Trade deficit.",
            b: "Balanced trade.",
            c: "Trade surplus.",
            d: "None of the above.",
            correct: "c"
        },
        {
            question: "According to the Phillips curve, policymakers who control aggregate demand face a short-run trade-off between:",
            a: "Inflation and unemployment.",
            b: "Inflation and employment.",
            c: "Both a and b.",
            d: "None of the above.",
            correct: "a"
        },
        {
            question: "Fisher effect describes the strict one-for-one relation between:",
            a: "Inflation rate and nominal interest rate.",
            b: "Inflation rate and real interest rate.",
            c: "Both a and b.",
            d: "None of the above.",
            correct: "a"
        },
        {
            question: "Stagflation occurs when the economy experiences:",
            a: "Rising prices and rising output.",
            b: "Rising prices and falling output.",
            c: "Falling prices and falling output.",
            d: "Falling prices and rising output.",
            correct: "b"
        },
   
        {
            question: "Data on one or more variables collected at the exact same point in time is called:",
            a: "Time series data.",
            b: "Longitudinal data.",
            c: "Pooled data.",
            d: "Cross-sectional data.",
            correct: "d"
        },
        {
            question: "The fit of the model is said to be better the closer the coefficient of determination (R²) approaches:",
            a: "0.5",
            b: "1",
            c: "-0.5",
            d: "1.5",
            correct: "b"
        },
        {
            question: "In the case of perfect multicollinearity, the variances and standard errors of OLS estimators individually become:",
            a: "Finite.",
            b: "Zero.",
            c: "Infinite.",
            d: "One.",
            correct: "c"
        },
        {
            question: "A high R² combined with very few statistically significant 't' ratios is a classic symptom of:",
            a: "Heteroscedasticity.",
            b: "Multicollinearity.",
            c: "Zero Multicollinearity.",
            d: "Micronumerosity.",
            correct: "b"
        },
        {
            question: "Which of the following tests is explicitly used to detect auto-correlation in time series residuals?",
            a: "Park Test.",
            b: "Glejser Test.",
            c: "Spearman’s Rank Correlation Test.",
            d: "Durbin-Watson d Test.",
            correct: "d"
        },
        {
            question: "What is the primary technical meaning of the term 'heteroscedasticity'?",
            a: "The variance of the errors is not constant.",
            b: "The variance of the dependent variable is not constant.",
            c: "The errors are not linearly independent of one another.",
            d: "The errors have a non-zero mean.",
            correct: "a"
        },
        {
            question: "Economic development refers distinctively to:",
            a: "Simple economic growth.",
            b: "Economic growth plus changes in output distribution and economic structure.",
            c: "Improvement in the well-being of the urban population exclusively.",
            d: "Sustainable increases in Gross National Product.",
            correct: "b"
        },
        {
            question: "The curve which shows the actual quantitative relationship between the percentage of income recipients and the percentage of total income they receive is the:",
            a: "Production possibility curve.",
            b: "Lorenz curve.",
            c: "Kuznets curve.",
            d: "Demand curve.",
            correct: "b"
        }
 ];


// ==========================================
// 2. SIGN IN ACCESS LAYER INTERCEPTION (NAME & PASSWORD)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const MASTER_PASSCODE = "eco"; 

    const gate = document.getElementById("password-gate");
    const appContainer = document.getElementById("app-container");
    const nameInput = document.getElementById("student-name");
    const passwordInput = document.getElementById("portal-password");
    const unlockBtn = document.getElementById("unlock-btn");
    const errorMsg = document.getElementById("error-msg");

    // Session Persistence handling
    if (sessionStorage.getItem("portalUnlocked") === "true") {
        if (gate) gate.style.display = "none";
        if (appContainer) appContainer.style.display = "block";
        
        const preservedName = sessionStorage.getItem("studentName") || "Valued Student";
        document.getElementById("student-welcome-badge").innerText = `Examinee: ${preservedName}`;
        initializeScrollExam(); 
    }

    function checkPassword() {
        const studentNameClean = nameInput ? nameInput.value.trim() : "";
        const passcodeClean = passwordInput ? passwordInput.value.trim() : "";

        if (studentNameClean !== "" && passcodeClean === MASTER_PASSCODE) {
            if (gate) {
                gate.style.opacity = "0";
                gate.style.transition = "opacity 0.2s ease";
            }
            setTimeout(() => {
                if (gate) gate.style.display = "none";
                if (appContainer) appContainer.style.display = "block";
                
                sessionStorage.setItem("portalUnlocked", "true");
                sessionStorage.setItem("studentName", studentNameClean);
                
                document.getElementById("student-welcome-badge").innerText = `Examinee: ${studentNameClean}`;
                initializeScrollExam();
            }, 200);
        } else {
            if (errorMsg) errorMsg.style.display = "block";
            if (passwordInput) passwordInput.value = "";
            if (nameInput && studentNameClean === "") nameInput.style.borderColor = "#ef4444";
            if (passwordInput) passwordInput.style.borderColor = "#ef4444";
        }
    }

    if (unlockBtn) unlockBtn.addEventListener("click", checkPassword);
    
    [nameInput, passwordInput].forEach(inputNode => {
        if (inputNode) {
            inputNode.addEventListener("keypress", (e) => {
                if (e.key === "Enter") checkPassword();
            });
            inputNode.addEventListener("focus", () => {
                inputNode.style.borderColor = "#cbd5e1";
                if (errorMsg) errorMsg.style.display = "none";
            });
        }
    });
});


// ==========================================
// 3. SCROLLABLE CONTINUOUS EXAM PROCESSING CORE
// ==========================================
let activeExamPool = [];
let userSelections = {}; 
let isExamSubmitted = false;
let examTimerTracker = null;

function initializeScrollExam() {
    let rawAggregation = [];
    isExamSubmitted = false;
    userSelections = {};
    if (examTimerTracker) clearInterval(examTimerTracker);

    for (let componentKey in examDatabase) {
        if (Array.isArray(examDatabase[componentKey])) {
            rawAggregation = rawAggregation.concat(examDatabase[componentKey]);
        }
    }

    rawAggregation.sort(() => 0.5 - Math.random());
    activeExamPool = rawAggregation.slice(0, 100);

    document.getElementById("result-dashboard").style.display = "none";
    document.getElementById("sticky-tracker").style.display = "none";
    document.getElementById("exam-actions-anchor").style.display = "block";

    generateScrollableLayout();
    startExamCountdown(3 * 60 * 60); // Starts ticking from 3 hours (expressed in seconds)
}

function startExamCountdown(durationSeconds) {
    let remainingTime = durationSeconds;
    const timerDisplay = document.getElementById("exam-countdown-timer");

    function updateTimerUI() {
        if (remainingTime <= 0) {
            clearInterval(examTimerTracker);
            timerDisplay.innerText = "Time Expired!";
            computeExamGradingMatrix(); 
            return;
        }

        let hours = Math.floor(remainingTime / 3600);
        let minutes = Math.floor((remainingTime % 3600) / 60);
        let seconds = remainingTime % 60;

        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        timerDisplay.innerText = `Time Remaining: ${hours}:${minutes}:${seconds}`;
        remainingTime--;
    }

    updateTimerUI();
    examTimerTracker = setInterval(updateTimerUI, 1000);
}

function generateScrollableLayout() {
    const paperContainer = document.getElementById("scrollable-exam-sheet");
    paperContainer.innerHTML = ""; 

    activeExamPool.forEach((item, index) => {
        const itemCard = document.createElement("div");
        itemCard.className = "exam-item-card";
        itemCard.id = `question-block-${index}`;

        const headline = document.createElement("div");
        headline.className = "question-headline";
        headline.innerHTML = `<span class="q-num">Q${index + 1}.</span> ${item.question}`;
        itemCard.appendChild(headline);

        const selectionGrid = document.createElement("div");
        selectionGrid.className = "scroll-options-stack";

        ["a", "b", "c", "d"].forEach(choice => {
            const optBtn = document.createElement("button");
            optBtn.className = "scroll-opt-btn";
            optBtn.setAttribute("data-q-idx", index);
            optBtn.setAttribute("data-choice", choice);
            optBtn.id = `opt-node-${index}-${choice}`;
            optBtn.innerText = `${choice.toUpperCase()}) ${item[choice]}`;

            optBtn.onclick = function () {
                if (isExamSubmitted) return; 

                const contextualSiblings = itemCard.querySelectorAll(".scroll-opt-btn");
                contextualSiblings.forEach(btn => btn.classList.remove("selected"));

                this.classList.add("selected");
                userSelections[index] = choice;
            };

            selectionGrid.appendChild(optBtn);
        });

        itemCard.appendChild(selectionGrid);
        paperContainer.appendChild(itemCard);
    });

    document.getElementById("finish-exam-btn").onclick = computeExamGradingMatrix;
    document.getElementById("restart-btn").onclick = initializeScrollExam;
}

function computeExamGradingMatrix() {
    if (isExamSubmitted) return;

    isExamSubmitted = true;
    if (examTimerTracker) clearInterval(examTimerTracker); 

    let computedCorrectAnswers = 0;

    activeExamPool.forEach((item, index) => {
        const systemCorrectChoice = item.correct.toLowerCase();
        const userProvidedChoice = userSelections[index] ? userSelections[index].toLowerCase() : null;

        const targetCorrectBtn = document.getElementById(`opt-node-${index}-${systemCorrectChoice}`);
        
        if (userProvidedChoice === systemCorrectChoice) {
            if (targetCorrectBtn) targetCorrectBtn.classList.add("correct-reveal");
            computedCorrectAnswers++;
        } else {
            if (userProvidedChoice) {
                const targetWrongBtn = document.getElementById(`opt-node-${index}-${userProvidedChoice}`);
                if (targetWrongBtn) targetWrongBtn.classList.add("wrong-reveal");
            }
            if (targetCorrectBtn) targetCorrectBtn.classList.add("correct-reveal");
        }
    });

    const activeStudentName = sessionStorage.getItem("studentName") || "Student";
    let evaluationFeedbackText = "";

    // Score evaluation matrix parameters
    if (computedCorrectAnswers >= 50 && computedCorrectAnswers <= 60) {
        evaluationFeedbackText = `<strong>${activeStudentName}</strong>, your result is good, but you need to study and review core materials to secure your performance profile.`;
    } else if (computedCorrectAnswers > 60) {
        evaluationFeedbackText = `Excellent work, <strong>${activeStudentName}</strong>! You are in good shape to take the exit exam. Keep maintaining this level of readiness.`;
    } else {
        evaluationFeedbackText = `Attention, <strong>${activeStudentName}</strong>: You are in a big problem and need to study hard. Immediate revision of failed sections is highly recommended.`;
    }

    // Toggle presentation layout frames
    document.getElementById("exam-actions-anchor").style.display = "none";
    
    const dashboard = document.getElementById("result-dashboard");
    
    // Inject custom structural feedback statement
    const statusTextNode = dashboard.querySelector("p");
    if (statusTextNode) statusTextNode.innerHTML = evaluationFeedbackText;
    
    // Hide the analytics sub-box block explicitly 
    const analyticsBox = document.getElementById("category-analytics-box");
    if (analyticsBox) {
        analyticsBox.style.display = "none";
    }
    
    dashboard.style.display = "block";
    
    document.getElementById("final-percentage").innerText = `${computedCorrectAnswers}%`;
    document.getElementById("final-raw-score").innerText = `${computedCorrectAnswers} / 100 Correct Answers`;

    const stickyTracker = document.getElementById("sticky-tracker");
    stickyTracker.style.display = "block";
    stickyTracker.innerText = `Final Score: ${computedCorrectAnswers} / 100`;

    window.scrollTo({ top: 0, behavior: "smooth" });
}