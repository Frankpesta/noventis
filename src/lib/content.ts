export const COMPANY = {
  intro: `Noventis Holdings is a global community development and infrastructure acceleration company headquartered in the United States and Africa. We work at the intersection of innovation, investment, and social impact to strengthen communities and drive sustainable growth across emerging and established markets.`,
  mission: `Our mission is to build resilient systems that improve quality of life, expand opportunity, and support long-term economic development. Through strategic partnerships, technology-driven solutions, and community-centered planning, Noventis Holdings develops initiatives to address critical needs across technology, education, healthcare, and agriculture.`,
  whatWeDo: `Noventis Holdings supports transformational projects that help communities become stronger and more self-sufficient. Our work focuses on four core sectors.`,
  globalApproach: `With a presence rooted in both the USA and Africa, Noventis Holdings brings a global perspective to local challenges. We connect public, private, and community stakeholders to accelerate projects that deliver measurable impact and lasting value.`,
  commitment: `At Noventis Holdings, development is more than building infrastructure. It is about building people, creating opportunity, and securing sustainable futures. Our commitment is to empower communities through practical solutions, responsible growth, and partnerships that turn ideas into action.`,
  leadershipIntro: `Noventis Holdings brings together a distinguished network of executive leaders, policy experts, strategists, healthcare innovators, educators, legal advisors, and global investment professionals with deep experience across government, international markets, infrastructure development, workforce systems, emerging technologies, healthcare transformation, and economic development.`,
  leadershipCollective: `Collectively, the leadership team provides strategic advisory expertise to governments, institutions, investors, universities, healthcare systems, nonprofits, and private-sector partners seeking scalable solutions across community development, infrastructure acceleration, workforce transformation, healthcare innovation, education systems, and sustainable economic growth.`,
} as const;

export type Leader = {
  id: string;
  name: string;
  credentials: string;
  role: string;
  bio: string;
};

export type LeaderGroup = {
  id: string;
  title: string;
  leaders: Leader[];
};

export const LEADERSHIP_GROUPS: LeaderGroup[] = [
  {
    id: "executive",
    title: "Executive Leadership",
    leaders: [
      {
        id: "watson",
        name: "Dr. Susan E. Watson",
        credentials: "EdD, MPA, MA, LSSMBB",
        role: "Co-Founder | Global Health, Workforce & Systems Integration Advisor",
        bio: `Dr. Susan E. Watson provides global expertise in healthcare systems transformation, workforce development, operational strategy, public-sector leadership, and cross-sector systems integration. With more than 25 years of experience spanning government, healthcare, technology, and policy, she advises organizations on scalable solutions that improve population health outcomes, strengthen workforce readiness, and support sustainable economic growth.

Dr. Watson currently consults globally with academic institutions, healthcare systems, technology organizations, and public-sector entities across the United States, Africa, Asia, and Europe to develop healthcare and education solutions that advance quality standards, workforce development, AI-enabled innovation, and economic efficiencies.

Her experience leading wide-scale healthcare integration initiatives, behavioral health transformation efforts, workforce reintegration strategies, and policy development efforts positions Noventis Holdings to support complex public health, workforce, and community development initiatives internationally.`,
      },
      {
        id: "bada-njoku",
        name: "Dr. Nnenna J. Bada-Njoku",
        credentials: "PhD, DBA, FCNA",
        role: "Co-Founder | Global Investment, Infrastructure & Business Development Advisor",
        bio: `Dr. Nnenna J. Bada-Njoku offers global expertise in international investment development, infrastructure partnerships, energy ecosystems, financial governance, and cross-border collaboration. Her leadership experience across Africa's emerging markets and international business environments strengthens Noventis Holdings' ability to facilitate responsible investment, accelerate infrastructure development, and advance sustainable economic development initiatives.

Her expertise spans new business development, strategic partnership support, energy infrastructure, critical minerals, industrial supply chains, financial strategy, and public-private partnerships. She advises institutions, investors, and development partners on opportunities that align economic growth with long-term regional sustainability, industrial expansion, and market development.

As a global business executive and investment strategist, Dr. Bada-Njoku supports organizations pursuing scalable international growth opportunities, cross-border collaborations, and initiatives with long-term economic impact.`,
      },
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare & Population Systems Advisors",
    leaders: [
      {
        id: "morgan",
        name: "Kelly Morgan",
        credentials: "MPH",
        role: "Healthcare Market Access & Population Health Advisor",
        bio: `Kelly Morgan brings extensive expertise in healthcare systems strategy, pharmaceutical market expansion, reimbursement optimization, population health analytics, and stakeholder engagement. Her experience across nephrology, cardiovascular care, behavioral health integration, and statewide healthcare initiatives strengthens Noventis Holdings' ability to support organizations navigating complex healthcare delivery and reimbursement environments.

Her leadership in healthcare access strategies, data-informed public health initiatives, and patient-centered systems transformation offers valuable insight into scalable healthcare delivery and operational effectiveness.`,
      },
      {
        id: "minor-brown",
        name: "Melissa Minor-Brown",
        credentials: "RN, MSN",
        role: "Speaker of the Delaware House of Representatives | Healthcare Policy & Public Leadership Advisor",
        bio: `Melissa Minor-Brown serves as Speaker of the Delaware House of Representatives, providing legislative leadership on statewide policy, healthcare equity, workforce development, and public-sector innovation initiatives. As one of Delaware's leading public officials and a healthcare executive, she brings expertise at the intersection of healthcare leadership, policy strategy, and systems-level reform.

Her leadership advancing landmark healthcare legislation, including maternal and child health equity initiatives, strengthens Noventis Holdings' ability to support organizations pursuing community-centered healthcare transformation, workforce strategies, and public policy engagement.`,
      },
    ],
  },
  {
    id: "education",
    title: "Education, Innovation & Workforce Transformation Advisors",
    leaders: [
      {
        id: "ferinde",
        name: "Dr. Terri Ferinde",
        credentials: "Ed.D.",
        role: "Education Systems & Global Change Management Advisor",
        bio: `Dr. Terri Ferinde offers nationally recognized expertise in education systems transformation, organizational learning, communications strategy, and AI-enabled change management. She served for 10 years at the U.S. Department of Education, including as an advisor to U.S. Secretary of Education Richard W. Riley on initiatives focused on what works in schools and communities. Earlier, she served as a policy analyst in the Office of Educational Research and Development.

As a partner at Collaborative Communications, Dr. Ferinde has supported global organizations, including USAID Uganda and the World Bank, through strategic communications, change management, public engagement, and organizational transformation initiatives in complex international environments.`,
      },
      {
        id: "smith",
        name: "Tamara Smith",
        credentials: "",
        role: "Education Equity & Organizational Strategy Advisor",
        bio: `Tamara Smith provides expertise in educational equity, organizational growth, workforce development, and stakeholder engagement. Previously serving as Executive Director of Teach For America Delaware, she led initiatives focused on educator workforce diversification, STEM education expansion, and systems-level educational innovation, securing more than $1 million in federal funding to strengthen educational opportunities in underserved communities.

Her leadership in partnership development and community-focused education initiatives strengthens Noventis Holdings' ability to support scalable educational and economic mobility strategies.`,
      },
      {
        id: "greca",
        name: "Thais Greca",
        credentials: "",
        role: "Innovation, Strategic Partnerships & Emerging Technology Advisor",
        bio: `Thais Greca provides expertise in innovation strategy, product development, startup ecosystems, digital transformation, and strategic partnership development. Her leadership experience across higher education, financial services, and entrepreneurial ecosystems strengthens Noventis Holdings' ability to support organizations advancing innovation-driven growth and workforce modernization initiatives.

Currently serving as Senior Director of Innovation & Strategic Partnerships at Wilmington University and Founder and Strategic Advisor of Emerging Delaware, she supports initiatives focused on workforce readiness, entrepreneurship, emerging technologies, and ecosystem development.

Her experience leading product development and transformation initiatives at Vanguard, Citi, and JPMorgan Chase & Co. has provided expertise in operational strategy, enterprise innovation, agile transformation, and AI-enabled business modernization.`,
      },
    ],
  },
  {
    id: "policy",
    title: "Government, Legal & Policy Advisors",
    leaders: [
      {
        id: "wise",
        name: "Brenda Wise",
        credentials: "JD",
        role: "CSC Corporate Counsel & Director of Global Government Affairs | Strategic Policy Advisor",
        bio: `Brenda Wise serves as Corporate Counsel and Director of Global Government Affairs at CSC, where she leads international government engagement strategies, manages regulatory relationships, and oversees employment-related legal matters across multiple global jurisdictions. Her expertise in public policy, legal compliance, stakeholder engagement, and organizational governance strengthens Noventis Holdings' ability to support clients navigating complex regulatory, workforce, and policy environments.

Her background in government leadership, workforce policy development, and institutional strategy enhances the organization's capabilities in government relations, economic development, and cross-sector collaboration.`,
      },
      {
        id: "moultrie",
        name: "LaKresha R. Moultrie",
        credentials: "JD",
        role: "Delaware Secretary of Labor | Workforce Systems & Enterprise Risk Advisor",
        bio: `LaKresha R. Moultrie currently serves as Delaware's Secretary of Labor, overseeing statewide workforce development, labor policy, vocational rehabilitation, unemployment insurance, and workforce modernization. Her leadership experience across state government and higher education equips Noventis Holdings with expertise in workforce transformation, enterprise risk management, organizational governance, and operational modernization.

Previously, Moultrie served as Vice President of Legal Affairs, General Counsel, and Chief Enterprise Risk Officer at Delaware State University, where she led initiatives in governance, compliance, and institutional strategy. Her expertise strengthens Noventis Holdings' ability to advise organizations navigating workforce innovation, regulatory complexity, and institutional transformation.`,
      },
    ],
  },
  {
    id: "strategic",
    title: "Strategic Advisors",
    leaders: [
      {
        id: "alston",
        name: "Dr. Bernice Alston",
        credentials: "",
        role: "Federal Grants, STEM Education & Organizational Development Advisor",
        bio: `Dr. Bernice Alston offers nationally recognized expertise in federal grants management, STEM education strategy, organizational development, and large-scale program administration. As a member of NASA's Senior Executive Service, she led national STEM education initiatives and education policy strategy at NASA Headquarters, overseeing programs, partnerships, grants, scholarships, and outreach efforts that support NASA's nationwide education mission, with responsibility for budgets exceeding $200 million.

Her leadership in overseeing national education initiatives, institutional partnerships, and large-scale federal programs strengthens Noventis Holdings' capabilities in educational systems transformation, strategic planning, and workforce development.`,
      },
      {
        id: "obrien",
        name: "Dr. Dennis O'Brien",
        credentials: "",
        role: "Global Economic Strategy & Emerging Technologies Advisor",
        bio: `Dr. Dennis O'Brien provides internationally recognized expertise in industrial economics, venture development, market intelligence, advanced analytics, and emerging technologies. With decades of experience building and scaling global enterprises centered on proprietary technologies and data-driven business models, he strengthens Noventis Holdings' advisory capabilities in strategic investment analysis, technology commercialization, and global economic strategy.

His experience advising multinational organizations, global financial markets, and cross-border ventures positions Noventis Holdings to support transformative infrastructure, innovation, and economic development initiatives worldwide.`,
      },
    ],
  },
];
