// Brand logos served as SVG by Simple Icons (https://simpleicons.org)
const icon = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

export const PARTNER_COMPANIES = [
  { name: "Amazon", logo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-Logo.png" },
  { name: "Sony", logo: "https://1000logos.net/wp-content/uploads/2021/05/Sony-logo.png" },
  { name: "Paytm", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Paytm_Logo_%28standalone%29.svg/2560px-Paytm_Logo_%28standalone%29.svg.png" },
  { name: "Unilever", logo: "https://upload.wikimedia.org/wikipedia/sco/thumb/e/e4/Unilever.svg/1859px-Unilever.svg.png" },
  { name: "Xiaomi", logo: "https://1000logos.net/wp-content/uploads/2021/08/Xiaomi-logo.png" },
  { name: "HCL", logo: "https://1000logos.net/wp-content/uploads/2023/03/HCL-Logo-1976.png" },
  { name: "Airtel", logo: "https://1000logos.net/wp-content/uploads/2023/06/Airtel-logo.png" },
  { name: "Reliance Jio", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Reliance_Jio_Logo_%28October_2015%29.svg/2048px-Reliance_Jio_Logo_%28October_2015%29.svg.png" },
  { name: "Google", logo: icon("google") },
  { name: "Meta", logo: icon("meta") },
  { name: "Netflix", logo: icon("netflix") },
  { name: "Spotify", logo: icon("spotify") },
  { name: "Adobe", logo: icon("adobe") },
  { name: "Intel", logo: icon("intel") },
  { name: "IBM", logo: icon("ibm") },
  { name: "Oracle", logo: icon("oracle") },
  { name: "PayPal", logo: icon("paypal") },
  { name: "Uber", logo: icon("uber") },
  { name: "Airbnb", logo: icon("airbnb") },
  { name: "NVIDIA", logo: icon("nvidia") },
  { name: "Cisco", logo: icon("cisco") },
  { name: "Samsung", logo: icon("samsung") },
  { name: "Salesforce", logo: icon("salesforce") },
  { name: "Shopify", logo: icon("shopify") },
  { name: "Stripe", logo: icon("stripe") },
  { name: "Slack", logo: icon("slack") },
];

export const AUTHORITY_METRICS = [
  { label: "Verified Hiring Partners", value: "300K+" },
  { label: "Daily Career Openings", value: "10K+" },
  { label: "Registered Students", value: "21M+" },
  { label: "Certified Alumni", value: "600K+" },
];

export const STUDENT_REVIEWS = [
  {
    id: 1,
    name: "Max Walker",
    avatar: "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/umang_gupta.png",
    timeAgo: "10 minutes ago",
    rating: 4.5,
    quote: "Structured milestones and real-world projects gave me the confidence to pass technical interviews immediately after graduating.",
  },
  {
    id: 2,
    name: "Jon Hart",
    avatar: "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/udrasht.png",
    timeAgo: "18 minutes ago",
    rating: 4.0,
    quote: "Clear architecture walkthroughs and mentor feedback turned complex topics into practical engineering skills.",
  },
  {
    id: 3,
    name: "Jacob Warnhalter",
    avatar: "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/akhilesh.png",
    timeAgo: "25 minutes ago",
    rating: 4.5,
    quote: "The capstone deliverable became the centerpiece of my portfolio during final hiring panels.",
  },
  {
    id: 4,
    name: "Rose Arnold",
    avatar: "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/yavnika.png",
    timeAgo: "35 minutes ago",
    rating: 4.5,
    quote: "Resume reviews and interview coaching helped me secure multiple verified internship offers within weeks.",
  },
];

export const BIG_COURSE_FAQS = [
  {
    id: "eligibility",
    question: "Who qualifies for the Placement Guarantee Program?",
    answer: "University students, recent graduates, and career switchers seeking structured mentorship and verified placement outcomes.",
  },
  {
    id: "refund",
    question: "How does the 100% placement refund guarantee work?",
    answer: "Graduates who complete all projects and assessments receive dedicated placement support; eligible candidates receive a full tuition refund if not placed within the guarantee window.",
  },
  {
    id: "schedule",
    question: "Can I balance this program alongside university or full-time work?",
    answer: "Yes. Recorded lessons are available on-demand with weekly live doubt-clearing sessions scheduled around student availability.",
  },
  {
    id: "assessment",
    question: "How are admissions applications evaluated?",
    answer: "Admissions review your communication clarity, learning goals, and commitment to weekly project milestones.",
  },
];
