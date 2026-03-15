export const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export const SERVICES = [
  {
    number: '01',
    title: 'Supply Chain Optimization',
    description: 'We analyze transportation networks, warehouse flows, and operational structures to identify inefficiencies and optimization opportunities.',
    tags: ['Transportation Costs', 'Routing Strategies', 'Distribution Networks'],
  },
  {
    number: '02',
    title: 'AI Procurement Intelligence',
    description: 'We analyze procurement spend, supplier pricing structures, and contract terms to identify cost reduction opportunities.',
    tags: ['Price Benchmarking', 'Contract Analytics', 'Spend Optimization'],
  },
  {
    number: '03',
    title: 'Logistics Data Analytics',
    description: 'We transform operational logistics data into strategic insights that drive informed decision-making.',
    tags: ['Cost Analytics', 'Route Optimization', 'KPI Dashboards'],
  },
  {
    number: '04',
    title: 'AI Automation Implementation',
    description: 'Beyond consultancy, we help organizations implement analytics dashboards, decision intelligence systems, and operational automation.',
    tags: ['Analytics Dashboards', 'Decision Systems', 'Automation Workflows'],
  },
];

export const SERVICES_DETAILED = [
  {
    ...SERVICES[0],
    longDescription: 'Our supply chain optimization service provides end-to-end analysis of your logistics network. We use AI-driven modeling to simulate routing scenarios, identify bottlenecks in warehouse operations, and develop data-backed recommendations for reducing transportation costs while maintaining service levels.',
    benefits: ['Reduced transportation costs by 10-20%', 'Optimized warehouse throughput', 'Improved delivery performance', 'Data-driven routing decisions'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
  },
  {
    ...SERVICES[1],
    longDescription: 'Our AI procurement intelligence platform analyzes your entire spend portfolio, benchmarks supplier pricing against market data, and identifies contract terms that can be renegotiated. We provide actionable intelligence that strengthens your negotiation position.',
    benefits: ['5-15% reduction in procurement costs', 'Stronger supplier negotiations', 'Automated spend categorization', 'Real-time market price benchmarking'],
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5eb19?w=800&q=80',
  },
  {
    ...SERVICES[2],
    longDescription: 'We transform raw logistics data into strategic dashboards and predictive models. Our analytics solutions give operations leaders real-time visibility into costs, performance KPIs, and demand patterns — enabling proactive rather than reactive management.',
    benefits: ['Real-time operational visibility', 'Predictive demand planning', 'Custom KPI dashboards', 'Automated reporting workflows'],
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80',
  },
  {
    ...SERVICES[3],
    longDescription: 'We go beyond advisory — implementing production-ready AI automation tools that integrate with your existing systems. From procurement monitoring dashboards to automated decision workflows, we build and deploy the tools that drive ongoing efficiency gains.',
    benefits: ['Production-ready AI tools', 'Seamless system integration', 'Automated decision workflows', 'Ongoing operational efficiency'],
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80',
  },
];

export const METRICS = [
  { value: '5–15%', numericValue: 15, suffix: '%', prefix: '', label: 'Reduction in procurement costs through AI-driven spend analytics and supplier benchmarking' },
  { value: '10–20%', numericValue: 20, suffix: '%', prefix: '', label: 'Improvement in logistics efficiency via route optimization and network analysis' },
  { value: '3×', numericValue: 3, suffix: '×', prefix: '', label: 'Improved supplier negotiation positioning through contract analytics and market intelligence' },
  { value: '360°', numericValue: 360, suffix: '°', prefix: '', label: 'Enhanced supply chain visibility with predictive cost and demand analytics' },
];

export const METHODOLOGY_STEPS = [
  { number: '01', title: 'Operational Data Assessment', description: 'Collect and evaluate existing data sources' },
  { number: '02', title: 'AI-Driven Analysis', description: 'Apply analytics models to identify patterns' },
  { number: '03', title: 'Strategic Optimization Plan', description: 'Develop actionable improvement roadmap' },
  { number: '04', title: 'Implementation Support', description: 'Guide execution of optimization strategies' },
  { number: '05', title: 'Performance Monitoring', description: 'Track results and continuous improvement' },
];

export const DOMAINS = [
  { title: 'E-Commerce Supply Chains', subtitle: 'Large-scale fulfillment', icon: 'briefcase' as const },
  { title: 'International Logistics', subtitle: 'Cross-border networks', icon: 'globe' as const },
  { title: 'Procurement Operations', subtitle: 'Strategic sourcing', icon: 'document' as const },
  { title: 'Transportation', subtitle: 'Fleet & route operations', icon: 'truck' as const },
];

export const GLOBAL_CAPABILITIES = [
  { title: 'Remote Data Analysis', subtitle: 'Secure cloud-based analytics', icon: 'cube' as const },
  { title: 'Digital Workshops', subtitle: 'Interactive strategy sessions', icon: 'people' as const },
  { title: 'Executive Sessions', subtitle: 'C-suite strategy alignment', icon: 'star' as const },
  { title: 'On-Site Implementation', subtitle: 'Hands-on operational support', icon: 'pin' as const },
];

export const VALUE_POINTS = [
  'AI-driven procurement analysis',
  'Logistics network optimization',
  'Supplier cost benchmarking',
  'Operational efficiency analysis',
  'Supply chain risk monitoring',
];

export const INSIGHTS = [
  {
    slug: 'ai-procurement-2026',
    title: 'How AI Is Reshaping Procurement Strategy in 2026',
    excerpt: 'The procurement landscape is being transformed by machine learning models that can analyze millions of supplier data points in real-time, fundamentally changing how organizations approach strategic sourcing.',
    date: '2026-03-10',
    category: 'AI & Procurement',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
  },
  {
    slug: 'supply-chain-resilience',
    title: 'Building Resilient Supply Chains: Lessons from Global Disruptions',
    excerpt: 'Recent global events have exposed critical vulnerabilities in supply chain networks. We explore how AI-driven risk monitoring and diversification strategies are helping organizations build antifragile supply chains.',
    date: '2026-02-22',
    category: 'Supply Chain',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5eb19?w=800&q=80',
  },
  {
    slug: 'logistics-cost-reduction',
    title: 'The Data-Driven Approach to Logistics Cost Reduction',
    excerpt: 'Transportation costs continue to rise. Discover how advanced route optimization algorithms and predictive analytics are delivering 10-20% cost reductions for leading logistics operators.',
    date: '2026-02-08',
    category: 'Logistics',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80',
  },
  {
    slug: 'supplier-benchmarking',
    title: 'Supplier Price Benchmarking: Beyond the RFP',
    excerpt: 'Traditional RFP processes leave money on the table. Learn how AI-powered market intelligence platforms are giving procurement teams unprecedented leverage in supplier negotiations.',
    date: '2026-01-15',
    category: 'Procurement',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80',
  },
  {
    slug: 'predictive-demand-planning',
    title: 'Predictive Demand Planning: From Reactive to Proactive',
    excerpt: 'How leading supply chain organizations are using machine learning to forecast demand with 30% greater accuracy, reducing inventory costs while improving service levels.',
    date: '2025-12-20',
    category: 'Analytics',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
  },
  {
    slug: 'warehouse-automation-roi',
    title: 'Measuring the ROI of Warehouse Automation',
    excerpt: 'A practical framework for evaluating automation investments in warehouse operations, from robotic pick-and-pack systems to AI-driven inventory management.',
    date: '2025-12-05',
    category: 'Automation',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80',
  },
];
