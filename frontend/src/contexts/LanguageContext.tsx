import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  currency: string;
  setCurrency: (curr: string) => void;
  t: (key: string, params?: { [key: string]: string | number }) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  en: {
    consultaation_note:
      "Please note: consultations are currently available in English",
    // Navigation
    home: "Home",
    services: "Services",
    about: "About",
    whyUs: "Why Us",
    pricing: "Pricing",
    ourValues: "Our Values",
    blogs: "Blogs",
    documents: "System Instructions",
    privacyPolicyNav: "Privacy Policy",


    benefit_title_1 : "Comprehensive Inspections",
    benefit_title_2 : "Detailed Reporting",
    benefit_title_3 : "Risk Identification",


    benefit_description_1: "Thorough evaluation of workplace safety standards and compliance requirements",
    benefit_description_2: "In-depth documentation of findings with actionable recommendations",
    benefit_description_3: "Proactive detection of potential hazards before they become incidents",
    key_benefits_title: "Key Benefits",
    sa_cta_title: "Ready to Schedule Your Site Inspection?",
    sa_cta_description: "Contact us today to book a comprehensive site safety inspection and ensure your workplace meets all regulatory requirements.",

    // siteAudits.txs
    whatWeOffer: "Professional Site Safety inspection",
    whatWeOffer_p1: "Our comprehensive site inspection services ensure your workplace meets all environmental, health, and safety regulations. We conduct thorough inspections that identify potential hazards, evaluate compliance with local and international safety standards, and provide detailed recommendations for improvement.",
    whatWeOffer_p2_1: "Every inspection is performed by EHS professionals with extensive experience across multiple industries. We use advanced inspection techniques and digital tools to document findings, ensuring nothing is overlooked. Our site inspection complement our",
    whatWeOffer_p2_2: "risk assessment services",
    whatWeOffer_p2_3: "to provide a complete safety evaluation of your workplace.",

    whatWeOffer_p3_1: "Following each inspection, we provide comprehensive reports that include chemical safety recommendations. For organizations handling hazardous materials, we recommend integrating our",
    whatWeOffer_p3_2: "SDS management solutions",
    whatWeOffer_p3_3: "to maintain compliant chemical safety documentation.",


    // language names
    english: "English",
    norwegian: "Norsk",
    german: "Deutsch",
    danish: "Dansk",
    swedish: "Svenska",
    finnish: "Suomi",
    frensh: "français",
    enterEmail: "Enter Your Email Address",
    // Hero
    heroTitle: "Your Partner in building a",
    saferFuture: "safer future",
    heroDescription:
      "Empowering organizations with innovative EHS solutions to prevent incidents, ensure compliance, and protect what matters most, fostering a culture where safety is everyone's responsibility.",
    heroGetStarted: "Get Started",
    RegisterButton: "Begin Your Safety Journey",
    scroll: "Scroll",

    // Services
    servicesTitle: "Our Safety Assurance Services",
    servicesDescription:
      "We provide safety solutions that go beyond compliance, protecting your workforce, securing your assets, and building a culture of safety excellence across your organization. Our services are designed to meet your unique operational needs while ensuring you remain ahead of industry regulations.",
    siteAuditsTitle: "Site Safety inspection & Incident Investigations",
    siteAuditsDesc:
      "Thorough on-site evaluations and incident investigations to identify hazards, assess risks, and determine root causes. Each engagement includes a prioritized action plan for immediate and long-term safety improvements.",
    sdsManagementTitle: "SDS Management",
    sdsManagementDesc:
      "Development and maintenance of up-to-date Safety Data Sheets (SDS) to ensure regulatory compliance. We provide easy access to critical safety information for quick, informed responses during emergencies.",

      // 
what_we_offer_title: "Comprehensive SDS Management Solutions",
what_we_offer_p1:"   Our Safety Data Sheet (SDS) management system simplifies chemical safety compliance. We provide a complete solution for storing, organizing, and accessing critical safety information about hazardous materials used in your workplace.",
what_we_offer_p2:"    With our platform, you can maintain an up-to-date library of SDS documents, ensure compliance with GHS and REACH regulations, and provide instant access to safety information for your team members whenever they need it.",
what_we_offer_p3_1:"Our SDS management integrates seamlessly with ",
what_we_offer_link_3:"workplace risk assessments",
what_we_offer_p3_2:"to provide comprehensive chemical hazard management.",
what_we_offer_p4_1:"Our system automatically tracks SDS revisions, sends alerts for outdated documents, and generates compliance reports, saving you time and reducing the risk of regulatory violations. Pair this with regular",
what_we_offer_link_4:"site safety audits",
what_we_offer_p4_2:"to ensure complete EHS compliance across your organization.",

platform_features_title: "Platform Features",
sds_mng_title_1: "Centralized Database",
sds_mng_content_1: "Access all your Safety Data Sheets from one secure, cloud-based platform",
sds_mng_title_2: "Quick Search", 
sds_mng_content_2: "Find the exact SDS you need in seconds with powerful search functionality",
sds_mng_title_3: "Compliance Tracking",
sds_mng_content_3: "Automatic updates ensure your SDS library is always compliant with latest regulations",

  // CTA section
  sds_cta_title: "Simplify Your SDS Management Today",
  sds_cta_description: "Get started with our comprehensive SDS management platform and ensure your workplace chemical safety is always compliant.",
  contact_us_button: "Contact Us",
  view_all_services_button: "View All Services",

      // 
    riskAssessmentTitle: "Safety Checklists & Risk Assessment",
    riskAssessmentDesc:
      "Custom designed daily safety checklists and in-depth risk assessments tailored to your operations. These tools empower your team to proactively identify hazards, reduce risks, and prevent incidents before they occur, strengthening safety culture across all levels of your organization.",

      eras_title:"Expert Risk Assessment Services",
      eras_p1:"Our comprehensive risk assessment services help organizations identify, evaluate, and control workplace hazards before they result in incidents. We follow internationally recognized methodologies including ISO 45001 and OHSAS 18001 standards.",
      eras_p2_1:"Our risk assessors work closely with your team to understand your unique operational challenges. We conduct detailed workplace inspections, analyze work processes, consult with employees, and review incident history to build a complete risk profile. For comprehensive facility evaluation, consider scheduling ",
      eras_link_1:"professional site safety inspections",
      eras_p2_2:"alongside your risk assessment.",
      eras_p3_1:"The result is a detailed risk assessment report that prioritizes hazards based on severity and likelihood, and provides practical, cost-effective recommendations for risk mitigation. Organizations working with hazardous chemicals should also implement our ",
      eras_link_2:"SDS management system",
      eras_p3_2:"to ensure complete chemical safety compliance. We also offer ongoing support to help implement control measures and monitor their effectiveness.",

      ra_process_title: "Our Risk Assessment Process",
      ra_title_1: "Hazard Identification",
      ra_content_1: "Systematic identification of workplace hazards across all operational areas",
      ra_title_2: "Risk Analysis",
      ra_content_2: "Quantitative and qualitative evaluation of identified risks and their potential impact",
      ra_title_3: "Control Measures",
      ra_content_3: "Development of effective strategies to eliminate or minimize workplace risks",
      ra_cta_title: "Protect Your Workplace with Expert Risk Assessment",
      ra_cta_description: "Schedule a consultation with our risk assessment specialists to identify and mitigate workplace hazards effectively.",
      schedule_consultation_button: "Schedule Consultation",


    // About
    aboutTitle: "About NordSafe EHS",

    aboutQuote:
      "At NordSafe EHS, we believe safety is not just a legal requirement, it's a culture that should be embedded in every workplace. We deliver a smart, all-in-one system for managing environmental, health, and safety processes, combining advanced digital tools, awareness videos, and real-time reporting to help companies prevent incidents before they happen and ensure compliance with international standards.",

    // plans
    nordshieldFeatures:
      " Digital incident & deviation reporting &&& Basic safety checklists for daily use &&& SDS search only (view-only, no file downloads) &&& PDF report export & email notifications &&& User Limit: Up to 10 users (including 2 Admin) &&& Ideal for: Small teams or single-site operations looking for simple, effective EHS fundamentals. &&& Email & live chat support.",
    nordguardianFeatures:
      "Includes everything in NordShield, plus: &&& Customizable risk assessments with risk matrix. &&& Up to 10 SDS file downloads (plus full search functionality). &&& Site monitoring tools and task assignments. &&& Access to all 20 EHS e-learning modules. &&& Role-based user permissions. &&& Email & live chat support. &&& User Limit: Up to 25 users (including 5 Admins). &&& Ideal for: Growing businesses needing deeper safety integration and flexible team tools. &&& AI-powered safety insights and predictive risk trends.",
    nordtitanFeatures:
      "Includes everything in NordGuardian, plus: &&& Incident investigation tools with root cause analysis &&& AI-powered safety insights and predictive risk trends &&& Site monitoring tools and task assignments &&& Priority Support &&& Up to 20 SDS file downloads (plus full search functionality) &&& User Limit: Up to 50 users (including 10 Admins) &&& Ideal for: Enterprises and high-risk industries requiring advanced tools, and top-tier support. &&& Email & live chat support.",

    nordshieldDescription:
      "Get started with structured safety by enabling your team to report incidents and promote awareness.",
    nordguardianDescription:
      "Upgrade your safety management with customizable tools, expanded SDS access, and multi-site coverage.",
    nordtitanDescription:
      "Experience full-scale EHS performance with automation, predictive insights, and enterprise-level control.",

    aboutDescription:
      "From small businesses to global enterprises, we provide flexible, customizable solutions that empower teams across all industries, with a clear vision for safer, more sustainable workplaces.",
    aboutTagline:
      "With NordSafe EHS, safety isn't just managed, it's mastered.",
    ourMission: "Our Mission",
    missionDescription:
      "At NordSafe EHS, we believe that every worker should return home safe and healthy at the end of each day. Our mission is to deliver innovative and practical safety solutions that not only comply with regulations but consistently set higher standards for workplace safety across industries.",
    aboutValues: "Our Values",
    safetyFirst: "Safety First, Always",
    safetyFirstDesc:
      "Every action we take is guided by the commitment to protect lives.",
    excellence: "Excellence in Execution",
    excellenceDesc:
      "We deliver dependable, efficient, and forward-thinking safety solutions.",
    partnership: "Partnership & Collaboration",
    partnershipDesc:
      "We work hand in hand with clients to create safer, stronger workplaces.",
    improvement: "Continuous Improvement",
    improvementDesc:
      "We constantly refine our processes to adapt to evolving safety needs.",
    safetyStandards: "Our Safety Standards",

    safetyStandardsDesc:
      "At NordSafe EHS, our work is guided by internationally recognized best practices and aligned with the ISO 45001 Occupational Health & Safety Management System framework. We implement proactive risk management to prevent incidents before they happen and foster a culture of safety awareness among all stakeholders. We ensure our safety protocols meet or exceed both legal and industry requirements, and we regularly review and improve our systems to keep pace with emerging risks and technologies.",
    // proactiveRisk:
    //   "• Implement proactive risk management to prevent incidents before they happen.",
    // safetyCulture:
    //   "• Foster a culture of safety awareness among all stakeholders.",
    // protocolsCompliance:
    //   "• Ensure our safety protocols meet or exceed both legal and industry requirements.",
    // reviewImprove:
    //   "• Regularly review and improve our systems to keep pace with emerging risks and technologies.",

    // Why Choose Us
    whyChooseTitle: "Why Choose NordSafe EHS",
    empowerWorkforce: "Empower Your Workforce",
    empowerDesc:
      "Foster a culture where every employee actively contributes to safety and compliance, simplifying ISO 45001 requirements.",
    boostEfficiency: "Boost Operational Efficiency",
    boostDesc:
      "Eliminate paperwork and wasted time by replacing manual processes with automated workflows and centralized safety data.",
    enhanceRisk: "Enhance Risk Awareness",
    enhanceDesc:
      "Identify potential hazards early through proactive assessments, transparent reporting, and clear communication of workplace risks.",
    stayCompliant: "Stay Confidently Compliant",
    stayDesc:
      "Maintain inspection ready records while keeping your organization aligned with evolving standards and regulatory safety obligations.",

    // FAQ
    faqTitle: "Frequently Asked Questions",
    faqDescription:
      "Get answers to the most common questions about NordSafe EHS",
    faq1Question: "How do I access NordSafe EHS and get started quickly?",
    faq1Answer:
      "We provide clear onboarding steps and ongoing support to ensure a smooth and confident transition to the platform. Our team will guide you through the setup process and provide training to get your team up and running quickly.",
    faq2Question: "Is NordSafe EHS compatible with all devices and browsers?",
    faq2Answer:
      "Yes! NordSafe's responsive design guarantees seamless access whether you're on a desktop, tablet, or smartphone. Our platform works across all modern browsers and operating systems.",
    faq3Question: "How can NordSafe EHS help my organization stay audit-ready?",
    faq3Answer:
      "NordSafe EHS organizes all safety documentation, training records, and incident reports in a centralized, searchable system. This makes inspection straightforward and stress-free, ensuring you always have the documentation needed for compliance.",
    faq4Question: "Can all employees report safety issues?",
    faq4Answer:
      "Absolutely. NordSafe EHS empowers every employee to contribute to workplace safety by reporting hazards and incidents in just a few clicks. Our user-friendly interface makes it easy for anyone to submit reports and participate in safety culture.",
    faq5Question:
      "What security standards does NordSafe EHS follow to protect my data?",
    faq5Answer:
      "We implement robust encryption and strict data governance policies (GDPR compliant) to safeguard your information at every step. Your data is stored securely and access is strictly controlled with role-based permissions.",

    // Footer
    footerDescription:
      "Empowering organizations with innovative EHS solutions to prevent incidents, ensure compliance, and protect what matters most.",
    allRightsReserved: "All rights reserved.",
    cookieSettings: "Cookie Settings",

    // Core System Capabilities
    coreCapabilitiesTitle: "Core System Capabilities",
    capability1: "Incident & Deviation Management",
    capability2: "Risk Assessment & Matrix Engine",
    capability3: "SDS Management & Controlled Access",
    capability4: "Site Monitoring & Digital Logs",
    capability5: "Investigation & Root Cause Analysis",
    capability6: "Analytics & Predictive Risk Insights",

    // Pilot Access
    pilotAccessTitle: "Structured Pilot Access",
    pilotAccessDescription: "Selected organizations receive 30-day operational access to evaluate NordSafe EHS within their real environment.",
    pilotAccessDuring: "During this period:",
    pilotAccessFeature1: "Full feature activation",
    pilotAccessFeature2: "Guided onboarding",
    pilotAccessFeature3: "System performance review",
    pilotAccessFeature4: "Custom deployment proposal",
    applyForAccess: "Apply for Access",
    requestDemo: "Request a Demo",
    quickLinks: "Quick Links",
    support: "Support",
    documentation: "System Instructions",
    helpCenter: "Help Center",
    contactSupport: "Contact Support",
    privacyPolicy: "Privacy Policy",
    buildingSafer: "Where Innovation Meets ",
    buildingSafer_2: "Sustainability",

    // Privacy Policy Page
    privacyPolicyTitle: "NordSafe EHS – Privacy Policy",
    privacyPolicySubtitle: "Protecting Your Personal Information",
    privacyTab: "Privacy Policy",
    cookieTab: "Cookie Policy",
    eulaTab: "EULA",
    termsTab: "Terms and Conditions",

    // Privacy Policy Content
    privacyIntroduction: "Introduction",
    privacyIntroText:
      'This Privacy Policy describes how NordSafe EHS ("NordSafe", "we", "our", or "us") collects, uses, stores, and protects personal data provided by users ("you") in connection with our services and website.',
    purposeDataCollection: "Purpose of Data Collection",
    purposeDataText: "We collect and process your personal data to:",
    purposeList1: "Provide access to our services and digital platform.",
    purposeList2: "Manage user accounts and subscriptions.",
    purposeList3: "Ensure security and compliance with legal obligations.",
    purposeList4: "Improve our services, features, and communication.",
    legalBasis: "Legal Basis",
    legalBasisText: "Processing of your data is based on:",
    legalList1: "Your explicit consent where required.",
    legalList2: "Contractual necessity for providing our services.",
    legalList3: "Legal obligations under applicable laws (e.g., GDPR).",
    legalList4: "Legitimate interests in improving and securing our systems.",
    dataWeCollect: "Data We Collect",
    dataWeCollectText: "The data we may collect includes:",
    dataList1: "Contact information (name, email, phone number)",
    dataList2: "Login credentials and usage logs",
    dataList3: "Payment and billing information",
    dataList4: "Communication history with support",
    dataList5: "Technical data such as IP address, browser type, and cookies",
    useOfData: "Use of Data",
    useOfDataText: "Your data is used for:",
    useList1: "Account creation and service delivery",
    useList2: "Payment processing",
    useList3: "System security and performance optimization",
    useList4: "Customer support and communication",
    useList5: "Compliance with regulatory requirements",
    aiDisclaimer: "Use of Artificial Intelligence (AI)",
    aiDisclaimerText:
      "As part of our services, we may use artificial intelligence (AI) tools, including ChatGPT, to provide safety insights and reporting. AI-generated content is supportive only and does not replace the judgment of qualified professionals. All outputs must be reviewed and validated by a professional before use.",
    dataRetention: "Data Retention",
    dataRetentionText:
      "We retain personal data as long as necessary to fulfill the purposes outlined above or as required by law. If your account is cancelled, we will retain your data for up to 3 months, after which it will be permanently deleted unless otherwise required by law.",
    withdrawalRights:
      "Please note that for digital subscriptions, consumers normally have a statutory 14-day right of withdrawal under the Norwegian Cancellation Act (Angrerettloven). If you choose immediate access to our services and expressly waive this right, subscription fees are non-refundable once access is granted.",
    dataSharing: "Data Sharing",
    dataSharingText:
      "We do not sell your personal data. However, we may share your information with:",
    sharingList1:
      "Trusted third-party service providers (e.g., payment processors, hosting services)",
    sharingList2: "Legal authorities, if required by law",
    sharingList3: "Partners only with your explicit consent",
    sharingNote:
      "All third parties are required to maintain confidentiality and comply with data protection standards.",
    yourRights: "Your Rights",
    yourRightsText: "You have the right to:",
    rightsList1: "Access your data",
    rightsList2: "Request correction or deletion",
    rightsList3: "Withdraw consent at any time",
    rightsList4: "Lodge complaints with your local data protection authority",
    rightsContact:
      "For requests, please contact: ahmad.alhaffar@nordsafe-ehs.com",
    dataSecurity: "Data Security",
    dataSecurityText:
      "We implement appropriate technical and organizational measures to secure your personal data, including encryption, access control, and monitoring.",
    crossBorderTransfers: "Cross-border Transfers",
    crossBorderText:
      "We do not transfer personal data outside the EEA unless adequate protection measures are in place and in compliance with GDPR regulations.",
    policyUpdates: "Policy Updates",
    policyUpdatesText:
      "This policy may be updated from time to time. The latest version will always be available on our website with the updated effective date.",
    consumerRights:
      "Consumer Rights Notice: Nothing in this Privacy Policy shall override or limit your statutory consumer rights under Norwegian or EU law.",
    contactInformation: "Contact Information",
    contactText:
      "For any questions regarding this Privacy Policy, please contact:",
    companyName: "NordSafe EHS",
    companyAddress: "Sagbråtan, 2740 Roa, Norway",
    companyEmail: "support@nordsafe-ehs.com",
    companyPhone: "(+47) 477 39 298",

    // Cookie Policy Content
    cookieIntroduction: "Introduction",
    cookieIntroText:
      'This Cookie Policy explains how NordSafe EHS ("we", "us", or "our") uses cookies and similar technologies to recognize you when you visit our website at https://nordsafe-ehs.com.',
    whatAreCookies: "What Are Cookies?",
    whatAreCookiesText:
      "Cookies are small text files placed on your device to help the site operate efficiently and personalize your experience. They may also be used for analytics and advertising purposes.",
    typesOfCookies: "Types of Cookies We Use",
    essentialCookies:
      "Essential Cookies: Required for the site to function properly.",
    functionalCookies:
      "Functional Cookies: Enable personalization and preferences.",
    analyticsCookies: "Analytics Cookies: Help us understand site usage.",
    marketingCookies: "Marketing Cookies: Deliver relevant advertisements.",
    cookieLegalBasis: "Legal Basis",
    cookieLegalText:
      "Essential cookies are used based on our legitimate interest in providing a functional website. All other cookies (functional, analytics, marketing) are used only with your explicit consent, in compliance with GDPR and ePrivacy Directive.",
    controlCookies: "How You Can Control Cookies",
    controlCookiesText:
      "You can manage your preferences via our Cookie Consent Manager, choosing to accept or reject categories of cookies. You can also adjust your browser settings to block or delete cookies.",
    cookieNote:
      "Please note: blocking some cookies may limit the website's functionality.",
    thirdPartyCookies: "Third-Party Cookies",
    thirdPartyCookiesText:
      "Some third-party services (like analytics providers) may set cookies when you interact with our site. These parties may collect data about your activity across websites.",
    cookieDataCollected: "Data Collected",
    cookieDataText:
      "Cookies may collect: IP address, device type, browser version, pages visited and actions taken, referrer URLs. We do not use cookies to directly identify you.",
    cookieRetention: "Retention",
    cookieRetentionText:
      "Cookies may be session-based (deleted when browser closes) or persistent (stored until expiration or manual deletion).",
    cookieUpdates: "Updates",
    cookieUpdatesText:
      "We may update this Cookie Policy from time to time. Check this page regularly for changes.",

    // EULA Content
    eulaAgreement: "AGREEMENT TO TERMS",
    eulaAgreementText:
      'This End User License Agreement ("Agreement") is a legal agreement between you ("User", "you") and NordSafe EHS ("Company", "we", "our", "us") regarding the use of the NordSafe EHS software platform and associated services (collectively, the "Application").',
    eulaAgreementText2:
      "By accessing, downloading, installing, or using the Application, you agree to be bound by the terms of this Agreement. If you do not agree to these terms, do not install or use the Application.",
    eulaLicense: "LICENSE GRANT",
    eulaLicenseText:
      "We grant you a limited, non-exclusive, non-transferable, revocable license to access and use the Application solely for your internal business or personal use, in accordance with this Agreement.",
    eulaSubscription: "SUBSCRIPTION, PAYMENTS, AND RENEWAL",
    eulaSubscriptionText:
      "The Application is provided on a subscription basis, with monthly or annual billing plans.",
    eulaSubscriptionList1: "All subscriptions are billed in advance.",
    eulaSubscriptionList2:
      "Subscriptions will automatically renew unless canceled prior to the next billing cycle.",
    eulaSubscriptionList3:
      "You are responsible for managing your subscription through your account settings.",
    eulaRefunds: "REFUNDS AND DATA RETENTION",
    eulaRefundsText:
      "By purchasing a NordSafe EHS subscription, you agree to the following conditions:",
    monthlySubscriptions: "Monthly Subscriptions:",
    monthlyText:
      "All payments for monthly subscriptions are non-refundable, even if canceled before the end of the billing period.",
    annualSubscriptions: "Annual Subscriptions:",
    annualText:
      "Once payment is made for an annual plan, the subscription cannot be canceled or refunded. You commit to the full 12-month term.",
    withdrawalRightsEula: "Withdrawal Rights and Waiver:",
    withdrawalEulaText:
      "In accordance with the Norwegian Cancellation Act (Angrerettloven), consumers normally have a 14-day right of withdrawal for online services. By choosing immediate access to our Services, you expressly consent to waive this right of withdrawal. Subscription fees are therefore non-refundable once access is granted.",
    dataRetentionEula: "Data Retention After Cancellation:",
    dataRetentionEulaText:
      "If your subscription is canceled or expires, NordSafe EHS will retain your account data for 3 months. After this period, your data will be permanently deleted, unless the subscription is reactivated.",
    eulaRestrictions: "RESTRICTIONS",
    eulaRestrictionsText: "You agree not to:",
    restrictionsList1:
      "Decompile, reverse-engineer, or modify the Application.",
    restrictionsList2:
      "Use the Application for unlawful or unauthorized purposes.",
    restrictionsList3: "Share your account or license with any third party.",
    restrictionsList4:
      "Copy or reproduce the Application except as expressly permitted.",
    intellectualProperty: "INTELLECTUAL PROPERTY",
    intellectualPropertyText:
      "All rights, title, and interest in the Application, including its content, code, design, and trademarks, remain the property of NordSafe EHS or its licensors. This Agreement does not grant you ownership of any intellectual property rights.",
    eulaTermination: "TERMINATION",
    eulaTerminationText:
      "We may suspend or terminate your access to the Application at any time, with or without notice, for violations of this Agreement. Upon termination, you must stop using the Application and delete all copies from your devices.",
    disclaimerWarranties: "DISCLAIMER OF WARRANTIES",
    disclaimerWarrantiesText:
      'The Application is provided "as is" and "as available." We make no warranties regarding reliability, availability, or suitability for your purposes. Use at your own risk.',
    aiDisclaimerEula: "AI Disclaimer",
    aiDisclaimerEulaText:
      "Certain features of the Application may rely on artificial intelligence (AI) tools, including ChatGPT, to generate insights or recommendations. Such outputs are provided for informational purposes only and must be reviewed by qualified professionals. NordSafe EHS does not accept liability for decisions made solely on the basis of AI-generated content.",
    limitationLiability: "LIMITATION OF LIABILITY",
    limitationLiabilityText:
      "To the maximum extent permitted by law, NordSafe EHS shall not be liable for any indirect, incidental, special, or consequential damages, including data loss, even if we were advised of the possibility.",
    governingLaw: "GOVERNING LAW AND JURISDICTION",
    governingLawText:
      "This Agreement shall be governed by and construed in accordance with the laws of Norway. Any disputes shall be resolved in the courts of Oslo.",
    consumerRightsEula:
      "Consumer Rights Notice: Nothing in this Agreement shall override or limit your statutory consumer rights under applicable Norwegian or EU law.",

    // Terms and Conditions Content
    termsAgreement: "AGREEMENT TO OUR LEGAL TERMS",
    termsAgreementText:
      'We are NordSafe EHS ("Company," "we," "us," "our"). We operate the Services, as well as any other related products and services that refer or link to these legal terms (the "Legal Terms") (collectively, the "Services").',
    termsContactText:
      "You can contact us by phone at (+47) 477 39 298, email at support@nordsafe-ehs.com, or by mail to Sagbråtan, 2740 Roa, Norway.",
    termsBindingText:
      'These Legal Terms constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you"), and NordSafe EHS, concerning your access to and use of the Services. You agree that by accessing the Services, you have read, understood, and agreed to be bound by all of these Legal Terms. IF YOU DO NOT AGREE WITH ALL OF THESE LEGAL TERMS, THEN YOU ARE EXPRESSLY PROHIBITED FROM USING THE SERVICES AND YOU MUST DISCONTINUE USE IMMEDIATELY.',
    termsChangesText:
      'We reserve the right, in our sole discretion, to make changes or modifications to these Legal Terms at any time and for any reason. We will alert you about any changes by updating the "Last updated" date of these Legal Terms, and you waive any right to receive specific notice of each such change. It is your responsibility to periodically review these Legal Terms to stay informed of updates.',
    ourServices: "OUR SERVICES",
    ourServicesText:
      "The information provided when using the Services is not intended for distribution to or use by any person or entity in any jurisdiction or country where such distribution or use would be contrary to law or regulation or which would subject us to any registration requirement within such jurisdiction or country.",
    intellectualPropertyRights: "INTELLECTUAL PROPERTY RIGHTS",
    intellectualPropertyRightsText:
      'We are the owner or the licensee of all intellectual property rights in our Services, including all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics in the Services (collectively, the "Content"), as well as the trademarks, service marks, and logos contained therein (the "Marks").',
    userRepresentations: "USER REPRESENTATIONS",
    userRepresentationsText:
      "By using the Services, you represent and warrant that you have the legal capacity and you agree to comply with these Legal Terms.",
    prohibitedActivities: "PROHIBITED ACTIVITIES",
    prohibitedActivitiesText:
      "You may not access or use the Services for any purpose other than that for which we make the Services available. The Services may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.",
    servicesManagement: "SERVICES MANAGEMENT",
    servicesManagementText:
      "We reserve the right, but not the obligation, to: (1) monitor the Services for violations of these Legal Terms; (2) take appropriate legal action against anyone who, in our sole discretion, violates the law or these Legal Terms; (3) remove from the Services or otherwise disable all files and content that are excessive in size or are in any way burdensome to our systems.",

    // Contact
    contactUs: "Contact Us",
    contactDescription:
      "Ready to transform your workplace safety? Get in touch with our team to learn more about how NordSafe EHS can help your organization.",
    getStartedToday: "Get Started Today",
    yourName: "Your name",
    yourEmail: "Your email",
    subject: "Subject",
    yourMessage: "Your message",
    optional: "optional",
    enterFullName: "Enter your full name",
    enterEmailAddress: "Enter your email address",
    whatCanWeHelp: "What can we help you with?",
    tellUsMore: "Tell us more about your safety management needs...",
    sendMessage: "Send Message",
    messageSent: "Message sent!",
    messageDescription: "We'll get back to you as soon as possible.",

    // Pricing
    packagesPlans: "Packages & Plans",
    choosePlan:
      "Choose the perfect plan for your organization's safety management needs",
    mostPopular: "Most Popular",
    pricingGetStarted: "Log in to the System",
    month: "/month",

    // Plan Names
    starterPlan: "Starter",
    professionalPlan: "Professional",
    enterprisePlan: "Enterprise",

    // Plan Descriptions
    starterDesc:
      "Get started with structured safety by enabling your team to report incidents and promote awareness.",
    professionalDesc:
      "Upgrade your safety management with customizable tools, expanded SDS access, and multi-site coverage.",
    enterpriseDesc:
      "Experience full-scale EHS performance with automation, predictive insights, and enterprise-level control.",

    // Additional translations needed
    includesEverything: "Includes everything in NordShield, plus:",
    includesGuardian: "Includes everything in NordGuardian, plus:",
    idealSmall:
      "Ideal for: Small teams or single-site operations looking for simple, effective EHS fundamentals.",
    idealGrowing:
      "Ideal for: Growing businesses needing deeper safety integration and flexible team tools.",
    idealEnterprise:
      "Ideal for: Enterprises and high-risk industries requiring advanced tools, automation, and top-tier support.",
    nordshieldBasic: "NordShield Basic Protection",
    nordguardianAdvanced: "NordGuardian Advanced Protection",
    nordtitanMaximum: "NordTitan Maximum Coverage",
    nordshieldBasicDesc:
      "Get started with structured safety, empowering teams to report incidents and enhance lasting awareness.",
    nordguardianAdvancedDesc:
      "Upgrade safety management with customizable tools, expanded SDS resources, and multi-site coverage options",
    nordtitanMaximumDesc:
      "Achieve full-scale EHS performance with automation, predictive insights, and enterprise-level control solutions",
    limitedTime: "Limited Time Offer! Get a whopping ",
    off: "% off for the next ",
    miss: " days! Don't miss out!",

    // Plan Features
    digitalIncidentReporting: "Digital incident & deviation reporting",
    basicSafetyChecklists: "Basic safety checklists for daily use",
    sdsSearchViewOnly: "SDS search only (view-only, no file downloads)",
    pdfExportEmail: "PDF report export & email notifications",
    singleSiteBasicUser: "Single-site access with basic user management",
    userLimit5Admin1: "User Limit: Up to 5 users (including 1 Admin)",

    customizableRiskAssessments:
      "Customizable risk assessments with risk matrix",
    sdsDownloads10Plus:
      "Up to 10 SDS file downloads (plus full search functionality)",
    siteMonitoringTasks: "Site monitoring tools and task assignments",
    elearning21Modules: "Access to all 20 EHS e-learning modules",
    roleBasedPermissions: "Role-based user permissions",
    multiSiteAnalytics: "Multi-site support & analytics",
    emailLiveChatSupport: "Email & live chat support",
    userLimit10Admin2: "User Limit: Up to 10 users (including 2 Admins)",

    incidentInvestigationTools:
      "Incident investigation tools with root cause analysis",
    aiPoweredInsights: "AI-powered safety insights and predictive risk trends",
    siteMonitoringTaskAssignments: "Site monitoring tools and task assignments",
    prioritySupportAccess: "Priority Support",
    sdsDownloads20Plus:
      "Up to 20 SDS file downloads (plus full search functionality)",
    userLimit25Admin5: "User Limit: Up to 25 users (including 5 Admins)",

    // Blog & Resources
    resourcesTitle: "Resources & Insights",
    resourcesDescription:
      "Stay informed with the latest EHS best practices, industry insights, and System Instructions to help you maintain a safe and compliant workplace.",
    latestInsights: "Latest Insights",
    downloadableResources: "System Instructions",
    readMore: "Read More",
    downloadNow: "Download Now",

    // App Download Section
    downloadApp: "Download Our App",
    downloadAppDescription:
      "Get the NordSafe EHS mobile app for instant access to safety resources, training materials, and compliance tools wherever you work.",
    mobileAppTitle: "NordSafe EHS Mobile App",
    mobileFeature1:
      "Register site entrances quickly and securely by scanning a QR code",
    mobileFeature2: "Real-time incident reporting",
    mobileFeature3:
      "Search and access the SDS substance catalog instantly via QR code scanning",
    getItOn: "Get it on",
    availableAllPlatforms: "Available on all major platforms",

    // Blog posts
    blogPost1Title: "Essential Safety Management Systems for Modern Workplaces",
    blogPost1Excerpt:
      "Learn how to implement comprehensive safety management systems that reduce incidents and improve workplace culture.",
    blogPost2Title: "Risk Assessment Best Practices: A Complete Guide",
    blogPost2Excerpt:
      "Discover proven methodologies for conducting thorough risk assessments and developing effective mitigation strategies.",
    blogPost3Title: "Employee Safety Training: Building a Culture of Awareness",
    blogPost3Excerpt:
      "Explore innovative approaches to safety training that engage employees and create lasting behavioral change.",

    // Blogs page
    blogsPageTitle: "EHS Knowledge Hub",
    blogsPageDescription:
      "Stay informed with the latest insights, best practices, and industry trends in Environmental, Health, and Safety management.",
    searchArticles: "Search articles...",
    allCategories: "All Categories",
    noArticlesFound: "No articles found",
    tryAdjusting: "Try adjusting your search terms or selected category.",
    loadMoreArticles: "Load More Articles",
    minRead: "min read",
    by: "by",

    // Resource categories
    safetyManagement: "Safety Management",
    training: "Training",
    ehsChecklist: "EHS Compliance Checklist",
    ehsChecklistDesc:
      "Complete checklist covering all essential EHS compliance requirements for your industry.",
    sdsSearchGuide: "SDS Search in Different Languages & Substance Catalog",
    sdsSearchGuideDesc:
      "Step-by-step guide for searching Safety Data Sheets in multiple languages and properly saving substances to your catalog for easy access and compliance tracking.",
    incidentReportGuide: "Incident Report Guide",
    incidentReportGuideDesc:
      "Step-by-step guide for proper incident documentation and investigation procedures.",
    downloadablePdf: "Downloadable PDF",
    template: "Template",
    guide: "Guide",

    // Get Started / Consultation
    getStartedTitle: "Ready to Transform Your EHS Program?",
    getStartedDescription:
      "Schedule a free consultation with our EHS experts to discuss your specific needs and discover how we can help you build a safer, more compliant workplace.",
    bookConsultation: "Book Your Live Consultation",
    fullName: "Full Name",
    company: "Company",
    enterCompany: "Enter your company name",
    phone: "Phone Number",
    enterPhone: "Enter your phone number",
    serviceType: "Service Type",
    selectService: "Select the service you're interested in",
    urgency: "Priority Level",
    selectUrgency: "Select priority level",
    additionalInfo: "Additional Information",
    describeChallenges: "Tell us about your current EHS challenges and goals",
    requestConsultation: "Request Free Consultation",

    // Service types
    riskAssessment: "Site Safety inspection & Incident Investigations",
    safetyTraining: "SDS Management",
    safetyTrainingDesc:
      "Development and maintenance of up-to-date Safety Data Sheets (SDS) to ensure regulatory compliance. We provide easy access to critical safety information for quick, informed responses during emergencies.",
    siteEntrancePreTask: "Site Entrance & Pre Task Safety",
    siteEntrancePreTaskDesc:
      "Pre-entry safety checks and task specific safety protocols to ensure safe site access and work preparation",
    lowPriority: "Low Priority",
    mediumPriority: "Medium Priority",
    highPriority: "High Priority",
    urgent: "Urgent",

    // Contact & Success
    ourServicesContact: "Our Safety Assurance Services",
    quickContact: "Quick Contact",
    responseTime24h: "24h Response Time",
    responseTimeBusinessHours: "0800 - 1600 mon - fri",
    requestSubmitted: "Request Submitted Successfully!",
    requestSubmittedDesc:
      "Thank you for your interest in our EHS services. Our team will review your request and contact you within 24 hours to schedule your free consultation.",
    submitAnother: "Submit Another Request",
    backToHome: "Back to Home",
    formError: "Form Error",
    fillRequiredFields: "Please fill in all required fields",
    consultationRequested: "Consultation Requested",
    consultationRequestedDesc:
      "Your consultation request has been submitted successfully. We'll be in touch soon!",

    // Payment Methods
    paymentMethodsTitle: "Payment Methods",
    paymentMethodsDesc:
      "We offer a variety of secure and convenient payment options to make your subscription experience smooth and reliable. You can complete your subscription using:",
    paymentSecurityNote:
      "All transactions are encrypted and processed through trusted payment providers, ensuring your personal and financial data remain protected at all times.",

    email: "E-Mail",
    // Copyrights & Trademarks
    copyrightsTrademarks: "Copyrights & Trademarks",
    copyrightNotice: "© 2025 NordSafe EHS. All rights reserved.",
    contentProtection:
      "All text, design, and content on this website are the property of NordSafe EHS.",
    trademarkNotice:
      "Logos and trademarks are the property of their respective owners.",

    ourPartners: "Our Partners",

    // ai policy content
    aiPolicyTab: "AI Usage Policy",
    aiPolicyIntroduction: "AI Usage Policy",
    aiPolicyIntroText:
      "This section outlines the terms governing the use of Artificial Intelligence (AI) features integrated into the NordSafe EHS platform. By activating and using these functionalities, you confirm that you understand and accept the limitations and conditions described below.",
    aiOverview: "Overview of AI Functionality",
    aiOverviewText:
      "NordSafe EHS provides AI based tools designed to assist users in improving safety management, environmental performance, and compliance reporting. These tools may generate automated suggestions, summaries, or insights using artificial intelligence technologies, including ChatGPT.",
    aiPurposeLimitations: "Purpose and Limitations",
    aiPurposeText:
      "AI generated content is intended for supportive and informational purposes only. It does not replace professional judgment, certified expertise, or regulatory consultation.",
    aiLimitationsText:
      "Users must independently verify all AI generated outputs before applying them in reports, decisions, or actions. NordSafe EHS does not guarantee the accuracy, completeness, or suitability of AI generated information.",
    aiDisclaimerLiability: "Disclaimer of Liability",
    aiDisclaimerLiabilityText1:
      "The AI feature is provided 'as is' and 'as available.'",
    aiDisclaimerLiabilityText2:
      "NordSafe EHS and its affiliates make no warranties or representations regarding the reliability, performance, or compliance of AI generated outputs.",
    aiDisclaimerLiabilityText3:
      "NordSafe EHS shall not be held liable for any errors, omissions, damages, or consequences arising from the use of, or reliance upon, AI generated content. All actions and decisions made based on AI outputs are entirely at the user's own responsibility.",
    aiDataProcessing: "Data Processing and Privacy",
    aiDataProcessingText1:
      "Use of AI features may involve sending limited user provided text to third-party AI providers, such as OpenAI's ChatGPT, solely for the purpose of generating automated responses or insights.",
    aiDataProcessingText2:
      "When using these features, the user remains the data controller for any information they choose to input, and NordSafe processes such information only to facilitate the AI functionality.",
    aiDataProcessingText3:
      "NordSafe EHS does not guarantee or ensure that data processing carried out by external AI providers complies with all applicable data protection laws, as these providers operate under their own independent privacy, security, and data-processing policies, which are beyond NordSafe's control.",
    aiDataProcessingText4:
      "NordSafe does not intentionally store, reuse, or share personal data for the purpose of training external AI models.",
    aiDataProcessingText5:
      "Users are advised not to input confidential, sensitive, or proprietary information when using AI features.",
    aiUserResponsibility: "User Responsibility",
    aiUserResponsibilityText:
      "By activating and using the AI feature, users agree to use it ethically, responsibly, and at their own discretion. Users remain fully responsible for verifying, interpreting, and applying any AI-generated information. NordSafe EHS is not responsible for misuse, misinterpretation, or reliance on AI outputs.",
    aiPolicyUpdates: "Updates to This Policy",
    aiPolicyUpdatesText:
      "NordSafe EHS reserves the right to modify or update this AI Usage Policy at any time to reflect technological, legal, or operational changes. The latest version will always be available under the 'AI Usage Policy' tab on our website.",
    aiContactText:
      "For questions about this AI feature or its responsible use, please contact us!",
  },

  no: {
    consultaation_note:
      "Vennligst merk: konsultasjoner er for tiden tilgjengelige på engelsk",
    home: "Hjem",
    services: "Tjenester",
    about: "Om oss",
    whyUs: "Hvorfor oss",
    pricing: "Priser",
    ourValues: "Våre verdier",
    blogs: "Blogger",
    documents: "Systeminstrukser",
    privacyPolicyNav: "Personvernerklæring",
    blogsPageTitle: "HMS Kunnskapssenter",
    blogsPageDescription:
      "Hold deg oppdatert med de nyeste innsiktene, beste praksiser og industritrender innen miljø, helse og sikkerhet.",
    searchArticles: "Søk artikler...",
    allCategories: "Alle kategorier",
    enterEmail: "Skriv inn din e-postadresse",
    noArticlesFound: "Ingen artikler funnet",
    tryAdjusting: "Prøv å justere søkeordene eller valgte kategori.",
    loadMoreArticles: "Last flere artikler",
    minRead: "min lesing",
    serviceType: "Tjenestetype",
    selectService: "Velg tjenesten du er interessert i",
    by: "av",
    phone: "Telefonnummer",
    limitedTime: "Tidsbegrenset tilbud! Få et voldsomt tilbud",
    off: "av de neste dagene",
    miss: "ikke gå glipp av dette!",
    describeChallenges: "Fortell oss om dine nåværende HMS-utfordringer og mål",
    enterPhone: "Skriv inn telefonnummer",
    enterCompany: "Skriv inn selskapsnavn",
    company: "Selskap",
    bookConsultation: "Bestill din live konsultasjon",
    fullName: "Fullt navn",
    // siteAudits.txs
    whatWeOffer: "Profesjonell inspeksjon av arbeidsplassens sikkerhet",
    whatWeOffer_p1: "Våre omfattende tjenester for stedsinspeksjon sikrer at arbeidsplassen din oppfyller alle miljø-, helse- og sikkerhetsforskrifter. Vi gjennomfører grundige inspeksjoner som identifiserer potensielle farer, vurderer samsvar med lokale og internasjonale sikkerhetsstandarder, og gir detaljerte anbefalinger for forbedringer.",
    whatWeOffer_p2_1: "Hver inspeksjon utføres av HMS-profesjonelle med omfattende erfaring fra flere bransjer. Vi bruker avanserte inspeksjonsteknikker og digitale verktøy for å dokumentere funn, og sikrer at ingenting blir oversett. Våre stedsinspeksjoner utfyller våre",
    whatWeOffer_p2_2: "risikovurderingstjenester",
    whatWeOffer_p2_3: "for å gi en komplett sikkerhetsevaluering av arbeidsplassen din.",

    whatWeOffer_p3_1: "Etter hver inspeksjon leverer vi omfattende rapporter som inkluderer anbefalinger for kjemikaliesikkerhet. For organisasjoner som håndterer farlige materialer, anbefaler vi å integrere våre",
    whatWeOffer_p3_2: "SDS administrasjonsløsninger",
    whatWeOffer_p3_3: "for å opprettholde forskriftsmessig kjemikaliesikkerhetsdokumentasjon.",


    benefit_title_1 : "Omfattende inspeksjoner",
benefit_title_2 : "Detaljerte rapporter",
benefit_title_3 : "Risikoidentifikasjon",
key_benefits_title: "Viktige fordeler",
benefit_description_1: "Grundig evaluering av arbeidsplassens sikkerhetsstandarder og overholdelse av krav",
benefit_description_2: "Detaljert dokumentasjon av funn med handlingsrettede anbefalinger",
benefit_description_3: "Proaktiv oppdagelse av potensielle farer før de blir hendelser",
sa_cta_title: "Klar til å planlegge din stedsinspeksjon?",
sa_cta_description: "Kontakt oss i dag for å bestille en omfattende sikkerhetsinspeksjon på stedet og sikre at arbeidsplassen din oppfyller alle lovkrav.",
    requestConsultation: "Be om gratis konsultasjon",

    // ai policy content
    aiPolicyTab: "AI Brukerpolicy",
    aiPolicyIntroduction: "AI Brukerpolicy",
    aiPolicyIntroText:
      "Denne delen beskriver vilkårene for bruk av kunstig intelligens (AI)-funksjoner integrert i NordSafe EHS-plattformen. Ved å aktivere og bruke disse funksjonene bekrefter du at du forstår og aksepterer begrensningene og betingelsene beskrevet nedenfor.",
    aiOverview: "Oversikt over AI-funksjonalitet",
    aiOverviewText:
      "NordSafe EHS tilbyr AI-baserte verktøy designet for å hjelpe brukere med å forbedre sikkerhetsledelse, miljøytelse og compliance-rapportering. Disse verktøyene kan generere automatiserte forslag, oppsummeringer eller innsikter ved hjelp av kunstig intelligens-teknologier, inkludert ChatGPT.",
    aiPurposeLimitations: "Formål og begrensninger",
    aiPurposeText:
      "AI-generert innhold er kun beregnet for støtte og informasjonsformål. Det erstatter ikke profesjonell vurdering, sertifisert ekspertise eller regulatorisk rådgivning.",
    aiLimitationsText:
      "Brukere må uavhengig verifisere alle AI-genererte resultater før de brukes i rapporter, beslutninger eller handlinger. NordSafe EHS garanterer ikke nøyaktigheten, fullstendigheten eller egnetheten til AI-generert informasjon.",
    aiDisclaimerLiability: "Ansvarsfraskrivelse",
    aiDisclaimerLiabilityText1:
      "AI-funksjonen leveres 'som den er' og 'som tilgjengelig'.",
    aiDisclaimerLiabilityText2:
      "NordSafe EHS og dets tilknyttede selskaper gir ingen garantier eller erklæringer regarding påliteligheten, ytelsen eller overholdelsen av AI-genererte resultater.",
    aiDisclaimerLiabilityText3:
      "NordSafe EHS kan ikke holdes ansvarlig for noen feil, mangler, skader eller konsekvenser som oppstår fra bruk av, eller tillit til, AI-generert innhold. Alle handlinger og beslutninger tatt basert på AI-resultater er helt og holdent brukerens eget ansvar.",
    aiDataProcessing: "Databehandling og personvern",
    aiDataProcessingText1:
      "Bruk av AI-funksjoner kan innebære sending av begrenset brukerlever tekst til tredjeparts AI-leverandører, som OpenAIs ChatGPT, utelukkende for å generere automatiserte svar eller innsikter.",
    aiDataProcessingText2:
      "Ved bruk av disse funksjonene forblir brukeren datakontroller for all informasjon de velger å legge inn, og NordSafe behandler slik informasjon kun for å tilrettelegge for AI-funksjonaliteten.",
    aiDataProcessingText3:
      "NordSafe EHS garanterer eller sikrer ikke at databehandling utført av eksterne AI-leverandører overholder alle gjeldende personvernlover, da disse leverandørene opererer under sine egne uavhengige personvern-, sikkerhets- og databehandlingspolicyer, som er utenfor NordSafe sin kontroll.",
    aiDataProcessingText4:
      "NordSafe lagrer ikke bevisst, gjenbruker eller deler personopplysninger for å trene eksterne AI-modeller.",
    aiDataProcessingText5:
      "Brukere oppfordres til ikke å legge inn konfidensiell, sensitiv eller proprietær informasjon når de bruker AI-funksjoner.",
    aiUserResponsibility: "Brukeransvar",
    aiUserResponsibilityText:
      "Ved å aktivere og bruke AI-funksjonen samtykker brukere til å bruke den etisk, ansvarlig og etter eget skjønn. Brukere forblir fullt ansvarlige for å verifisere, tolke og anvende all AI-generert informasjon. NordSafe EHS er ikke ansvarlig for misbruk, feiltolkning eller tillit til AI-resultater.",
    aiPolicyUpdates: "Oppdateringer av denne policyn",
    aiPolicyUpdatesText:
      "NordSafe EHS forbeholder seg retten til å endre eller oppdatere denne AI Brukerpolicyen når som helst for å reflektere teknologiske, juridiske eller operative endringer. Den nyeste versjonen vil alltid være tilgjengelig under 'AI Brukerpolicy'-fanen på vår nettside.",
    aiContactText:
      "Har du spørsmål om denne AI-funksjonen eller dens ansvarlige bruk, vennligst ta kontakt med oss!",

    // language names
    english: "English",
    norwegian: "Norsk",
    german: "Deutsch",
    danish: "Dansk",
    swedish: "Svenska",
    finnish: "Suomi",
    frensh: "français",

    heroTitle: "Din partner i å bygge en",
    saferFuture: "tryggere fremtid",
    heroDescription:
      "Styrker organisasjoner med innovative HMS-løsninger for å forhindre hendelser, sikre regeloverholdelse og beskytte det som betyr mest, og fremmer en kultur der sikkerhet er alles ansvar.",
    heroGetStarted: "Kom i gang",
    RegisterButton: "Begynn din sikkerhetsreise",
    scroll: "Rull",
    servicesTitle: "Våre sikkerhetstjenester",
    // plans
    nordshieldFeatures:
      "Digital rapportering av hendelser og avvik &&& Enkle sikkerhetssjekklister for daglig bruk &&& SDS-søk kun (kun visning, ingen filnedlastinger) &&& PDF-rapporteksport og e-postvarsler &&& Brukergrense: Opptil 10 brukere (inkludert 2 administrator) &&& Ideell for: Små team eller enkeltsteder som ser etter enkle, effektive EHS-grunnleggender. &&& E-post og live chat støtte.",
    nordguardianFeatures:
      "Inkluderer alt i NordShield, pluss: &&& Tilpassbare risikovurderinger med risikomatrise &&& Opptil 10 SDS-filnedlastinger (pluss full søkefunksjonalitet) &&& Verktøy for stedsovervåkning og oppgavetildeling &&& Tilgang til alle 20 EHS e-læringsmoduler &&& Rollebaserte brukerrettigheter &&& E-post og live chat støtte &&& Brukergrense: Opptil 25 brukere (inkludert 5 administratorer) &&& Ideell for: Voksende bedrifter som trenger dypere sikkerhetsintegrasjon og fleksible teamverktøy. &&& AI-drevne sikkerhetsinnsikter og prediktive risikotrender.",
    nordtitanFeatures:
      "Inkluderer alt i NordGuardian, pluss: &&& Hendelsesgranskningsverktøy med rotårsaksanalyse &&& AI-drevne sikkerhetsinnsikter og prediktive risikotrender &&& Verktøy for stedsovervåkning og oppgavetildeling &&& Prioritert støtte &&& Opptil 20 SDS-filnedlastinger (pluss full søkefunksjonalitet) &&& Brukergrense: Opptil 50 brukere (inkludert 10 administratorer) &&& Ideell for: Bedrifter og høyrisikobransjer som krever avanserte verktøy og topp klasse støtte. &&& E-post og live chat støtte.",

    nordshieldDescription:
      "Kom i gang med strukturert sikkerhet ved å la teamet ditt rapportere hendelser og fremme bevissthet.",
    nordguardianDescription:
      "Oppgrader din sikkerhetsledelse med skreddersydde verktøy, utvidet SDS-tilgang og dekning på tvers av lokaliteter.",
    nordtitanDescription:
      "Opplev fullskala EHS-ytelse med automatisering, prediktive innsikter og virksomhetsomspennende kontroll.",

    servicesDescription:
      "Vi tilbyr sikkerhetsløsninger som går utover ren compliance, beskytter dine ansatte, sikrer dine eiendeler og bygger en kultur for sikkerhetseksellens i hele organisasjonen. Våre tjenester er designet for å møte dine unike operative behov samtidig som de sikrer at du holder deg foran bransjeregler.",
    siteAuditsTitle: "Sikkerhetsrevisjoner og hendelsesundersøkelser",
    siteAuditsDesc:
      "Grundige evaluringer på stedet og hendelsesundersøkelser for å identifisere farer, vurdere risiko og fastslå rotårsaker. Hvert oppdrag inkluderer en prioritert handlingsplan for umiddelbare og langsiktige sikkerhetsforbedringer.",
    sdsManagementTitle: "SDS-håndtering",
    sdsManagementDesc:
      "Utvikling og vedlikehold av oppdaterte sikkerhetsdatablad (SDS) for å sikre regeloverholdelse. Vi gir enkel tilgang til kritisk sikkerhetsinformasjon for raske, informerte responser under nødsituasjoner.",
   
      what_we_offer_title: "Omfattende SDS-håndteringsløsninger",
      what_we_offer_p1: "Vårt Safety Data Sheet (SDS) håndteringssystem forenkler kjemikaliesikkerhetsoverholdelse. Vi leverer en komplett løsning for lagring, organisering og tilgang til kritisk sikkerhetsinformasjon om farlige materialer som brukes på arbeidsplassen din.",
      what_we_offer_p2: "Med vår plattform kan du vedlikeholde et oppdatert bibliotek med SDS-dokumenter, sikre overholdelse av GHS- og REACH-forskrifter og gi umiddelbar tilgang til sikkerhetsinformasjon for teammedlemmene dine når de trenger det.",
      what_we_offer_p3_1: "Vår SDS-håndtering integreres sømløst med ",
      what_we_offer_link_3: "arbeidsplassrisikovurderinger",
      what_we_offer_p3_2: " for å gi omfattende kjemikaliefarehåndtering.",
      what_we_offer_p4_1: "Vårt system sporer automatisk SDS-revisjoner, sender varsler om foreldede dokumenter og genererer overholdelsesrapporter, sparer deg tid og reduserer risikoen for regelbrudd. Kombiner dette med regelmessige ",
      what_we_offer_link_4: "sikkerhetsrevisjoner på stedet",
      what_we_offer_p4_2: " for å sikre full EHS-overholdelse i hele organisasjonen din.",
      platform_features_title: "Plattformfunksjoner",
      sds_mng_title_1: "Sentrert database",
      sds_mng_content_1: "Få tilgang til alle dine Safety Data Sheets fra én sikker, skybasert plattform",
      sds_mng_title_2: "Rask søk",
      sds_mng_content_2: "Finn den eksakte SDS-en du trenger på sekunder med kraftig søkefunksjonalitet",
      sds_mng_title_3: "Overholdelsessporing",
      sds_mng_content_3: "Automatiske oppdateringer sikrer at SDS-biblioteket ditt alltid er i samsvar med de siste forskriftene",
      sds_cta_title: "Forenkle SDS-håndteringen din i dag",
      sds_cta_description: "Kom i gang med vår omfattende SDS-håndteringsplattform og sikre at kjemikaliesikkerheten på arbeidsplassen alltid er i samsvar.",
      contact_us_button: "Kontakt oss",
      view_all_services_button: "Se alle tjenester",
    riskAssessmentTitle: "Sikkerhetssjekklister og risikovurdering",
    riskAssessmentDesc:
      "Skreddersydde daglige sikkerhetssjekklister og inngående risikovurderinger tilpasset din virksomhet. Disse verktøyene gir ditt team mulighet til å proaktivt identifisere farer, redusere risiko og forhindre hendelser før de oppstår, og styrker sikkerhetskulturen på alle nivåer i organisasjonen.",
   
      eras_title:"Ekspertrisikovurderingstjenester",
      eras_p1:"Våre omfattende risikovurderingstjenester hjelper organisasjoner med å identifisere, evaluere og kontrollere arbeidsplassfarer før de resulterer i hendelser. Vi følger internasjonalt anerkjente metoder inkludert ISO 45001 og OHSAS 18001 standarder.",
      eras_p2_1:"Våre risikovurderere jobber tett sammen med teamet ditt for å forstå dine unike operative utfordringer. Vi gjennomfører detaljerte arbeidsplassinspeksjoner, analyserer arbeidsprosesser, konsulterer med ansatte og gjennomgår hendelseshistorikk for å bygge en komplett risikoprofil. For omfattende fasilitetsevaluering bør du vurdere å planlegge ",
      eras_link_1:"profesjonelle sikkerhetsinspeksjoner på stedet",
      eras_p2_2:"sammen med risikovurderingen din.",
      eras_p3_1:"Resultatet er en detaljert risikovurderingsrapport som prioriterer farer basert på alvorlighet og sannsynlighet, og gir praktiske, kostnadseffektive anbefalinger for risikoreduksjon. Organisasjoner som jobber med farlige kjemikalier bør også implementere vårt ",
      eras_link_2:"SDS-håndteringssystem",
      eras_p3_2:"for å sikre fullstendig kjemikaliesikkerhetsetterlevelse. Vi tilbyr også løpende støtte for å hjelpe med implementering av kontrolltiltak og overvåke deres effektivitet.",
     
      ra_process_title: "Vår risikovurderingsprosess",
      ra_title_1: "Fareidentifisering",
      ra_content_1: "Systematisk identifisering av arbeidsplassfarer på tvers av alle operative områder",
      ra_title_2: "Risikoanalyse",
      ra_content_2: "Kvantitativ og kvalitativ vurdering av identifiserte risikofaktorer og deres potensielle virkning",
      ra_title_3: "Kontrolltiltak",
      ra_content_3: "Utvikling av effektive strategier for å eliminere eller minimere arbeidsplassrisikoer",
      ra_cta_title: "Beskytt arbeidsplassen din med ekspertrisikovurdering",
      ra_cta_description: "Planlegg en konsultasjon med våre risikovurderingsspesialister for effektivt å identifisere og begrense arbeidsplassfarer.",
      schedule_consultation_button: "Planlegg konsultasjon",
      aboutTitle: "Om NordSafe EHS",
    aboutQuote:
      "På NordSafe EHS mener vi at sikkerhet ikke bare er et juridisk krav, det er en kultur som bør være innarbeidet på alle arbeidsplasser. Vi leverer et smart, alt-i-ett-system for å håndtere miljø-, helse- og sikkerhetsprosesser, som kombinerer avanserte digitale verktøy, bevissthetsvideoer og sanntidsrapportering for å hjelpe bedrifter å forhindre hendelser før de skjer og sikre overholdelse av internasjonale standarder.",
    aboutDescription:
      "Fra små bedrifter til globale konsern tilbyr vi fleksible, tilpassbare løsninger som styrker team på tvers av alle bransjer, med en klar visjon om tryggere, mer bærekraftige arbeidsplasser.",
    aboutTagline:
      "Med NordSafe EHS blir sikkerhet ikke bare håndtert, det mestres.",
    ourMission: "Vårt oppdrag",
    missionDescription:
      "Hos NordSafe EHS tror vi at alle arbeidere skal returnere hjem trygt og friskt ved slutten av hver dag. Vårt oppdrag er å levere innovative og praktiske sikkerhetsløsninger som ikke bare overholder forskrifter, men konsekvent setter høyere standarder for arbeidsplasssikkerhet på tvers av bransjer.",
    aboutValues: "Våre verdier",
    safetyFirst: "Sikkerhet først",
    safetyFirstDesc:
      "Hver handling er guidet av forpliktelsen til å beskytte liv.",
    excellence: "Fortreffelighet",
    excellenceDesc:
      "Vi leverer pålitelige og fremtidsrettede sikkerhetsløsninger.",
    partnership: "Partnerskap",
    partnershipDesc:
      "Vi jobber tett med kunder for å skape tryggere arbeidsplasser.",
    improvement: "Kontinuerlig forbedring",
    improvementDesc: "Vi forbedrer prosessene våre kontinuerlig.",
    safetyStandards: "Våre sikkerhetsstandarder",
    safetyStandardsDesc:
      "På NordSafe EHS er vårt arbeid veiledet av internasjonalt anerkjente beste praksiser og i tråd med ISO 45001-rammeverket for helse-, miljø- og sikkerhetsledelse. Vi implementerer proaktiv risikostyring for å forhindre hendelser før de skjer og fremmer en kultur for sikkerhetsbevissthet blant alle interessenter. Vi sikrer at våre sikkerhetsprotokoller oppfyller eller overgår både juridiske og bransjemessige krav, og vi vurderer og forbedrer systemene våre regelmessig for å holde tritt med nye risikoer og teknologier.",

    // proactiveRisk:
    //   "• Implementer proaktiv risikoledelse for å forhindre hendelser før de skjer.",
    // safetyCulture:
    //   "• Fremme en kultur av sikkerhetsbevissthet blant alle interessenter.",
    // protocolsCompliance:
    //   "• Sikre at våre sikkerhetsprotokoller oppfyller eller overgår både juridiske og branschekrav.",
    // reviewImprove:
    //   "• Regelmæssig gjennomgå og forbedre våre systemer for å holde tritt med nye risikoer og teknologier.",
    whyChooseTitle: "Hvorfor velge NordSafe EHS",
    empowerWorkforce: "Styrk arbeidsstyrken",
    empowerDesc:
      "Fremme en kultur der alle ansatte aktivt bidrar til sikkerhet og overholdelse, og forenkler ISO 45001-kravene.",
    boostEfficiency: "Øk operasjonell effektivitet",
    boostDesc:
      "Eliminer papirarbeid og bortkastet tid ved å erstatte manuelle prosesser med automatiserte arbeidsfløter og sentraliserte sikkerhetsdata.",
    enhanceRisk: "Forstærk risikobevissthet",
    getStartedTitle: "Bestill din gratis konsultasjon",
    enhanceDesc:
      "Identifiser potensielle farer tidlig gjennom proaktive vurderinger, transparent rapportering og klar kommunikasjon av arbeidsplassrisiko.",
    stayCompliant: "Oppretthold trygg overholdelse",
    stayDesc:
      "Oppretthold revisjonsberedte register mens du holder organisasjonen din i takt med utviklende standarder og regulative sikkerhetsforpliktelser.",
    faqTitle: "Ofte stilte spørsmål",
    faqDescription: "Få svar på de vanligste spørsmålene om NordSafe EHS",
    faq1Question:
      "Hvordan får jeg tilgang til NordSafe EHS og kommer raskt i gang?",
    faq1Answer:
      "Vi tilbyr tydelige oppstartstrinn og kontinuerlig støtte for å sikre en smidig og trygg overgang til plattformen. Teamet vårt veileder deg gjennom installasjonsprosessen og tilbyr opplæring for å få teamet ditt raskt i gang.",
    faq2Question: "Er NordSafe EHS kompatibel med alle enheter og nettlesere?",
    faq2Answer:
      "Ja! NordSafes EHS responsive design garanterer sømløs tilgang enten du er på en stasjonær datamaskin, nettbrett eller smarttelefon. Vår plattform fungerer på alle moderne nettlesere og operativsystemer.",
    faq3Question:
      "Hvordan kan NordSafe EHS hjelpe min organisasjon med å være revisjonsklar?",
    faq3Answer:
      "NordSafe EHS organiserer all sikkerhetsdokumentasjon, opplæringsregistre og hendelsesrapporter i et sentralisert, søkbart system. Dette gjør revisjoner enkle og stressfrie, og sikrer at du alltid har dokumentasjonen som trengs for overholdelse.",
    faq4Question: "Kan alle ansatte rapportere sikkerhetsspørsmål?",
    faq4Answer:
      "Absolut. NordSafe EHS gir alle ansatte mulighet til å bidra til arbeidsplasssikkerhet ved å rapportere farer og hendelser med bare noen få klikk. Vårt brukervennlige grensesnitt gjør det enkelt for alle å sende inn rapporter og delta i sikkerhetskulturen.",
    faq5Question:
      "Hvilke sikkerhetsstandarder følger NordSafe EHS for å beskytte mine data?",
    faq5Answer:
      "Vi implementerer robust kryptering og strenge datastyringspolicyer (GDPR-kompatible) for å beskytte informasjonen din på hvert trinn. Dataene dine lagres sikkert og tilgangen kontrolleres strengt med rollebaserte tillatelser.",
    footerDescription: "Styrker organisasjoner med innovative HMS-løsninger.",
    allRightsReserved: "Alle rettigheter reservert.",
    cookieSettings: "Informasjonskapselinnstillinger",

    // Core System Capabilities
    coreCapabilitiesTitle: "Kjernefunksjoner i systemet",
    capability1: "Hendelse- og avvikshåndtering",
    capability2: "Risikovurdering og matrisemotor",
    capability3: "SDS-håndtering og kontrollert tilgang",
    capability4: "Stedovervåking og digitale logger",
    capability5: "Etterforskning og rotårsaksanalyse",
    capability6: "Analyse og prediktiv risikoinnsikt",

    // Pilot Access
    pilotAccessTitle: "Strukturert pilottilgang",
    pilotAccessDescription: "Utvalgte organisasjoner får 30-dagers operativ tilgang til å evaluere NordSafe EHS i sitt virkelige miljø.",
    pilotAccessDuring: "I denne perioden:",
    pilotAccessFeature1: "Full funksjonsaktivering",
    pilotAccessFeature2: "Veiledet onboarding",
    pilotAccessFeature3: "Systemytelsesgjennomgang",
    pilotAccessFeature4: "Tilpasset distribusjonsforslag",
    applyForAccess: "Søk om tilgang",
    requestDemo: "Be om demo",
    quickLinks: "Hurtiglenker",
    support: "Støtte",
    documentation: "Systeminstrukser",
    helpCenter: "Hjelpesenter",
    contactSupport: "Kontakt støtte",
    privacyPolicy: "Personvernerklæring",
    buildingSafer: "Where Innovation Meets ",
    buildingSafer_2: "Sustainability",

    contactUs: "Kontakt oss",
    contactDescription: "Klar for å transformere arbeidsplasssikkerheten?",
    getStartedToday: "Kom i gang i dag",
    yourName: "Ditt navn",
    yourEmail: "Din e-post",
    subject: "Emne",
    yourMessage: "Din melding",
    optional: "valgfritt",
    enterFullName: "Skriv inn ditt fulle navn",
    enterEmailAddress: "Skriv inn din e-postadresse",
    whatCanWeHelp: "Hva kan vi hjelpe deg med?",
    tellUsMore: "Fortell oss mer...",
    sendMessage: "Send melding",
    messageSent: "Melding sendt!",
    messageDescription: "Vi kommer tilbake til deg snart.",
    packagesPlans: "Pakker og planer",
    choosePlan: "Velg den perfekte planen",
    mostPopular: "Mest populær",
    pricingGetStarted: "Logg inn i systemet",
    month: "/måned",

    // Plan Names
    starterPlan: "Starter",
    professionalPlan: "Profesjonell",
    enterprisePlan: "Bedrift",

    // Plan Descriptions
    starterDesc:
      "Kom i gang med strukturert sikkerhet ved å gjøre det mulig for teamet ditt å rapportere hendelser og fremme bevissthet.",
    professionalDesc:
      "Oppgrader sikkerhetshåndteringen din med tilpassbare verktøy, utvidet SDS-tilgang og multi-site-dekning.",
    enterpriseDesc:
      "Opplevelse av fullskala HMS-ytelse med automatisering, prediktive innsikter og kontroll på bedriftsnivå.",

    // Additional translations needed
    includesEverything: "Inkluderer alt i NordShield, pluss:",
    includesGuardian: "Inkluderer alt i NordGuardian, pluss:",
    idealSmall:
      "Ideell for: Små team eller enkeltstedsoperasjoner som leter etter enkle, effektive HMS-grunnlag.",
    idealGrowing:
      "Ideell for: Voksende virksomheter som trenger dypere sikkerhetsintegrering og fleksible verktøy for team.",
    idealEnterprise:
      "Ideell for: Bedrifter og høyrisikoindustrier som krever avanserte verktøy, automatisering og toppklasse støtte.",
    nordshieldBasic: "NordShield Grunnleggende Beskyttelse",
    nordguardianAdvanced: "NordGuardian Avansert Beskyttelse",
    nordtitanMaximum: "NordTitan Maksimal Dekning",
    nordshieldBasicDesc:
      "Kom i gang med strukturert sikkerhet, gi team mulighet til å rapportere hendelser og forbedre varig bevissthet.",
    nordguardianAdvancedDesc:
      "Oppgrader sikkerhetsstyring med tilpassbare verktøy, utvidede SDS-ressurser og multi-site dekningsalternativer",
    nordtitanMaximumDesc:
      "Oppnå full-skala HMS-ytelse med automatisering, prediktive innsikter og bedriftsnivå kontrollløsninger",
    digitalIncidentReporting: "Digital hendelse- og avviksrapportering",
    basicSafetyChecklists:
      "Grunnleggende sikkerhetssjekklister for daglig bruk",
    sdsSearchViewOnly: "SDS-søk kun (kun visning, ingen filnedlastinger)",
    pdfExportEmail: "PDF-rapporteksport og e-postvarsler",
    singleSiteBasicUser: "Enkeltsteds tilgang med grunnleggende brukerstyring",
    userLimit5Admin1: "Brukergrense: Opptil 5 brukere (inkludert 1 Admin)",
    customizableRiskAssessments:
      "Tilpassbare risikovurderinger med risikomatrise",
    sdsDownloads10Plus:
      "Opptil 10 SDS-filnedlastinger (pluss full søkefunksjonalitet)",
    siteMonitoringTasks: "Stedovervåkingsverktøy og oppgavetildelinger",
    elearning21Modules: "Tilgang til alle 20 HMS e-læringsmoduler",
    roleBasedPermissions: "Rollebaserte brukertillatelser",
    multiSiteAnalytics: "Multi-site støtte og analyse",
    emailLiveChatSupport: "E-post og live chat støtte",
    userLimit10Admin2: "Brukergrense: Opptil 10 brukere (inkludert 2 Admins)",
    incidentInvestigationTools:
      "Hendelsesundersøkelsesverktøy med rotårsaksanalyse",
    aiPoweredInsights:
      "AI-drevne sikkerhetsinnsikter og prediktive risikotrender",
    siteMonitoringTaskAssignments:
      "Stedovervåkingsverktøy og oppgavetildelinger",
    prioritySupportAccess: "Prioritetsstøtte",
    sdsDownloads20Plus:
      "Opptil 20 SDS-filnedlastinger (pluss full søkefunksjonalitet)",
    userLimit25Admin5: "Brukergrense: Opptil 25 brukere (inkludert 5 Admins)",
    resourcesTitle: "Ressurser og innsikt",
    resourcesDescription:
      "Hold deg oppdatert med de nyeste HMS beste praksisene, bransjeinnsikt og nedlastbare ressurser.",
    latestInsights: "Siste innsikt",
    downloadableResources: "Systeminstrukser",
    readMore: "Les mer",
    downloadNow: "Last ned nå",
    downloadApp: "Last ned vår app",
    downloadAppDescription:
      "Få NordSafe EHS mobilapp for øyeblikkelig tilgang til sikkerhetsressurser, opplæringsmateriell og compliance-verktøy uansett hvor du jobber.",
    mobileAppTitle: "NordSafe EHS Mobilapp",
    mobileFeature1:
      "Registrer områdeinnganger raskt og sikkert ved å skanne en QR-kode",
    mobileFeature2: "Sanntidsrapportering av hendelser",
    mobileFeature3:
      "Søk og få tilgang til SDS-stoffkatalogen øyeblikkelig via QR-kode skanning",
    getItOn: "Få den på",
    availableAllPlatforms: "Tilgjengelig på alle store plattformer",

    // Payment Methods
    paymentMethodsTitle: "Betalingsmetoder",
    paymentMethodsDesc:
      "Vi tilbyr en rekke sikre og praktiske betalingsalternativer for å gjøre abonnementsopplevelsen din smidig og pålitelig. Du kan fullføre abonnementet ditt ved å bruke:",
    paymentSecurityNote:
      "Alle transaksjoner er kryptert og behandlet gjennom pålitelige betalingsleverandører, som sikrer at dine personlige og finansielle data forblir beskyttet til enhver tid.",

    // Copyrights & Trademarks
    copyrightsTrademarks: "Opphavsrett og varemerker",
    copyrightNotice: "© 2025 NordSafe EHS. Alle rettigheter forbeholdt.",
    contentProtection:
      "All tekst, design og innhold på denne nettsiden er eiendom til NordSafe EHS.",
    trademarkNotice:
      "Logoer og varemerker er eiendom til deres respektive eiere.",

    ourPartners: "Våre partnere",

    blogPost1Title:
      "Essensielle sikkerhetsstyringssystemer for moderne arbeidsplasser",
    blogPost1Excerpt:
      "Lær hvordan du implementerer omfattende sikkerhetsstyringssystemer som reduserer hendelser.",
    blogPost2Title: "Beste praksis for risikovurdering: En komplett guide",
    blogPost2Excerpt:
      "Oppdag dokumenterte metoder for grundige risikovurderinger og effektive tiltak.",
    blogPost3Title:
      "Sikkerhetsopplæring for ansatte: Bygge en kultur av bevissthet",
    blogPost3Excerpt:
      "Utforsk innovative tilnærminger til sikkerhetsopplæring som engasjerer ansatte.",
    safetyManagement: "Sikkerhetsstyring",
    training: "Opplæring",
    ehsChecklist: "HMS-sjekkliste for overholdelse",
    ehsChecklistDesc:
      "Komplett sjekkliste som dekker alle essensielle HMS-krav.",
    sdsSearchGuide: "SDS-søk på forskjellige språk og stoffkatalog",
    sdsSearchGuideDesc:
      "Trinn-for-trinn guide for søking etter sikkerhetsdatablad på flere språk.",
    incidentReportGuide: "Guide for hendelsesrapportering",
    incidentReportGuideDesc:
      "Trinn-for-trinn guide for riktig hendelsesdokumentasjon.",
    downloadablePdf: "Nedlastbar PDF",
    template: "Mal",
    guide: "Guide",

    // Service types
    riskAssessment: "Sikkerhetsrevisjon av anlegg og hendelsesundersøkelser",
    safetyTraining: "SDS-håndtering",
    safetyTrainingDesc:
      "Utvikling og vedlikehold av oppdaterte sikkerhetsdatablad (SDS) for å sikre regeloverholdelse. Vi gir enkel tilgang til kritisk sikkerhetsinformasjon for raske, informerte responser under nødsituasjoner.",
    siteEntrancePreTask: "Anleggsinngang og foroppgave-sikkerhet",
    siteEntrancePreTaskDesc:
      "Sikkerhetssjekker før inngang og oppgavespesifikke sikkerhetsprotokoller for å sikre trygg anleggstilgang og arbeidsforebredelse",
    lowPriority: "Lav prioritet",
    mediumPriority: "Middels prioritet",
    highPriority: "Høy prioritet",
    urgent: "Haster",

    // Contact & Success
    ourServices: "Våre tjenester",
    ourServicesContact: "Våre sikkerhetstjenester",
    quickContact: "Rask kontakt",
    responseTime24h: "24t responstid",
    responseTimeBusinessHours: "0800 - 1600 man - fre",
    requestSubmitted: "Forespørsel sendt inn!",
    requestSubmittedDesc:
      "Takk for din interesse for våre HMS-tjenester. Teamet vårt vil gjennomgå forespørselen din og kontakte deg innen 24 timer for å planlegge din gratis konsultasjon.",
    submitAnother: "Send inn en annen forespørsel",
    backToHome: "Tilbake til hjem",
    formError: "Skjemafeil",
    fillRequiredFields: "Vennligst fyll ut alle obligatoriske felt",
    consultationRequested: "Konsultasjon forespurt",
    consultationRequestedDesc:
      "Din konsultasjonsforespørsel er sendt inn. Vi tar kontakt snart!",

    // Privacy Policy Page
    privacyPolicyTitle: "NordSafe EHS – Personvernerklæring",
    privacyPolicySubtitle: "Beskyttelse av dine personlige opplysninger",
    privacyTab: "Personvernerklæring",
    cookieTab: "Informasjonskapselpolicy",
    eulaTab: "Sluttbrukerlisensavtale",
    termsTab: "Vilkår og betingelser",

    // Privacy Policy Content
    privacyIntroduction: "Innledning",
    privacyIntroText:
      'Denne personvernerklæringen beskriver hvordan NordSafe EHS ("NordSafe", "vi", "vår", eller "oss") samler inn, bruker, lagrer og beskytter persondata levert av brukere ("deg") i forbindelse med våre tjenester og nettside.',
    purposeDataCollection: "Formål med datainnsamling",
    purposeDataText: "Vi samler inn og behandler dine persondata for å:",
    purposeList1: "Gi tilgang til våre tjenester og digitale plattform.",
    purposeList2: "Administrere brukerkontoer og abonnementer.",
    purposeList3: "Sikre sikkerhet og overholdelse av juridiske forpliktelser.",
    purposeList4: "Forbedre våre tjenester, funksjoner og kommunikasjon.",
    legalBasis: "Juridisk grunnlag",
    legalBasisText: "Behandling av dine data er basert på:",
    legalList1: "Ditt eksplisitte samtykke der det kreves.",
    legalList2: "Kontraktsmessig nødvendighet for å levere våre tjenester.",
    legalList3: "Juridiske forpliktelser under gjeldende lover (f.eks. GDPR).",
    legalList4: "Legitime interesser i å forbedre og sikre våre systemer.",
    dataWeCollect: "Data vi samler inn",
    dataWeCollectText: "Dataene vi kan samle inn inkluderer:",
    dataList1: "Kontaktinformasjon (navn, e-post, telefonnummer)",
    dataList2: "Påloggingsinformasjon og brukslogger",
    dataList3: "Betalings- og faktureringsinformasjon",
    dataList4: "Kommunikasjonshistorikk med støtte",
    dataList5:
      "Tekniske data som IP-adresse, nettlesertype og informasjonskapsler",
    useOfData: "Bruk av data",
    useOfDataText: "Dine data brukes til:",
    useList1: "Kontoopprettelse og tjenesteleveranse",
    useList2: "Betalingsbehandling",
    useList3: "Systemsikkerhet og ytelsesoptimalisering",
    useList4: "Kundestøtte og kommunikasjon",
    useList5: "Overholdelse av regulatoriske krav",
    aiDisclaimer: "Bruk av kunstig intelligens (AI)",
    aiDisclaimerText:
      "Som del av våre tjenester kan vi bruke kunstig intelligens (AI) verktøy, inkludert ChatGPT, for å gi sikkerhetsinnsikter og rapportering. AI-generert innhold er kun støttende og erstatter ikke vurderingen til kvalifiserte fagpersoner. Alle resultater må gjennomgås og valideres av en fagperson før bruk.",
    dataRetention: "Datalagring",
    dataRetentionText:
      "Vi beholder persondata så lenge det er nødvendig for å oppfylle formålene beskrevet ovenfor eller som kreves av loven. Hvis kontoen din kanselleres, vil vi beholde dataene dine i opptil 3 måneder, hvoretter de blir permanent slettet med mindre annet kreves av loven.",
    withdrawalRights:
      "Merk at for digitale abonnementer har forbrukere normalt en lovfestet 14-dagers angrerett under den norske angreloven (Angrerettloven). Hvis du velger umiddelbar tilgang til våre tjenester og uttrykkelig fraskriver deg denne retten, er abonnementsavgifter ikke refunderbare når tilgang er gitt.",
    dataSharing: "Datadeling",
    dataSharingText:
      "Vi selger ikke dine persondata. Vi kan imidlertid dele informasjonen din med:",
    sharingList1:
      "Pålitelige tredjepartsleverandører (f.eks. betalingsbehandlere, hosting-tjenester)",
    sharingList2: "Juridiske myndigheter, hvis påkrevet av loven",
    sharingList3: "Partnere kun med ditt eksplisitte samtykke",
    sharingNote:
      "Alle tredjeparter er pålagt å opprettholde konfidensialitet og overholde databeskyttelsesstandarder.",
    yourRights: "Dine rettigheter",
    yourRightsText: "Du har rett til å:",
    rightsList1: "Få tilgang til dine data",
    rightsList2: "Be om korrigering eller sletting",
    rightsList3: "Trekke tilbake samtykke når som helst",
    rightsList4: "Klage til din lokale databeskyttelsesmyndighet",
    rightsContact:
      "For forespørsler, vennligst kontakt: ahmad.alhaffar@nordsafe-ehs.com",
    dataSecurity: "Datasikkerhet",
    dataSecurityText:
      "Vi implementerer passende tekniske og organisatoriske tiltak for å sikre dine persondata, inkludert kryptering, tilgangskontroll og overvåking.",
    crossBorderTransfers: "Grenseoverskridende overføringer",
    crossBorderText:
      "Vi overfører ikke persondata utenfor EØS-området med mindre adekvate beskyttelsestiltak er på plass og i samsvar med GDPR-forskrifter.",
    policyUpdates: "Oppdateringer av retningslinjer",
    policyUpdatesText:
      "Denne retningslinjen kan oppdateres fra tid til annen. Den nyeste versjonen vil alltid være tilgjengelig på nettsiden vår med oppdatert ikrafttredelses dato.",
    consumerRights:
      "Forbrukerrettigheter varsel: Ingenting i denne personvernerklæringen skal overstyre eller begrense dine lovfestede forbrukerrettigheter under norsk eller EU-lovgivning.",
    contactInformation: "Kontaktinformasjon",
    contactText:
      "For spørsmål angående denne personvernerklæringen, vennligst kontakt:",
    companyName: "NordSafe EHS",
    companyAddress: "Sagbråtan, 2740 Roa, Norge",
    companyEmail: "support@nordsafe-ehs.com",
    companyPhone: "(+47) 477 39 298",

    // Cookie Policy Content
    cookieIntroduction: "Innledning",
    cookieIntroText:
      'Denne informasjonskapselpolicyen forklarer hvordan NordSafe EHS ("vi", "oss", eller "vår") bruker informasjonskapsler og lignende teknologier for å gjenkjenne deg når du besøker nettsiden vår på https://nordsafe-ehs.com.',
    whatAreCookies: "Hva er informasjonskapsler?",
    whatAreCookiesText:
      "Informasjonskapsler er små tekstfiler som plasseres på enheten din for å hjelpe nettstedet med å fungere effektivt og personliggjøre opplevelsen din. De kan også brukes til analyse- og reklameformål.",
    typesOfCookies: "Typer informasjonskapsler vi bruker",
    essentialCookies:
      "Essensielle informasjonskapsler: Påkrevd for at nettstedet skal fungere skikkelig.",
    functionalCookies:
      "Funksjonelle informasjonskapsler: Muliggjør personliggjøring og preferanser.",
    analyticsCookies:
      "Analyse-informasjonskapsler: Hjelper oss å forstå nettstedets bruk.",
    marketingCookies:
      "Markedsførings-informasjonskapsler: Leverer relevante annonser.",
    cookieLegalBasis: "Juridisk grunnlag",
    cookieLegalText:
      "Essensielle informasjonskapsler brukes basert på vår legitime interesse i å tilby et funksjonelt nettsted. Alle andre informasjonskapsler (funksjonelle, analyse, markedsføring) brukes kun med ditt eksplisitte samtykke, i samsvar med GDPR og ePersonverndirektivet.",
    controlCookies: "Hvordan du kan kontrollere informasjonskapsler",
    controlCookiesText:
      "Du kan administrere dine preferanser via vår informasjonskapsel-samtykkebehandler, velge å akseptere eller avvise kategorier av informasjonskapsler. Du kan også justere nettleserinnstillingene dine for å blokkere eller slette informasjonskapsler.",
    cookieNote:
      "Merk: blokkering av noen informasjonskapsler kan begrense nettstedets funksjonalitet.",
    thirdPartyCookies: "Tredjeparts informasjonskapsler",
    thirdPartyCookiesText:
      "Noen tredjepartstjenester (som analyseleverandører) kan sette informasjonskapsler når du interagerer med nettstedet vårt. Disse partene kan samle data om aktiviteten din på tvers av nettsteder.",
    cookieDataCollected: "Innsamlede data",
    cookieDataText:
      "Informasjonskapsler kan samle: IP-adresse, enhetstype, nettleserversjon, besøkte sider og utførte handlinger, referrer-URL-er. Vi bruker ikke informasjonskapsler til å identifisere deg direkte.",
    cookieRetention: "Oppbevaring",
    cookieRetentionText:
      "Informasjonskapsler kan være øktbaserte (slettes når nettleseren lukkes) eller vedvarende (lagret til utløp eller manuell sletting).",
    cookieUpdates: "Oppdateringer",
    cookieUpdatesText:
      "Vi kan oppdatere denne informasjonskapselpolicyen fra tid til annen. Sjekk denne siden regelmessig for endringer.",

    // EULA Content
    eulaAgreement: "AVTALE OM VILKÅR",
    eulaAgreementText:
      'Denne sluttbrukerlisensavtalen ("Avtalen") er en juridisk avtale mellom deg ("Bruker", "deg") og NordSafe EHS ("Selskap", "vi", "vår", "oss") angående bruken av NordSafe-programvareplattformen og tilknyttede tjenester (samlet, "Applikasjonen").',
    eulaAgreementText2:
      "Ved å få tilgang til, laste ned, installere eller bruke Applikasjonen, samtykker du til å være bundet av vilkårene i denne Avtalen. Hvis du ikke samtykker til disse vilkårene, må du ikke installere eller bruke Applikasjonen.",
    eulaLicense: "LISENSGRANT",
    eulaLicenseText:
      "Vi gir deg en begrenset, ikke-eksklusiv, ikke-overførbar, gjenkallelig lisens til å få tilgang til og bruke Applikasjonen utelukkende for din interne forretnings- eller personlige bruk, i samsvar med denne Avtalen.",
    eulaSubscription: "ABONNEMENT, BETALINGER OG FORNYELSE",
    eulaSubscriptionText:
      "Applikasjonen tilbys på abonnementsbasis, med månedlige eller årlige faktureringplaner.",
    eulaSubscriptionList1: "Alle abonnementer faktureres på forhånd.",
    eulaSubscriptionList2:
      "Abonnementer vil automatisk fornyes med mindre de kanselleres før neste faktureringssyklus.",
    eulaSubscriptionList3:
      "Du er ansvarlig for å administrere abonnementet ditt gjennom kontoinnstillingene dine.",
    eulaRefunds: "REFUSJON OG DATALAGRING",
    eulaRefundsText:
      "Ved å kjøpe et NordSafe-abonnement samtykker du til følgende betingelser:",
    monthlySubscriptions: "Månedlige abonnementer:",
    monthlyText:
      "Alle betalinger for månedlige abonnementer er ikke refunderbare, selv om de kanselleres før slutten av faktureringsperioden.",
    annualSubscriptions: "Årlige abonnementer:",
    annualText:
      "Når betaling er gjort for en årlig plan, kan abonnementet ikke kanselleres eller refunderes. Du forplikter deg til hele 12-måneders perioden.",
    withdrawalRightsEula: "Angrerrett og fraskrivelse:",
    withdrawalEulaText:
      "I samsvar med den norske angreloven (Angrerettloven) har forbrukere normalt en 14-dagers angrerrett for nettjenester. Ved å velge umiddelbar tilgang til våre tjenester samtykker du uttrykkelig til å fraskrive deg denne angreretten. Abonnementsavgifter er derfor ikke refunderbare når tilgang er gitt.",
    dataRetentionEula: "Datalagring etter kansellering:",
    dataRetentionEulaText:
      "Hvis abonnementet ditt kanselleres eller utløper, vil NordSafe EHS beholde kontodataene dine i 3 måneder. Etter denne perioden vil dataene dine bli permanent slettet, med mindre abonnementet reaktiveres.",
    eulaRestrictions: "BEGRENSNINGER",
    eulaRestrictionsText: "Du samtykker til ikke å:",
    restrictionsList1:
      "Dekompilere, reverse-engineere eller modifisere Applikasjonen.",
    restrictionsList2:
      "Bruke Applikasjonen til ulovlige eller uautoriserte formål.",
    restrictionsList3: "Dele kontoen eller lisensen din med noen tredjepart.",
    restrictionsList4:
      "Kopiere eller reprodusere Applikasjonen utover det som uttrykkelig er tillatt.",
    intellectualProperty: "IMMATERIELLE RETTIGHETER",
    intellectualPropertyText:
      "Alle rettigheter, tittel og interesser i Applikasjonen, inkludert innholdet, koden, designet og varemerkene, forblir eiendommen til NordSafe EHS eller dets lisensgivere. Denne Avtalen gir deg ikke eierskap til noen immaterielle rettigheter.",
    eulaTermination: "OPPSIGELSE",
    eulaTerminationText:
      "Vi kan suspendere eller avslutte tilgangen din til Applikasjonen når som helst, med eller uten varsel, for brudd på denne Avtalen. Ved oppsigelse må du slutte å bruke Applikasjonen og slette alle kopier fra enhetene dine.",
    disclaimerWarranties: "FRASKRIVELSE AV GARANTIER",
    disclaimerWarrantiesText:
      'Applikasjonen tilbys "som den er" og "som tilgjengelig". Vi gir ingen garantier angående pålitelighet, tilgjengelighet eller egnethet for dine formål. Bruk på egen risiko.',
    aiDisclaimerEula: "AI-fraskrivelse",
    aiDisclaimerEulaText:
      "Visse funksjoner i Applikasjonen kan være avhengige av kunstig intelligens (AI) verktøy, inkludert ChatGPT, for å generere innsikter eller anbefalinger. Slike resultater gis kun til informasjonsformål og må gjennomgås av kvalifiserte fagpersoner. NordSafe EHS aksepterer ikke ansvar for beslutninger tatt utelukkende basert på AI-generert innhold.",
    limitationLiability: "ANSVARSBEGRENSNING",
    limitationLiabilityText:
      "I den maksimale utstrekning tillatt av loven skal NordSafe ikke være ansvarlig for noen indirekte, tilfeldige, spesielle eller følgeskader, inkludert datatap, selv om vi ble rådet om muligheten.",
    governingLaw: "GJELDENDE LOV OG JURISDIKSJON",
    governingLawText:
      "Denne Avtalen skal styres av og tolkes i samsvar med norske lover. Eventuelle tvister skal løses i domstolene i Oslo.",
    consumerRightsEula:
      "Forbrukerrettigheter varsel: Ingenting i denne Avtalen skal overstyre eller begrense dine lovfestede forbrukerrettigheter under gjeldende norsk eller EU-lovgivning.",

    // Terms and Conditions Content
    termsAgreement: "AVTALE OM VÅRE JURIDISKE VILKÅR",
    termsAgreementText:
      'Vi er NordSafe EHS ("Selskap", "vi", "oss", "vår"). Vi driver Tjenestene, så vel som andre relaterte produkter og tjenester som henviser til eller lenker til disse juridiske vilkårene ("Juridiske vilkår") (samlet, "Tjenestene").',
    termsContactText:
      "Du kan kontakte oss per telefon på (+47) 477 39 298, e-post på support@nordsafe-ehs.com, eller per post til Sagbråtan, 2740 Roa, Norge.",
    termsBindingText:
      'Disse Juridiske vilkårene utgjør en juridisk bindende avtale mellom deg, enten personlig eller på vegne av en enhet ("deg"), og NordSafe EHS, angående din tilgang til og bruk av Tjenestene. Du samtykker til at ved å få tilgang til Tjenestene har du lest, forstått og samtykket til å være bundet av alle disse Juridiske vilkårene. HVIS DU IKKE SAMTYKKER TIL ALLE DISSE JURIDISKE VILKÅRENE, ER DU UTTRYKKELIG FORBUDT FRA Å BRUKE TJENESTENE OG DU MÅ AVSLUTTE BRUKEN UMIDDELBART.',
    termsChangesText:
      'Vi forbeholder oss retten, etter eget skjønn, til å gjøre endringer eller modifikasjoner i disse Juridiske vilkårene når som helst og av enhver grunn. Vi vil varsle deg om eventuelle endringer ved å oppdatere "Sist oppdatert"-datoen for disse Juridiske vilkårene, og du fraskriver deg retten til å motta spesifikk varsling om hver slik endring. Det er ditt ansvar å periodisk gjennomgå disse Juridiske vilkårene for å holde deg informert om oppdateringer.',
    ourServicesTerms: "VÅRE TJENESTER",
    ourServicesText:
      "Informasjonen som gis når du bruker Tjenestene er ikke ment for distribusjon til eller bruk av noen person eller enhet i noen jurisdiksjon eller land der slik distribusjon eller bruk ville være i strid med lov eller regulering eller som ville utsette oss for noe registreringskrav innenfor slik jurisdiksjon eller land.",
    intellectualPropertyRights: "IMMATERIELLE RETTIGHETER",
    intellectualPropertyRightsText:
      'Vi er eier eller lisenshaver av alle immaterielle rettigheter i våre Tjenester, inkludert all kildekode, databaser, funksjonalitet, programvare, nettsteddesign, lyd, video, tekst, fotografier og grafikk i Tjenestene (samlet, "Innholdet"), så vel som varemerkene, servicemerker og logoer inneholdt der ("Merkene").',
    userRepresentations: "BRUKERREPRESENTASJONER",
    userRepresentationsText:
      "Ved å bruke Tjenestene representerer og garanterer du at du har juridisk kapasitet og du samtykker til å overholde disse Juridiske vilkårene.",
    prohibitedActivities: "FORBUDTE AKTIVITETER",
    prohibitedActivitiesText:
      "Du kan ikke få tilgang til eller bruke Tjenestene for andre formål enn det vi gjør Tjenestene tilgjengelige for. Tjenestene kan ikke brukes i forbindelse med kommersielle bestrebelser unntatt de som er spesifikt godkjent eller godkjent av oss.",
    servicesManagement: "TJENESTESTYRING",
    additionalInfo: "Tilleggsinformasjon",
    email: "E-post",
    servicesManagementText:
      "Vi forbeholder oss retten, men ikke forpliktelsen, til å: (1) overvåke Tjenestene for brudd på disse Juridiske vilkårene; (2) ta passende juridiske tiltak mot alle som, etter vårt eget skjønn, bryter loven eller disse Juridiske vilkårene; (3) fjerne fra Tjenestene eller på annen måte deaktivere alle filer og innhold som er overdreven i størrelse eller på noen måte tyngende for våre systemer.",
  },

  de: {
    consultaation_note:
      "Bitte beachten Sie: Beratungen sind derzeit auf Englisch verfügbar",
    home: "Startseite",
    services: "Dienstleistungen",
    about: "Über uns",
    whyUs: "Warum wir",
    pricing: "Preise",
    ourValues: "Unsere Werte",
    blogs: "Blogs",
    documents: "Systemanweisungen",
    privacyPolicyNav: "Datenschutzrichtlinie",
    blogsPageTitle: "EHS Wissenszentrum",
    blogsPageDescription:
      "Bleiben Sie informiert mit den neuesten Einblicken, Best Practices und Branchentrends im Umwelt-, Gesundheits- und Sicherheitsmanagement.",
    searchArticles: "Artikel suchen...",
    allCategories: "Alle Kategorien",
    noArticlesFound: "Keine Artikel gefunden",
    tryAdjusting:
      "Versuchen Sie, Ihre Suchbegriffe oder die ausgewählte Kategorie anzupassen.",
    loadMoreArticles: "Weitere Artikel laden",
    minRead: "Min Lesezeit",
    by: "von",

    whatWeOffer: "Professionelle Baustellen-Sicherheitsinspektion",
    whatWeOffer_p1: "Unsere umfassenden Standortinspektionsdienstleistungen stellen sicher, dass Ihr Arbeitsplatz alle Umwelt-, Gesundheits- und Sicherheitsvorschriften erfüllt. Wir führen gründliche Inspektionen durch, die potenzielle Gefahren identifizieren, die Einhaltung lokaler und internationaler Sicherheitsstandards bewerten und detaillierte Verbesserungsempfehlungen liefern.",
    whatWeOffer_p2_1: "Jede Inspektion wird von EHS-Fachleuten mit umfassender Erfahrung in mehreren Branchen durchgeführt. Wir verwenden fortschrittliche Inspektionstechniken und digitale Werkzeuge zur Dokumentation der Ergebnisse, um sicherzustellen, dass nichts übersehen wird. Unsere Standortinspektionen ergänzen unsere",
    whatWeOffer_p2_2: "Risikobewertungsdienstleistungen",
    whatWeOffer_p2_3: ", um eine vollständige Sicherheitsbewertung Ihres Arbeitsplatzes zu liefern.",

    whatWeOffer_p3_1: "Nach jeder Inspektion stellen wir umfassende Berichte bereit, die Empfehlungen zur Chemikaliensicherheit enthalten. Für Organisationen, die mit gefährlichen Materialien umgehen, empfehlen wir die Integration unserer",
    whatWeOffer_p3_2: "SDS-Management-Lösungen",
    whatWeOffer_p3_3: ", um konforme Chemikaliensicherheitsdokumentation aufrechtzuerhalten.",

    benefit_title_1 : "Umfassende Inspektionen",
    benefit_title_2 : "Detaillierte Berichterstattung",
    benefit_title_3 : "Risikoidentifizierung",
    key_benefits_title: "Wichtige Vorteile",
    benefit_description_1: "Gründliche Bewertung der Sicherheitsstandards am Arbeitsplatz und der Compliance-Anforderungen",
    benefit_description_2: "Tiefgehende Dokumentation der Ergebnisse mit umsetzbaren Empfehlungen",
    benefit_description_3: "Proaktive Erkennung potenzieller Gefahren, bevor sie zu Vorfällen werden",
    sa_cta_title: "Bereit für Ihre Standortinspektion?",
    sa_cta_description: "Kontaktieren Sie uns noch heute, um eine umfassende Sicherheitsinspektion vor Ort zu buchen und sicherzustellen, dass Ihr Arbeitsplatz alle regulatorischen Anforderungen erfüllt.",
    // ai policy content
    aiPolicyTab: "AI-Nutzungsrichtlinie",
    aiPolicyIntroduction: "AI-Nutzungsrichtlinie",
    aiPolicyIntroText:
      "Dieser Abschnitt beschreibt die Bedingungen für die Nutzung der künstlichen Intelligenz (KI)-Funktionen, die in die NordSafe EHS-Plattform integriert sind. Durch die Aktivierung und Nutzung dieser Funktionen bestätigen Sie, dass Sie die unten beschriebenen Einschränkungen und Bedingungen verstehen und akzeptieren.",
    aiOverview: "Übersicht der KI-Funktionalität",
    aiOverviewText:
      "NordSafe EHS bietet KI-basierte Tools, die Benutzer bei der Verbesserung des Sicherheitsmanagements, der Umweltleistung und der Compliance-Berichterstattung unterstützen sollen. Diese Tools können automatisierte Vorschläge, Zusammenfassungen oder Erkenntnisse mithilfe von KI-Technologien generieren, einschließlich ChatGPT.",
    aiPurposeLimitations: "Zweck und Einschränkungen",
    aiPurposeText:
      "KI-generierte Inhalte dienen ausschließlich unterstützenden und informativen Zwecken. Sie ersetzen keine professionelle Beurteilung, zertifizierte Expertise oder regulatorische Beratung.",
    aiLimitationsText:
      "Benutzer müssen alle KI-generierten Ausgaben unabhängig überprüfen, bevor sie in Berichten, Entscheidungen oder Maßnahmen angewendet werden. NordSafe EHS garantiert nicht die Richtigkeit, Vollständigkeit oder Eignung KI-generierter Informationen.",
    aiDisclaimerLiability: "Haftungsausschluss",
    aiDisclaimerLiabilityText1:
      "Die KI-Funktion wird 'wie besehen' und 'wie verfügbar' bereitgestellt.",
    aiDisclaimerLiabilityText2:
      "NordSafe EHS und seine verbundenen Unternehmen geben keine Garantien oder Zusicherungen bezüglich der Zuverlässigkeit, Leistung oder Konformität KI-generierter Ausgaben.",
    aiDisclaimerLiabilityText3:
      "NordSafe EHS haftet nicht für Fehler, Auslassungen, Schäden oder Konsequenzen, die sich aus der Nutzung von oder dem Vertrauen auf KI-generierte Inhalte ergeben. Alle auf KI-Ausgaben basierenden Handlungen und Entscheidungen liegen vollständig in der Verantwortung des Benutzers.",
    aiDataProcessing: "Datenverarbeitung und Datenschutz",
    aiDataProcessingText1:
      "Die Nutzung von KI-Funktionen kann das Senden von begrenzten benutzerbereitgestellten Texten an Drittanbieter-KI-Dienste wie OpenAIs ChatGPT umfassen, ausschließlich zum Zweck der Generierung automatisierter Antworten oder Erkenntnisse.",
    aiDataProcessingText2:
      "Bei der Nutzung dieser Funktionen bleibt der Benutzer der Datenverantwortliche für alle Informationen, die er eingibt, und NordSafe verarbeitet solche Informationen nur, um die KI-Funktionalität zu ermöglichen.",
    aiDataProcessingText3:
      "NordSafe EHS garantiert oder stellt nicht sicher, dass die von externen KI-Anbietern durchgeführte Datenverarbeitung allen anwendbaren Datenschutzgesetzen entspricht, da diese Anbieter unter ihren eigenen unabhängigen Datenschutz-, Sicherheits- und Datenverarbeitungsrichtlinien arbeiten, die außerhalb der Kontrolle von NordSafe liegen.",
    aiDataProcessingText4:
      "NordSafe speichert, wiederverwendet oder teilt personenbezogene Daten nicht absichtlich zum Zweck des Trainierens externer KI-Modelle.",
    aiDataProcessingText5:
      "Benutzer werden angehalten, beim Verwenden von KI-Funktionen keine vertraulichen, sensiblen oder proprietären Informationen einzugeben.",
    aiUserResponsibility: "Benutzerverantwortung",
    aiUserResponsibilityText:
      "Durch die Aktivierung und Nutzung der KI-Funktion erklären sich Benutzer damit einverstanden, diese ethisch, verantwortungsbewusst und nach eigenem Ermessen zu nutzen. Benutzer bleiben voll verantwortlich für die Überprüfung, Interpretation und Anwendung aller KI-generierten Informationen. NordSafe EHS ist nicht verantwortlich für Missbrauch, Fehlinterpretation oder Vertrauen auf KI-Ausgaben.",
    aiPolicyUpdates: "Aktualisierungen dieser Richtlinie",
    aiPolicyUpdatesText:
      "NordSafe EHS behält sich das Recht vor, diese AI-Nutzungsrichtlinie jederzeit zu ändern oder zu aktualisieren, um technologische, rechtliche oder betriebliche Änderungen widerzuspiegeln. Die neueste Version ist immer unter dem Reiter 'AI-Nutzungsrichtlinie' auf unserer Website verfügbar.",
    aiContactText:
      "Bei Fragen zu dieser KI-Funktion oder ihrer verantwortungsvollen Nutzung kontaktieren Sie uns bitte!",
    // language names
    english: "English",
    norwegian: "Norsk",
    german: "Deutsch",
    danish: "Dansk",
    swedish: "Svenska",
    finnish: "Suomi",
    frensh: "français",

    heroTitle: "Ihr Partner beim Aufbau einer",
    saferFuture: "sichereren Zukunft",
    heroDescription:
      "Stärkt Organisationen mit innovativen EHS-Lösungen zur Verhinderung von Vorfällen, Gewährleistung der Compliance und Schutz dessen, was am wichtigsten ist, und fördert eine Kultur, in der Sicherheit die Verantwortung aller ist.",
    heroGetStarted: "Loslegen",
    RegisterButton: "Beginnen Sie Ihre Sicherheitsreise",
    scroll: "Scrollen",
    servicesTitle: "Unsere Sicherheits Absicherungs Dienstleistungen",
    servicesDescription:
      "Wir bieten Sicherheitslösungen, die über die reine Compliance hinausgehen, Ihre Belegschaft schützen, Ihre Assets sichern und eine Kultur der Sicherheitsexzellenz in Ihrem gesamten Unternehmen aufbauen. Unsere Dienstleistungen sind darauf ausgelegt, Ihre einzigartigen operativen Anforderungen zu erfüllen und Sie gleichzeitig einen Schritt voraus vor Branchenvorschriften zu halten.",
    siteAuditsTitle: "Standort-Sicherheitsaudits und Vorfalluntersuchungen",
    siteAuditsDesc:
      "Gründliche Vor-Ort-Bewertungen und Vorfalluntersuchungen zur Identifizierung von Gefahren, Risikobewertung und Ermittlung der Grundursachen. Jeder Auftrag umfasst einen priorisierten Aktionsplan für sofortige und langfristige Sicherheitsverbesserungen.",
    sdsManagementTitle: "SDS-Management",
    sdsManagementDesc:
      "Entwicklung und Wartung aktueller Sicherheitsdatenblätter (SDS) zur Gewährleistung der regulatorischen Compliance. Wir bieten einfachen Zugang zu kritischen Sicherheitsinformationen für schnelle, fundierte Reaktionen während Notfällen.",
    
      what_we_offer_title: "Umfassende SDS-Management-Lösungen",
      what_we_offer_p1: "Unser Safety Data Sheet (SDS) Management-System vereinfacht die Einhaltung der Chemikaliensicherheit. Wir bieten eine komplette Lösung zur Speicherung, Organisation und zum Zugriff auf kritische Sicherheitsinformationen über gefährliche Materialien, die an Ihrem Arbeitsplatz verwendet werden.",
      what_we_offer_p2: "Mit unserer Plattform können Sie eine aktuelle Bibliothek von SDS-Dokumenten pflegen, die Einhaltung von GHS- und REACH-Vorschriften sicherstellen und Ihren Teammitgliedern bei Bedarf sofortigen Zugriff auf Sicherheitsinformationen bieten.",
      what_we_offer_p3_1: "Unser SDS-Management integriert sich nahtlos in ",
      what_we_offer_link_3: "Risikobewertungen am Arbeitsplatz",
      what_we_offer_p3_2: " um ein umfassendes Gefahrstoffmanagement zu gewährleisten.",
      what_we_offer_p4_1: "Unser System verfolgt automatisch SDS-Revisionen, sendet Warnungen für veraltete Dokumente und generiert Compliance-Berichte, spart Ihnen Zeit und reduziert das Risiko von Vorschriftsverstößen. Kombinieren Sie dies mit regelmäßigen ",
      what_we_offer_link_4: "Sicherheitsaudits vor Ort",
      what_we_offer_p4_2: " um die vollständige Einhaltung der EHS-Vorschriften in Ihrem gesamten Unternehmen sicherzustellen.",
      platform_features_title: "Plattformfunktionen",
      sds_mng_title_1: "Zentralisierte Datenbank",
      sds_mng_content_1: "Greifen Sie von einer sicheren, cloudbasierten Plattform aus auf alle Ihre Sicherheitsdatenblätter zu",
      sds_mng_title_2: "Schnelle Suche",
      sds_mng_content_2: "Finden Sie die gewünschte SDS in Sekundenschnelle mit leistungsstarker Suchfunktionalität",
      sds_mng_title_3: "Compliance-Verfolgung",
      sds_mng_content_3: "Automatische Updates stellen sicher, dass Ihre SDS-Bibliothek immer den neuesten Vorschriften entspricht",
      sds_cta_title: "Vereinfachen Sie Ihr SDS-Management noch heute",
      sds_cta_description: "Starten Sie mit unserer umfassenden SDS-Management-Plattform und stellen Sie sicher, dass die Chemikaliensicherheit an Ihrem Arbeitsplatz immer konform ist.",
      contact_us_button: "Kontaktieren Sie uns",
      view_all_services_button: "Alle Dienste anzeigen",
    riskAssessmentTitle: "Sicherheitschecklisten und Risikobewertung",
    riskAssessmentDesc:
      "Maßgeschneiderte tägliche Sicherheitschecklisten und eingehende Risikobewertungen, die auf Ihren Betrieb zugeschnitten sind. Diese Tools ermöglichen es Ihrem Team, Gefahren proaktiv zu identifizieren, Risiken zu reduzieren und Vorfälle zu verhindern, bevor sie auftreten, und stärken die Sicherheitskultur auf allen Ebenen Ihrer Organisation.",
    
      eras_title:"Experten-Risikobewertungsdienste",
      eras_p1:"Unsere umfassenden Risikobewertungsdienste helfen Organisationen, Arbeitsplatzgefahren zu identifizieren, zu bewerten und zu kontrollieren, bevor sie zu Vorfällen führen. Wir folgen international anerkannten Methoden, einschließlich ISO 45001 und OHSAS 18001 Standards.",
      eras_p2_1:"Unsere Risikobewerter arbeiten eng mit Ihrem Team zusammen, um Ihre einzigartigen operativen Herausforderungen zu verstehen. Wir führen detaillierte Arbeitsplatzinspektionen durch, analysieren Arbeitsprozesse, konsultieren Mitarbeiter und überprüfen die Unfallhistorie, um ein vollständiges Risikoprofil zu erstellen. Für eine umfassende Einrichtungsbewertung sollten Sie ",
      eras_link_1:"professionelle Sicherheitsinspektionen vor Ort",
      eras_p2_2:"neben Ihrer Risikobewertung planen.",
      eras_p3_1:"Das Ergebnis ist ein detaillierter Risikobewertungsbericht, der Gefahren basierend auf Schweregrad und Wahrscheinlichkeit priorisiert und praktische, kosteneffektive Empfehlungen zur Risikominderung bietet. Organisationen, die mit gefährlichen Chemikalien arbeiten, sollten auch unser ",
      eras_link_2:"SDS-Management-System",
      eras_p3_2:"implementieren, um vollständige Chemikaliensicherheitskonformität zu gewährleisten. Wir bieten auch kontinuierliche Unterstützung bei der Implementierung von Kontrollmaßnahmen und der Überwachung ihrer Wirksamkeit.",
      aboutTitle: "Über NordSafe EHS",
    aboutQuote:
      "Bei NordSafe EHS sind wir der Überzeugung, dass Sicherheit nicht nur eine gesetzliche Anforderung ist, sondern eine Kultur, die in jedem Arbeitsumfeld verankert sein sollte. Wir liefern ein intelligentes, All-in-One-System zur Verwaltung von Umwelt-, Gesundheits- und Sicherheitsprozessen, das fortschrittliche digitale Tools, Sensibilisierungsvideos und Echtzeitberichterstattung kombiniert, um Unternehmen dabei zu helfen, Vorfälle zu verhindern, bevor sie geschehen, und die Einhaltung internationaler Standards sicherzustellen.",
      ra_process_title: "Unser Risikobewertungsprozess",
      ra_title_1: "Gefahrenidentifikation",
      ra_content_1: "Systematische Identifikation von Arbeitsplatzgefahren in allen Betriebsbereichen",
      ra_title_2: "Risikoanalyse",
      ra_content_2: "Quantitative und qualitative Bewertung identifizierter Risiken und ihrer potenziellen Auswirkungen",
      ra_title_3: "Kontrollmaßnahmen",
      ra_content_3: "Entwicklung effektiver Strategien zur Beseitigung oder Minimierung von Arbeitsplatzrisiken",
      ra_cta_title: "Schützen Sie Ihren Arbeitsplatz mit Experten-Risikobewertung",
      ra_cta_description: "Vereinbaren Sie eine Beratung mit unseren Risikobewertungsspezialisten, um Arbeitsplatzgefahren effektiv zu identifizieren und zu mindern.",
      schedule_consultation_button: "Beratung vereinbaren",
    // plans
    nordshieldFeatures:
      "Digitales Meldesystem für Vorfälle und Abweichungen &&& Einfache Sicherheits-Checklists für den täglichen Gebrauch &&& Nur SDS-Suche (nur Ansicht, keine Datei-Downloads) &&& PDF-Berichtsexport & E-Mail-Benachrichtigungen &&& Benutzerlimit: Bis zu 10 Benutzer (einschließlich 2 Admin) &&& Ideal für: Kleine Teams oder Einzelstandorte, die nach einfachen, effektiven EHS-Grundlagen suchen. &&& E-Mail- & Live-Chat-Support.",
    nordguardianFeatures:
      "Beinhaltet alles aus NordShield, plus: &&& Anpassbare Risikobewertungen mit Risikomatrix. &&& Bis zu 10 SDS-Datei-Downloads (plus vollständige Suchfunktionalität). &&& Werkzeug für die Standortüberwachung und Aufgabenverteilung. &&& Zugriff auf alle 20 EHS E-Learning-Module. &&& Rollenbasierte Benutzerberechtigungen. &&& E-Mail- & Live-Chat-Support. &&& Benutzerlimit: Bis zu 25 Benutzer (einschließlich 5 Admins). &&& Ideal für: Wachsende Unternehmen, die eine tiefere Sicherheitsintegration und flexible Teamwerkzeuge benötigen. &&& KI-gestützte Sicherheitseinblicke und predictive Risikotrends.",
    nordtitanFeatures:
      "Beinhaltet alles aus NordGuardian, plus: &&& Werkzeuge für Unfalluntersuchungen mit Root-Cause-Analyse &&& KI-gestützte Sicherheitseinblicke und predictive Risikotrends &&& Werkzeug für die Standortüberwachung und Aufgabenverteilung &&& Priorisierter Support &&& Bis zu 20 SDS-Datei-Downloads (plus vollständige Suchfunktionalität) &&& Benutzerlimit: Bis zu 50 Benutzer (einschließlich 10 Admins) &&& Ideal für: Unternehmen und Hochrisikoindustrien, die fortschrittliche Werkzeuge und Support auf höchstem Niveau benötigen. &&& E-Mail- & Live-Chat-Support.",

    nordshieldDescription:
      "Steigen Sie mit strukturierter Sicherheit ein, indem Sie Ihr Team Incidents melden lassen und das Bewusstsein fördern.",
    nordguardianDescription:
      "Verbessern Sie Ihr Sicherheitsmanagement mit anpassbaren Tools, erweitertem SDS-Zugriff und standortübergreifender Abdeckung.",
    nordtitanDescription:
      "Erleben Sie umfassende EHS-Leistung mit Automation, prädiktiven Einblicken und Unternehmens-level Kontrolle.",

    aboutDescription:
      "Von kleinen Unternehmen bis hin zu globalen Konzernen bieten wir flexible, anpassbare Lösungen, die Teams in allen Branchen stärken, mit einer klaren Vision für sicherere, nachhaltigere Arbeitsplätze.",
    aboutTagline:
      "Mit NordSafe EHS wird Sicherheit nicht nur verwaltet, sie wird gemeistert.",
    ourMission: "Unser Auftrag",
    missionDescription:
      "Bei NordSafe EHS glauben wir, dass jeder Arbeiter am Ende jeden Tages sicher und gesund nach Hause zurückkehren sollte. Unser Auftrag ist es, innovative und praktische Sicherheitslösungen zu liefern, die nicht nur Vorschriften einhalten, sondern konsequent höhere Standards für Arbeitsplatzsicherheit in allen Branchen setzen.",
    aboutValues: "Unsere Werte",
    safetyFirst: "Sicherheit zuerst, immer",
    safetyFirstDesc:
      "Jede Handlung, die wir ergreifen, wird von der Verpflichtung geleitet, Leben zu schützen.",
    excellence: "Exzellenz in der Ausführung",
    excellenceDesc:
      "Wir liefern verlässliche, effiziente und zukunftsorientierte Sicherheitslösungen.",
    partnership: "Partnerschaft und Zusammenarbeit",
    partnershipDesc:
      "Wir arbeiten Hand in Hand mit Kunden zusammen, um sicherere, stärkere Arbeitsplätze zu schaffen.",
    improvement: "Kontinuierliche Verbesserung",
    improvementDesc:
      "Wir verfeinern unsere Prozesse kontinuierlich, um uns an die sich entwickelnden Sicherheitsbedürfnisse anzupassen.",
    safetyStandards: "Unsere Sicherheitsstandards",
    safetyStandardsDesc:
      "Bei NordSafe EHS wird unsere Arbeit von international anerkannten Best Practices geleitet und ist mit dem Rahmenwerk des ISO 45001 Occupational Health & Safety Management Systems abgestimmt. Wir setzen proaktives Risikomanagement um, um Vorfälle zu verhindern, bevor sie geschehen, und fördern eine Kultur der Sicherheitsbewusstseins unter allen Beteiligten. Wir stellen sicher, dass unsere Sicherheitsprotokolle die gesetzlichen und branchenüblichen Anforderungen nicht nur erfüllen, sondern übertreffen, und wir überprüfen und verbessern unsere Systeme regelmäßig, um mit neuen Risiken und Technologien Schritt zu halten.",

    // proactiveRisk:
    //   "• Implementierung proaktiven Risikomanagements, um Vorfälle zu verhindern, bevor sie auftreten.",
    // safetyCulture:
    //   "• Förderung einer Kultur des Sicherheitsbewusstseins unter allen Interessengruppen.",
    // protocolsCompliance:
    //   "• Sicherstellung, dass unsere Sicherheitsprotokolle sowohl rechtliche als auch branchenspezifische Anforderungen erfüllen oder übertreffen.",
    // reviewImprove:
    //   "• Regelmäßige Überprüfung und Verbesserung unserer Systeme, um mit neuen Risiken und Technologien Schritt zu halten.",
    whyChooseTitle: "Warum NordSafe EHS wählen",
    empowerWorkforce: "Stärken Sie Ihre Belegschaft",
    empowerDesc:
      "Fördern Sie eine Kultur, in der jeder Mitarbeiter aktiv zu Sicherheit und Compliance beiträgt und die ISO 45001-Anforderungen vereinfacht.",
    boostEfficiency: "Steigern Sie die operative Effizienz",
    boostDesc:
      "Eliminieren Sie Papierkram und verschwendete Zeit, indem Sie manuelle Prozesse durch automatisierte Arbeitsabläufe und zentralisierte Sicherheitsdaten ersetzen.",
    enhanceRisk: "Verbessern Sie das Risikobewusstsein",
    enhanceDesc:
      "Identifizieren Sie potenzielle Gefahren frühzeitig durch proaktive Bewertungen, transparente Berichterstattung und klare Kommunikation von Arbeitsplatzrisiken.",
    stayCompliant: "Bleiben Sie sicher konform",
    stayDesc:
      "Führen Sie auditbereite Aufzeichnungen, während Sie Ihre Organisation mit sich entwickelnden Standards und regulatorischen Sicherheitsverpflichtungen in Einklang halten.",
    faqTitle: "Häufig gestellte Fragen",
    faqDescription:
      "Erhalten Sie Antworten auf die häufigsten Fragen zu NordSafe EHS",
    faq1Question: "Wie erhalte ich Zugang zu NordSafe EHS und beginne schnell?",
    faq1Answer:
      "Wir bieten klare Onboarding-Schritte und kontinuierlichen Support, um einen reibungslosen und sicheren Übergang zur Plattform zu gewährleisten. Unser Team wird Sie durch den Einrichtungsprozess führen und Schulungen anbieten, um Ihr Team schnell zum Laufen zu bringen.",
    faq2Question: "Ist NordSafe EHS mit allen Geräten und Browsern kompatibel?",
    faq2Answer:
      "Ja! NordSafes responsives Design garantiert nahtlosen Zugriff, egal ob Sie an einem Desktop, Tablet oder Smartphone sind. Unsere Plattform funktioniert auf allen modernen Browsern und Betriebssystemen.",
    faq3Question:
      "Wie kann NordSafe EHS meiner Organisation dabei helfen, audit-bereit zu bleiben?",
    faq3Answer:
      "NordSafe EHS organisiert alle Sicherheitsdokumentationen, Schulungsunterlagen und Vorfallsberichte in einem zentralisierten, durchsuchbaren System. Dies macht inspection unkompliziert und stressfrei und stellt sicher, dass Sie immer die für die Compliance erforderliche Dokumentation haben.",
    faq4Question: "Können alle Mitarbeiter Sicherheitsprobleme melden?",
    faq4Answer:
      "Absolut. NordSafe EHS ermöglicht es jedem Mitarbeiter, zur Arbeitsplatzsicherheit beizutragen, indem er Gefahren und Vorfälle mit nur wenigen Klicks meldet. Unsere benutzerfreundliche Oberfläche macht es für jeden einfach, Berichte einzureichen und an der Sicherheitskultur teilzunehmen.",
    faq5Question:
      "Welche Sicherheitsstandards befolgt NordSafe EHS zum Schutz meiner Daten?",
    faq5Answer:
      "Wir implementieren robuste Verschlüsselung und strenge Data-Governance-Richtlinien (DSGVO-konform), um Ihre Informationen bei jedem Schritt zu schützen. Ihre Daten werden sicher gespeichert und der Zugriff wird streng mit rollenbasierten Berechtigungen kontrolliert.",
    footerDescription:
      "Stärkt Organisationen mit innovativen EHS-Lösungen zur Vorbeugung von Vorfällen, Gewährleistung der Compliance und Schutz dessen, was am wichtigsten ist.",
    allRightsReserved: "Alle Rechte vorbehalten.",
    cookieSettings: "Cookie-Einstellungen",

    // Core System Capabilities
    coreCapabilitiesTitle: "Kernfunktionen des Systems",
    capability1: "Vorfalls- und Abweichungsmanagement",
    capability2: "Risikobewertung und Matrix-Engine",
    capability3: "SDB-Verwaltung und kontrollierter Zugriff",
    capability4: "Standortüberwachung und digitale Protokolle",
    capability5: "Untersuchung und Ursachenanalyse",
    capability6: "Analytik und prädiktive Risikoeinblicke",

    // Pilot Access
    pilotAccessTitle: "Strukturierter Pilotzugang",
    pilotAccessDescription: "Ausgewählte Organisationen erhalten 30-tägigen operativen Zugang zur Evaluierung von NordSafe EHS in ihrer realen Umgebung.",
    pilotAccessDuring: "Während dieser Zeit:",
    pilotAccessFeature1: "Vollständige Funktionsaktivierung",
    pilotAccessFeature2: "Geführtes Onboarding",
    pilotAccessFeature3: "Systemleistungsüberprüfung",
    pilotAccessFeature4: "Individueller Bereitstellungsvorschlag",
    applyForAccess: "Zugang beantragen",
    requestDemo: "Demo anfordern",
    quickLinks: "Schnellzugriffe",
    support: "Support",
    documentation: "Systemanweisungen",
    helpCenter: "Hilfe-Center",
    contactSupport: "Support kontaktieren",
    privacyPolicy: "Datenschutzrichtlinie",
    buildingSafer: "Where Innovation Meets ",
    buildingSafer_2: "Sustainability",

    contactUs: "Kontaktieren Sie uns",
    contactDescription:
      "Bereit, die Sicherheit Ihres Arbeitsplatzes zu transformieren? Nehmen Sie Kontakt mit unserem Team auf, um mehr darüber zu erfahren, wie NordSafe Ihrer Organisation helfen kann.",
    getStartedToday: "Noch heute loslegen",
    yourName: "Ihr Name",
    yourEmail: "Ihre E-Mail",
    subject: "Betreff",
    yourMessage: "Ihre Nachricht",
    optional: "optional",
    enterFullName: "Geben Sie Ihren vollständigen Namen ein",
    enterEmailAddress: "Geben Sie Ihre E-Mail-Adresse ein",
    whatCanWeHelp: "Wobei können wir Ihnen helfen?",
    tellUsMore:
      "Erzählen Sie uns mehr über Ihre Sicherheitsmanagement-Bedürfnisse...",
    sendMessage: "Nachricht senden",
    messageSent: "Nachricht gesendet!",
    messageDescription:
      "Wir melden uns so schnell wie möglich bei Ihnen zurück.",
    packagesPlans: "Pakete & Pläne",
    choosePlan:
      "Wählen Sie den perfekten Plan für die Sicherheitsmanagement-Bedürfnisse Ihrer Organisation",
    mostPopular: "Beliebteste",
    pricingGetStarted: "Ins System einloggen",
    month: "/Monat",

    // Plan Names
    starterPlan: "Starter",
    professionalPlan: "Professional",
    enterprisePlan: "Enterprise",

    // Plan Descriptions
    starterDesc:
      "Beginnen Sie mit strukturierter Sicherheit, indem Sie Ihrem Team ermöglichen, Vorfälle zu melden und das Bewusstsein zu fördern.",
    professionalDesc:
      "Verbessern Sie Ihr Sicherheitsmanagement mit anpassbaren Tools, erweiterten SDS-Zugang und Multi-Site-Abdeckung.",
    enterpriseDesc:
      "Erleben Sie vollumfassende EHS-Leistung mit Automatisierung, prädiktiven Einblicken und Kontrolle auf Unternehmensebene.",

    // Additional translations needed
    includesEverything: "Beinhaltet alles in NordShield, plus:",
    includesGuardian: "Beinhaltet alles in NordGuardian, plus:",
    idealSmall:
      "Ideal für: Kleine Teams oder Einzelstandort-Betriebe, die einfache, effektive EHS-Grundlagen suchen.",
    idealGrowing:
      "Ideal für: Wachsende Unternehmen, die tiefere Sicherheitsintegration und flexible Team-Tools benötigen.",
    idealEnterprise:
      "Ideal für: Unternehmen und Hochrisikobranchen, die fortschrittliche Tools, Automatisierung und erstklassigen Support erfordern.",
    nordshieldBasic: "NordShield Grundschutz",
    nordguardianAdvanced: "NordGuardian Erweiterter Schutz",
    nordtitanMaximum: "NordTitan Maximale Abdeckung",
    nordshieldBasicDesc:
      "Beginnen Sie mit strukturierter Sicherheit und ermöglichen Sie Ihrem Team, Vorfälle zu melden und dauerhaftes Bewusstsein zu fördern.",
    nordguardianAdvancedDesc:
      "Verbessern Sie das Sicherheitsmanagement mit anpassbaren Tools, erweiterten SDS-Ressourcen und Multi-Site-Deckungsoptionen",
    nordtitanMaximumDesc:
      "Erreichen Sie vollständige EHS-Leistung mit Automatisierung, prädiktiven Einblicken und Kontrollösungen auf Unternehmensebene",
    limitedTimeOfferSentence:
      "🎉 Zeitlich begrenztes Angebot! Erhalten Sie {{percentage}}% Rabatt für die nächsten {{duration}} Tage! Verpassen Sie es nicht! 🚀",
    limitedTime: "Zeitlich begrenztes Angebot! Erhalten Sie ",
    off: " Rabatt für die nächsten ",
    miss: " Tage! Verpassen Sie es nicht!",
    digitalIncidentReporting: "Digitale Vorfall- und Abweichungsmeldung",
    basicSafetyChecklists:
      "Grundlegende Sicherheitschecklisten für den täglichen Gebrauch",
    sdsSearchViewOnly: "SDS-Suche nur (nur Anzeige, keine Datei-Downloads)",
    pdfExportEmail: "PDF-Berichtexport und E-Mail-Benachrichtigungen",
    singleSiteBasicUser:
      "Einzelstandort-Zugang mit grundlegender Benutzerverwaltung",
    userLimit5Admin1:
      "Benutzergrenze: Bis zu 5 Benutzer (einschließlich 1 Admin)",
    customizableRiskAssessments:
      "Anpassbare Risikobewertungen mit Risikomatrix",
    sdsDownloads10Plus:
      "Bis zu 10 SDS-Datei-Downloads (plus vollständige Suchfunktionalität)",
    siteMonitoringTasks: "Standortüberwachungstools und Aufgabenzuweisungen",
    elearning21Modules: "Zugang zu allen 20 EHS-E-Learning-Modulen",
    roleBasedPermissions: "Rollenbasierte Benutzerberechtigungen",
    multiSiteAnalytics: "Multi-Site-Unterstützung und Analyse",
    emailLiveChatSupport: "E-Mail- und Live-Chat-Support",
    userLimit10Admin2:
      "Benutzergrenze: Bis zu 10 Benutzer (einschließlich 2 Admins)",
    incidentInvestigationTools:
      "Vorfalluntersuchungstools mit Grundursachenanalyse",
    aiPoweredInsights:
      "KI-gestützte Sicherheitseinblicke und prädiktive Risikotrends",
    siteMonitoringTaskAssignments:
      "Standortüberwachungstools und Aufgabenzuweisungen",
    prioritySupportAccess: "Prioritäts-Support",
    sdsDownloads20Plus:
      "Bis zu 20 SDS-Datei-Downloads (plus vollständige Suchfunktionalität)",
    userLimit25Admin5:
      "Benutzergrenze: Bis zu 25 Benutzer (einschließlich 5 Admins)",
    resourcesTitle: "Ressourcen und Einblicke",
    resourcesDescription:
      "Bleiben Sie informiert mit den neuesten EHS-Best-Practices, Brancheneinblicken und herunterladbaren Ressourcen, um Ihnen dabei zu helfen, einen sicheren und compliance-konformen Arbeitsplatz zu erhalten.",
    latestInsights: "Neueste Einblicke",
    downloadableResources: "Systemanweisungen",
    readMore: "Weiterlesen",
    downloadNow: "Jetzt herunterladen",
    downloadApp: "Unsere App herunterladen",
    downloadAppDescription:
      "Holen Sie sich die NordSafe EHS Mobile App für sofortigen Zugriff auf Sicherheitsressourcen, Schulungsmaterialien und Compliance-Tools, wo immer Sie arbeiten.",
    mobileAppTitle: "NordSafe EHS Mobile App",
    mobileFeature1:
      "Registrieren Sie Standorteingnäge schnell und sicher durch Scannen eines QR-Codes",
    mobileFeature2: "Echtzeit-Vorfallmeldung",
    mobileFeature3:
      "Suchen und greifen Sie sofort auf den SDS-Stoffkatalog zu über QR-Code-Scannen",
    getItOn: "Erhältlich bei",
    availableAllPlatforms: "Verfügbar auf allen großen Plattformen",
    blogPost1Title:
      "Wesentliche Sicherheitsmanagementsysteme für moderne Arbeitsplätze",
    blogPost1Excerpt:
      "Lernen Sie, wie Sie umfassende Sicherheitsmanagementsysteme implementieren, die Vorfälle reduzieren und die Arbeitsplatzkultur verbessern.",
    blogPost2Title:
      "Risikobewertung Best Practices: Ein vollständiger Leitfaden",
    blogPost2Excerpt:
      "Entdecken Sie bewährte Methoden für die Durchführung gründlicher Risikobewertungen und die Entwicklung effektiver Minderungsstrategien.",
    blogPost3Title:
      "Mitarbeitersicherheitsschulung: Aufbau einer Kultur des Bewusstseins",
    blogPost3Excerpt:
      "Erkunden Sie innovative Ansätze für Sicherheitsschulungen, die Mitarbeiter einbeziehen und dauerhaften Verhaltenswandel schaffen.",
    safetyManagement: "Sicherheitsmanagement",
    training: "Schulung",
    ehsChecklist: "EHS-Compliance-Checkliste",
    ehsChecklistDesc:
      "Vollständige Checkliste, die alle wesentlichen EHS-Compliance-Anforderungen für Ihre Branche abdeckt.",
    sdsSearchGuide: "SDS-Suche in verschiedenen Sprachen und Stoffkatalog",
    sdsSearchGuideDesc:
      "Schritt-für-Schritt-Anleitung zur Suche nach Sicherheitsdatenblättern in mehreren Sprachen und ordnungsgemäßer Speicherung von Stoffen in Ihrem Katalog für einfachen Zugriff und Compliance-Verfolgung.",
    incidentReportGuide: "Vorfallberichtsanleitung",
    incidentReportGuideDesc:
      "Schritt-für-Schritt-Anleitung für ordnungsgemäße Vorfallsdokumentation und Untersuchungsverfahren.",
    downloadablePdf: "Herunterladbare PDF",
    template: "Vorlage",
    guide: "Leitfaden",

    // Get Started / Consultation
    getStartedTitle: "Bereit, Ihr EHS-Programm zu transformieren?",
    getStartedDescription:
      "Vereinbaren Sie eine kostenlose Beratung mit unseren EHS-Experten, um Ihre spezifischen Bedürfnisse zu besprechen und zu erfahren, wie wir Ihnen beim Aufbau eines sichereren, compliance-konformeren Arbeitsplatzes helfen können.",
    bookConsultation: "Buchen Sie Ihre Live-Beratung",
    fullName: "Vollständiger Name",
    company: "Unternehmen",
    enterCompany: "Geben Sie Ihren Firmennamen ein",
    phone: "Telefonnummer",
    enterPhone: "Geben Sie Ihre Telefonnummer ein",
    serviceType: "Service-Typ",
    selectService: "Wählen Sie den Service aus, der Sie interessiert",
    urgency: "Prioritätsstufe",
    selectUrgency: "Wählen Sie die Prioritätsstufe",
    additionalInfo: "Zusätzliche Informationen",
    describeChallenges:
      "Erzählen Sie uns von Ihren aktuellen EHS-Herausforderungen und Zielen",
    requestConsultation: "Kostenlose Beratung anfordern",

    // Service types
    riskAssessment: "Standort-Sicherheitsaudits und Vorfalluntersuchungen",
    safetyTraining: "SDS-Management",
    safetyTrainingDesc:
      "Entwicklung und Wartung aktueller Sicherheitsdatenblätter (SDS) zur Gewährleistung der regulatorischen Compliance. Wir bieten einfachen Zugang zu kritischen Sicherheitsinformationen für schnelle, fundierte Reaktionen während Notfällen.",
    siteEntrancePreTask: "Standortzugang und Vor-Aufgaben-Sicherheit",
    siteEntrancePreTaskDesc:
      "Sicherheitsprüfungen vor dem Zugang und aufgabenspezifische Sicherheitsprotokolle zur Gewährleistung eines sicheren Standortzugangs und Arbeitsvorbereitung",
    lowPriority: "Niedrige Priorität",
    mediumPriority: "Mittlere Priorität",
    highPriority: "Hohe Priorität",
    urgent: "Dringend",

    // Contact & Success
    ourServicesContact: "Unsere Sicherheitsleistungen",
    quickContact: "Schnellkontakt",
    responseTime24h: "24h Antwortzeit",
    responseTimeBusinessHours: "0800 - 1600 Mo - Fr",
    requestSubmitted: "Anfrage erfolgreich übermittelt!",
    requestSubmittedDesc:
      "Vielen Dank für Ihr Interesse an unseren EHS-Services. Unser Team wird Ihre Anfrage prüfen und Sie innerhalb von 24 Stunden kontaktieren, um Ihre kostenlose Beratung zu vereinbaren.",
    submitAnother: "Weitere Anfrage stellen",
    backToHome: "Zurück zur Startseite",
    formError: "Formularfehler",
    fillRequiredFields: "Bitte füllen Sie alle erforderlichen Felder aus",
    consultationRequested: "Beratung angefragt",
    consultationRequestedDesc:
      "Ihre Beratungsanfrage wurde erfolgreich übermittelt. Wir melden uns bald!",

    // Additional missing translations
    email: "E-Mail",
    enterEmail: "Geben Sie Ihre E-Mail-Adresse ein",

    ourServices: "Unsere Dienstleistungen",

    // Payment Methods
    paymentMethodsTitle: "Zahlungsmethoden",
    paymentMethodsDesc:
      "Wir bieten eine Vielzahl sicherer und bequemer Zahlungsoptionen, um Ihr Abonnement-Erlebnis reibungslos und zuverlässig zu gestalten. Sie können Ihr Abonnement abschließen mit:",
    paymentSecurityNote:
      "Alle Transaktionen sind verschlüsselt und werden über vertrauenswürdige Zahlungsanbieter abgewickelt, wodurch Ihre persönlichen und finanziellen Daten jederzeit geschützt bleiben.",

    // Copyrights & Trademarks

    copyrightsTrademarks: "Urheberrechte & Marken",
    copyrightNotice: "© 2025 NordSafe EHS. Alle Rechte vorbehalten.",
    contentProtection:
      "Alle Texte, Designs und Inhalte dieser Website sind Eigentum von NordSafe EHS.",
    trademarkNotice: "Logos und Marken sind Eigentum der jeweiligen Inhaber.",

    ourPartners: "Unsere Partner",

    // Privacy Policy Page
    privacyPolicyTitle: "NordSafe EHS – Datenschutzrichtlinie",
    privacyPolicySubtitle: "Schutz Ihrer persönlichen Daten",
    privacyTab: "Datenschutzrichtlinie",
    cookieTab: "Cookie-Richtlinie",
    eulaTab: "Endbenutzer-Lizenzvereinbarung",
    termsTab: "Allgemeine Geschäftsbedingungen",

    // Privacy Policy Content
    privacyIntroduction: "Einführung",
    privacyIntroText:
      'Diese Datenschutzrichtlinie beschreibt, wie NordSafe EHS ("NordSafe", "wir", "unser" oder "uns") personenbezogene Daten sammelt, verwendet, speichert und schützt, die von Nutzern ("Ihnen") im Zusammenhang mit unseren Diensten und unserer Website bereitgestellt werden.',
    purposeDataCollection: "Zweck der Datensammlung",
    purposeDataText:
      "Wir sammeln und verarbeiten Ihre personenbezogenen Daten, um:",
    purposeList1:
      "Zugang zu unseren Diensten und digitalen Plattform zu gewähren.",
    purposeList2: "Benutzerkonten und Abonnements zu verwalten.",
    purposeList3:
      "Sicherheit und Einhaltung rechtlicher Verpflichtungen zu gewährleisten.",
    purposeList4: "Unsere Dienste, Funktionen und Kommunikation zu verbessern.",
    legalBasis: "Rechtsgrundlage",
    legalBasisText: "Die Verarbeitung Ihrer Daten basiert auf:",
    legalList1: "Ihrer ausdrücklichen Zustimmung, wo erforderlich.",
    legalList2:
      "Vertraglicher Notwendigkeit zur Bereitstellung unserer Dienste.",
    legalList3:
      "Gesetzlichen Verpflichtungen unter anwendbaren Gesetzen (z.B. DSGVO).",
    legalList4:
      "Berechtigten Interessen zur Verbesserung und Sicherung unserer Systeme.",
    dataWeCollect: "Daten, die wir sammeln",
    dataWeCollectText: "Die Daten, die wir sammeln können, umfassen:",
    dataList1: "Kontaktinformationen (Name, E-Mail, Telefonnummer)",
    dataList2: "Login-Anmeldedaten und Nutzungsprotokolle",
    dataList3: "Zahlungs- und Rechnungsinformationen",
    dataList4: "Kommunikationsverlauf mit dem Support",
    dataList5: "Technische Daten wie IP-Adresse, Browsertyp und Cookies",
    useOfData: "Datenverwendung",
    useOfDataText: "Ihre Daten werden verwendet für:",
    useList1: "Kontoerstellung und Servicebereitstellung",
    useList2: "Zahlungsabwicklung",
    useList3: "Systemsicherheit und Leistungsoptimierung",
    useList4: "Kundensupport und Kommunikation",
    useList5: "Einhaltung regulatorischer Anforderungen",
    aiDisclaimer: "Verwendung von Künstlicher Intelligenz (KI)",
    aiDisclaimerText:
      "Als Teil unserer Dienste können wir Tools für künstliche Intelligenz (KI), einschließlich ChatGPT, verwenden, um Sicherheitseinsichten und Berichterstattung zu liefern. KI-generierte Inhalte sind nur unterstützend und ersetzen nicht das Urteil qualifizierter Fachkräfte. Alle Ausgaben müssen von einem Fachmann überprüft und validiert werden, bevor sie verwendet werden.",
    dataRetention: "Datenspeicherung",
    dataRetentionText:
      "Wir bewahren personenbezogene Daten so lange auf, wie es notwendig ist, um die oben beschriebenen Zwecke zu erfüllen oder wie gesetzlich vorgeschrieben. Wenn Ihr Konto gekündigt wird, bewahren wir Ihre Daten bis zu 3 Monate auf, danach werden sie dauerhaft gelöscht, es sei denn, es ist anderweitig gesetzlich vorgeschrieben.",
    withdrawalRights:
      "Bitte beachten Sie, dass Verbraucher bei digitalen Abonnements normalerweise ein gesetzliches 14-tägiges Widerrufsrecht unter dem norwegischen Widerrufsgesetz (Angrerettloven) haben. Wenn Sie den sofortigen Zugang zu unseren Diensten wählen und ausdrücklich auf dieses Recht verzichten, sind Abonnementgebühren nicht erstattungsfähig, sobald der Zugang gewährt wird.",
    dataSharing: "Datenaustausch",
    dataSharingText:
      "Wir verkaufen Ihre personenbezogenen Daten nicht. Wir können Ihre Informationen jedoch teilen mit:",
    sharingList1:
      "Vertrauenswürdigen Drittanbieter-Dienstleistern (z.B. Zahlungsabwickler, Hosting-Dienste)",
    sharingList2: "Rechtsbehörden, falls gesetzlich vorgeschrieben",
    sharingList3: "Partnern nur mit Ihrer ausdrücklichen Zustimmung",
    sharingNote:
      "Alle Dritten sind verpflichtet, die Vertraulichkeit zu wahren und Datenschutzstandards einzuhalten.",
    yourRights: "Ihre Rechte",
    yourRightsText: "Sie haben das Recht:",
    rightsList1: "Auf Ihre Daten zuzugreifen",
    rightsList2: "Korrektur oder Löschung zu beantragen",
    rightsList3: "Die Zustimmung jederzeit zurückzuziehen",
    rightsList4:
      "Beschwerden bei Ihrer örtlichen Datenschutzbehörde einzureichen",
    rightsContact:
      "Für Anfragen wenden Sie sich bitte an: ahmad.alhaffar@nordsafe-ehs.com",
    dataSecurity: "Datensicherheit",
    dataSecurityText:
      "Wir implementieren angemessene technische und organisatorische Maßnahmen zur Sicherung Ihrer personenbezogenen Daten, einschließlich Verschlüsselung, Zugriffskontrolle und Überwachung.",
    crossBorderTransfers: "Grenzüberschreitende Übertragungen",
    crossBorderText:
      "Wir übertragen keine personenbezogenen Daten außerhalb des EWR, es sei denn, angemessene Schutzmaßnahmen sind vorhanden und in Übereinstimmung mit DSGVO-Bestimmungen.",
    policyUpdates: "Richtlinien-Updates",
    policyUpdatesText:
      "Diese Richtlinie kann von Zeit zu Zeit aktualisiert werden. Die neueste Version wird immer auf unserer Website mit dem aktualisierten Datum des Inkrafttretens verfügbar sein.",
    consumerRights:
      "Verbraucherrechte-Hinweis: Nichts in dieser Datenschutzrichtlinie soll Ihre gesetzlichen Verbraucherrechte unter deutschem oder EU-Recht außer Kraft setzen oder beschränken.",
    contactInformation: "Kontaktinformationen",
    contactText:
      "Für Fragen zu dieser Datenschutzrichtlinie wenden Sie sich bitte an:",
    companyName: "NordSafe EHS",
    companyAddress: "Sagbråtan, 2740 Roa, Norwegen",
    companyEmail: "support@nordsafe-ehs.com",
    companyPhone: "(+47) 477 39 298",

    // Cookie Policy Content
    cookieIntroduction: "Einführung",
    cookieIntroText:
      'Diese Cookie-Richtlinie erklärt, wie NordSafe EHS ("wir", "uns" oder "unser") Cookies und ähnliche Technologien verwendet, um Sie zu erkennen, wenn Sie unsere Website unter https://nordsafe-ehs.com besuchen.',
    whatAreCookies: "Was sind Cookies?",
    whatAreCookiesText:
      "Cookies sind kleine Textdateien, die auf Ihrem Gerät platziert werden, um der Website zu helfen, effizient zu funktionieren und Ihr Erlebnis zu personalisieren. Sie können auch für Analyse- und Werbezwecke verwendet werden.",
    typesOfCookies: "Arten von Cookies, die wir verwenden",
    essentialCookies:
      "Wesentliche Cookies: Erforderlich für das ordnungsgemäße Funktionieren der Website.",
    functionalCookies:
      "Funktionale Cookies: Ermöglichen Personalisierung und Präferenzen.",
    analyticsCookies:
      "Analyse-Cookies: Helfen uns, die Website-Nutzung zu verstehen.",
    marketingCookies: "Marketing-Cookies: Liefern relevante Anzeigen.",
    cookieLegalBasis: "Rechtsgrundlage",
    cookieLegalText:
      "Wesentliche Cookies werden basierend auf unserem berechtigten Interesse an der Bereitstellung einer funktionalen Website verwendet. Alle anderen Cookies (funktional, analytisch, Marketing) werden nur mit Ihrer ausdrücklichen Zustimmung verwendet, in Übereinstimmung mit DSGVO und ePrivacy-Richtlinie.",
    controlCookies: "Wie Sie Cookies kontrollieren können",
    controlCookiesText:
      "Sie können Ihre Präferenzen über unseren Cookie-Zustimmungsmanager verwalten und wählen, ob Sie Cookie-Kategorien akzeptieren oder ablehnen möchten. Sie können auch Ihre Browsereinstellungen anpassen, um Cookies zu blockieren oder zu löschen.",
    cookieNote:
      "Bitte beachten Sie: Das Blockieren einiger Cookies kann die Funktionalität der Website einschränken.",
    thirdPartyCookies: "Drittanbieter-Cookies",
    thirdPartyCookiesText:
      "Einige Drittanbieter-Dienste (wie Analyse-Anbieter) können Cookies setzen, wenn Sie mit unserer Website interagieren. Diese Parteien können Daten über Ihre Aktivität auf verschiedenen Websites sammeln.",
    cookieDataCollected: "Gesammelte Daten",
    cookieDataText:
      "Cookies können sammeln: IP-Adresse, Gerätetyp, Browserversion, besuchte Seiten und durchgeführte Aktionen, Referrer-URLs. Wir verwenden Cookies nicht, um Sie direkt zu identifizieren.",
    cookieRetention: "Aufbewahrung",
    cookieRetentionText:
      "Cookies können sitzungsbasiert sein (beim Schließen des Browsers gelöscht) oder persistent (gespeichert bis zum Ablauf oder manuellen Löschen).",
    cookieUpdates: "Updates",
    cookieUpdatesText:
      "Wir können diese Cookie-Richtlinie von Zeit zu Zeit aktualisieren. Überprüfen Sie diese Seite regelmäßig auf Änderungen.",

    // EULA Content
    eulaAgreement: "ZUSTIMMUNG ZU BEDINGUNGEN",
    eulaAgreementText:
      'Diese Endbenutzer-Lizenzvereinbarung ("Vereinbarung") ist eine rechtliche Vereinbarung zwischen Ihnen ("Benutzer", "Sie") und NordSafe EHS ("Unternehmen", "wir", "unser", "uns") bezüglich der Nutzung der NordSafe EHS-Softwareplattform und zugehöriger Dienste (zusammen die "Anwendung").',
    eulaAgreementText2:
      "Durch den Zugriff, das Herunterladen, Installieren oder Verwenden der Anwendung stimmen Sie zu, an die Bedingungen dieser Vereinbarung gebunden zu sein. Wenn Sie diesen Bedingungen nicht zustimmen, installieren oder verwenden Sie die Anwendung nicht.",
    eulaLicense: "LIZENZGEWÄHRUNG",
    eulaLicenseText:
      "Wir gewähren Ihnen eine begrenzte, nicht-exklusive, nicht-übertragbare, widerrufbare Lizenz für den Zugriff auf und die Verwendung der Anwendung ausschließlich für Ihren internen geschäftlichen oder persönlichen Gebrauch, in Übereinstimmung mit dieser Vereinbarung.",
    eulaSubscription: "ABONNEMENT, ZAHLUNGEN UND ERNEUERUNG",
    eulaSubscriptionText:
      "Die Anwendung wird auf Abonnementbasis mit monatlichen oder jährlichen Abrechnungsplänen bereitgestellt.",
    eulaSubscriptionList1: "Alle Abonnements werden im Voraus abgerechnet.",
    eulaSubscriptionList2:
      "Abonnements werden automatisch erneuert, es sei denn, sie werden vor dem nächsten Abrechnungszyklus gekündigt.",
    eulaSubscriptionList3:
      "Sie sind verantwortlich für die Verwaltung Ihres Abonnements über Ihre Kontoeinstellungen.",
    eulaRefunds: "RÜCKERSTATTUNGEN UND DATENSPEICHERUNG",
    eulaRefundsText:
      "Durch den Kauf eines NordSafe EHS-Abonnements stimmen Sie den folgenden Bedingungen zu:",
    monthlySubscriptions: "Monatliche Abonnements:",
    monthlyText:
      "Alle Zahlungen für monatliche Abonnements sind nicht erstattungsfähig, auch wenn sie vor Ende der Abrechnungsperiode gekündigt werden.",
    annualSubscriptions: "Jährliche Abonnements:",
    annualText:
      "Sobald die Zahlung für einen Jahresplan geleistet wurde, kann das Abonnement nicht gekündigt oder erstattet werden. Sie verpflichten sich zur vollen 12-Monats-Periode.",
    withdrawalRightsEula: "Widerrufsrechte und Verzicht:",
    withdrawalEulaText:
      "In Übereinstimmung mit dem norwegischen Widerrufsgesetz (Angrerettloven) haben Verbraucher normalerweise ein 14-tägiges Widerrufsrecht für Online-Dienste. Durch die Wahl des sofortigen Zugangs zu unseren Diensten stimmen Sie ausdrücklich zu, auf dieses Widerrufsrecht zu verzichten. Abonnementgebühren sind daher nicht erstattungsfähig, sobald der Zugang gewährt wird.",
    dataRetentionEula: "Datenspeicherung nach Kündigung:",
    dataRetentionEulaText:
      "Wenn Ihr Abonnement gekündigt oder beendet wird, behält NordSafe EHS Ihre Kontodaten 3 Monate lang. Nach diesem Zeitraum werden Ihre Daten dauerhaft gelöscht, es sei denn, das Abonnement wird reaktiviert.",
    eulaRestrictions: "BESCHRÄNKUNGEN",
    eulaRestrictionsText: "Sie stimmen zu, nicht:",
    restrictionsList1:
      "Die Anwendung zu dekompilieren, rückzuentwickeln oder zu modifizieren.",
    restrictionsList2:
      "Die Anwendung für rechtswidrige oder nicht autorisierte Zwecke zu verwenden.",
    restrictionsList3: "Ihr Konto oder Ihre Lizenz mit Dritten zu teilen.",
    restrictionsList4:
      "Die Anwendung zu kopieren oder zu reproduzieren, außer wie ausdrücklich gestattet.",
    intellectualProperty: "GEISTIGES EIGENTUM",
    intellectualPropertyText:
      "Alle Rechte, Titel und Interessen an der Anwendung, einschließlich ihres Inhalts, Codes, Designs und Markenzeichen, bleiben Eigentum von NordSafe EHS oder seinen Lizenzgebern. Diese Vereinbarung gewährt Ihnen keine Eigentumsrechte an geistigem Eigentum.",
    eulaTermination: "KÜNDIGUNG",
    eulaTerminationText:
      "Wir können Ihren Zugang zur Anwendung jederzeit mit oder ohne Ankündigung wegen Verstößen gegen diese Vereinbarung aussetzen oder beenden. Bei Kündigung müssen Sie die Verwendung der Anwendung einstellen und alle Kopien von Ihren Geräten löschen.",
    disclaimerWarranties: "HAFTUNGSAUSSCHLUSS FÜR GARANTIEN",
    disclaimerWarrantiesText:
      'Die Anwendung wird "wie sie ist" und "wie verfügbar" bereitgestellt. Wir geben keine Garantien bezüglich Zuverlässigkeit, Verfügbarkeit oder Eignung für Ihre Zwecke. Verwendung auf eigenes Risiko.',
    aiDisclaimerEula: "KI-Haftungsausschluss",
    aiDisclaimerEulaText:
      "Bestimmte Funktionen der Anwendung können auf Tools für künstliche Intelligenz (KI), einschließlich ChatGPT, angewiesen sein, um Einblicke oder Empfehlungen zu generieren. Solche Ausgaben werden nur zu Informationszwecken bereitgestellt und müssen von qualifizierten Fachkräften überprüft werden. NordSafe EHS übernimmt keine Haftung für Entscheidungen, die ausschließlich auf KI-generierten Inhalten basieren.",
    limitationLiability: "HAFTUNGSBESCHRÄNKUNG",
    limitationLiabilityText:
      "Im maximal zulässigen Umfang nach geltendem Recht haftet NordSafe EHS nicht für indirekte, zufällige, besondere oder Folgeschäden, einschließlich Datenverlust, auch wenn wir über die Möglichkeit informiert wurden.",
    governingLaw: "GELTENDES RECHT UND GERICHTSSTAND",
    governingLawText:
      "Diese Vereinbarung unterliegt norwegischem Recht und wird entsprechend ausgelegt. Etwaige Streitigkeiten werden vor den Gerichten in Oslo beigelegt.",
    consumerRightsEula:
      "Verbraucherrechte-Hinweis: Nichts in dieser Vereinbarung soll Ihre gesetzlichen Verbraucherrechte unter geltendem norwegischen oder EU-Recht außer Kraft setzen oder beschränken.",

    // Terms and Conditions Content
    termsAgreement: "ZUSTIMMUNG ZU UNSEREN RECHTLICHEN BEDINGUNGEN",
    termsAgreementText:
      'Wir sind NordSafe EHS ("Unternehmen", "wir", "uns", "unser"). Wir betreiben die Dienste sowie alle anderen verwandten Produkte und Dienstleistungen, die sich auf diese rechtlichen Bedingungen beziehen oder darauf verlinken (die "Rechtlichen Bedingungen") (zusammen die "Dienste").',
    termsContactText:
      "Sie können uns telefonisch unter (+47) 477 39 298, per E-Mail unter support@nordsafe-ehs.com oder per Post an Sagbråtan, 2740 Roa, Norwegen kontaktieren.",
    termsBindingText:
      'Diese Rechtlichen Bedingungen stellen eine rechtlich bindende Vereinbarung zwischen Ihnen, entweder persönlich oder im Namen einer Einrichtung ("Sie"), und NordSafe EHS dar, betreffend Ihren Zugang zu und die Nutzung der Dienste. Sie stimmen zu, dass Sie durch den Zugang zu den Diensten diese Rechtlichen Bedingungen gelesen, verstanden und zugestimmt haben, an alle diese Rechtlichen Bedingungen gebunden zu sein. WENN SIE NICHT ALLEN DIESEN RECHTLICHEN BEDINGUNGEN ZUSTIMMEN, DANN IST ES IHNEN AUSDRÜCKLICH UNTERSAGT, DIE DIENSTE ZU NUTZEN, UND SIE MÜSSEN DIE NUTZUNG SOFORT EINSTELLEN.',
    termsChangesText:
      'Wir behalten uns das Recht vor, nach eigenem Ermessen jederzeit und aus beliebigem Grund Änderungen oder Modifikationen an diesen Rechtlichen Bedingungen vorzunehmen. Wir werden Sie über alle Änderungen informieren, indem wir das "Zuletzt aktualisiert"-Datum dieser Rechtlichen Bedingungen aktualisieren, und Sie verzichten auf das Recht, eine spezifische Benachrichtigung über jede solche Änderung zu erhalten. Es liegt in Ihrer Verantwortung, diese Rechtlichen Bedingungen regelmäßig zu überprüfen, um über Updates informiert zu bleiben.',
    ourServicesTerms: "UNSERE DIENSTE",
    ourServicesText:
      "Die bei der Nutzung der Dienste bereitgestellten Informationen sind nicht für die Verbreitung oder Nutzung durch Personen oder Einrichtungen in Rechtsordnungen oder Ländern bestimmt, in denen eine solche Verbreitung oder Nutzung gegen Gesetze oder Vorschriften verstoßen würde oder uns Registrierungsanforderungen in dieser Rechtsordnung oder diesem Land unterwerfen würde.",
    intellectualPropertyRights: "RECHTE AN GEISTIGEM EIGENTUM",
    intellectualPropertyRightsText:
      'Wir sind Eigentümer oder Lizenznehmer aller Rechte an geistigem Eigentum in unseren Diensten, einschließlich aller Quellcodes, Datenbanken, Funktionalitäten, Software, Website-Designs, Audio, Video, Text, Fotografien und Grafiken in den Diensten (zusammen der "Inhalt") sowie die darin enthaltenen Markenzeichen, Dienstleistungsmarken und Logos (die "Marken").',
    userRepresentations: "BENUTZERERKLÄRUNGEN",
    userRepresentationsText:
      "Durch die Nutzung der Dienste erklären und garantieren Sie, dass Sie über die rechtliche Berechtigung verfügen und stimmen zu, diese Rechtlichen Bedingungen einzuhalten.",
    prohibitedActivities: "VERBOTENE AKTIVITÄTEN",
    prohibitedActivitiesText:
      "Sie dürfen die Dienste nicht für andere Zwecke als die, für die wir die Dienste zur Verfügung stellen, nutzen oder darauf zugreifen. Die Dienste dürfen nicht in Verbindung mit kommerziellen Bemühungen verwendet werden, außer denjenigen, die von uns ausdrücklich gebilligt oder genehmigt sind.",
    servicesManagement: "DIENSTVERWALTUNG",
    servicesManagementText:
      "Wir behalten uns das Recht vor, aber nicht die Verpflichtung: (1) die Dienste auf Verstöße gegen diese Rechtlichen Bedingungen zu überwachen; (2) angemessene rechtliche Maßnahmen gegen jeden zu ergreifen, der nach unserem alleinigen Ermessen gegen das Gesetz oder diese Rechtlichen Bedingungen verstößt; (3) alle Dateien und Inhalte, die übermäßig groß sind oder in irgendeiner Weise belastend für unsere Systeme sind, aus den Diensten zu entfernen oder anderweitig zu deaktivieren.",
  },

  da: {
    consultaation_note:
      "Bemærk venligst: konsultationer foregår i øjeblikket på engelsk",
    home: "Hjem",
    services: "Tjenester",
    about: "Om os",
    whyUs: "Hvorfor os",
    pricing: "Priser",
    ourValues: "Vores værdier",
    blogs: "Blogs",
    documents: "Systeminstruktioner",
    privacyPolicyNav: "Privatlivspolitik",

    whatWeOffer: "Professionel sikkerhedsinspektion af arbejdspladsen",
    whatWeOffer_p1: "Vores omfattende stedsinspektionstjenester sikrer, at din arbejdsplads overholder alle miljø-, sundheds- og sikkerhedsregler. Vi udfører grundige inspektioner, der identificerer potentielle farer, vurderer overholdelse af lokale og internationale sikkerhedsstandarder og giver detaljerede anbefalinger til forbedringer.",
    whatWeOffer_p2_1: "Hver inspektion udføres af AMS-professionelle med omfattende erfaring på tværs af flere brancher. Vi anvender avancerede inspektionsteknikker og digitale værktøjer til at dokumentere resultater, så intet bliver overset. Vores stedsinspektioner supplerer vores",
    whatWeOffer_p2_2: "risikovurderingstjenester",
    whatWeOffer_p2_3: "for at give en komplet sikkerhedsvurdering af din arbejdsplads.",

    whatWeOffer_p3_1: "Efter hver inspektion giver vi omfattende rapporter, der inkluderer anbefalinger til kemikaliesikkerhed. For organisationer, der håndterer farlige materialer, anbefaler vi at integrere vores",
    whatWeOffer_p3_2: "SDS administrationsløsninger",
    whatWeOffer_p3_3: "for at opretholde kompatible kemikaliesikkerhedsdokumenter.",


    benefit_title_1 : "Omfattende inspektioner",
    benefit_title_2 : "Detaljerede rapporter",
    benefit_title_3 : "Risikoidentifikation",
    key_benefits_title: "Vigtige fordele",
    benefit_description_1: "Grundig evaluering af arbejdspladsens sikkerhedsstandarder og overholdelse af krav",
    benefit_description_2: "Detaljeret dokumentation af resultater med handlingsrettede anbefalinger",
    benefit_description_3: "Proaktiv opsporing af potentielle farer, før de bliver hændelser",
    sa_cta_title: "Klar til at planlægge din stedsinspektion?",
    sa_cta_description: "Kontakt os i dag for at booke en omfattende sikkerhedsinspektion på stedet og sikre, at din arbejdsplads opfylder alle lovkrav.",
    // ai policy content
    aiPolicyTab: "AI Brugspolitik",
    aiPolicyIntroduction: "AI Brugspolitik",
    aiPolicyIntroText:
      "Dette afsnit beskriver vilkårene for brugen af Kunstig Intelligens (AI)-funktioner integreret i NordSafe EHS-platformen. Ved at aktivere og bruge disse funktioner bekræfter du, at du forstår og accepterer de begrænsninger og betingelser, der er beskrevet nedenfor.",
    aiOverview: "Oversigt over AI-funktionalitet",
    aiOverviewText:
      "NordSafe EHS leverer AI-baserede værktøjer designet til at hjælpe brugere med at forbedre sikkerhedsledelse, miljøpræstation og compliance-rapportering. Disse værktøjer kan generere automatiserede forslag, oversigter eller indsigter ved hjælp af kunstig intelligens-teknologier, herunder ChatGPT.",
    aiPurposeLimitations: "Formål og begrænsninger",
    aiPurposeText:
      "AI-genereret indhold er kun beregnet til støtte og informationsformål. Det erstatter ikke professionel vurdering, certificeret ekspertise eller regulatorisk rådgivning.",
    aiLimitationsText:
      "Brugere skal uafhængigt verificere alle AI-genererede output, før de anvendes i rapporter, beslutninger eller handlinger. NordSafe EHS garanterer ikke nøjagtigheden, fuldstændigheden eller egnetheden af AI-genereret information.",
    aiDisclaimerLiability: "Ansvarsfraskrivelse",
    aiDisclaimerLiabilityText1:
      "AI-funktionen leveres 'som den er' og 'som tilgængelig'.",
    aiDisclaimerLiabilityText2:
      "NordSafe EHS og dets tilknyttede selskaber giver ingen garantier eller erklæringer vedrørende pålideligheden, ydeevnen eller overholdelsen af AI-genererede output.",
    aiDisclaimerLiabilityText3:
      "NordSafe EHS kan ikke holdes ansvarlig for eventuelle fejl, udeladelser, skader eller konsekvenser, der opstår fra brugen af eller tillid til AI-genereret indhold. Alle handlinger og beslutninger truffet på baggrund af AI-output er udelukkende brugerens eget ansvar.",
    aiDataProcessing: "Databehandling og privatliv",
    aiDataProcessingText1:
      "Brug af AI-funktioner kan involvere afsendelse af begrænset brugerleveret tekst til tredjeparts AI-udbydere, såsom OpenAIs ChatGPT, udelukkende med det formål at generere automatiserede svar eller indsigter.",
    aiDataProcessingText2:
      "Ved brug af disse funktioner forbliver brugeren datakontroller for al information, de vælger at indtaste, og NordSafe behandler sådan information kun for at muliggøre AI-funktionaliteten.",
    aiDataProcessingText3:
      "NordSafe EHS garanterer eller sikrer ikke, at databehandling udført af eksterne AI-udbydere overholder alle gældende databeskyttelseslove, da disse udbydere opererer under deres egne uafhængige privatlivs-, sikkerheds- og databehandlingspolitikker, som er uden for NordSafes kontrol.",
    aiDataProcessingText4:
      "NordSafe opbevarer ikke bevidst, genbruger eller deler personoplysninger med henblik på træning af eksterne AI-modeller.",
    aiDataProcessingText5:
      "Brugere opfordres til ikke at indtaste fortrolig, følsom eller proprietær information, når de bruger AI-funktioner.",
    aiUserResponsibility: "Brugeransvar",
    aiUserResponsibilityText:
      "Ved at aktivere og bruge AI-funktionen accepterer brugere at bruge den etisk, ansvarligt og efter eget skøn. Brugere forbliver fuldt ud ansvarlige for at verificere, fortolke og anvende al AI-genereret information. NordSafe EHS er ikke ansvarlig for misbrug, fejltolkning eller tillid til AI-output.",
    aiPolicyUpdates: "Opdateringer af denne politik",
    aiPolicyUpdatesText:
      "NordSafe EHS forbeholder sig retten til at ændre eller opdatere denne AI Brugspolitik til enhver tid for at afspejle teknologiske, juridiske eller operationelle ændringer. Den seneste version vil altid være tilgængelig under 'AI Brugspolitik'-fanen på vores hjemmeside.",
    aiContactText:
      "For spørgsmål om denne AI-funktion eller dens ansvarlige brug, bedes du kontakte os!",

    //language names
    english: "English",
    norwegian: "Norsk",
    german: "Deutsch",
    danish: "Dansk",
    swedish: "Svenska",
    finnish: "Suomi",
    frensh: "français",
    heroTitle: "Din partner i at bygge en",
    saferFuture: "sikrere fremtid",
    heroDescription:
      "Styrker organisationer med innovative EHS-løsninger for at forhindre hændelser, sikre compliance og beskytte det, der betyder mest, og fremmer en kultur hvor sikkerhed er alles ansvar.",
    heroGetStarted: "Kom i gang",
    RegisterButton: "Påbegynd din sikkerhedsrejse",
    scroll: "Rul",
    enterEmail: "indtast din e-mailadresse",
    email: "E-Mail",

    // plans
    nordshieldFeatures:
      " Digital indberetning af hændelser og afvigelser &&& Grundlæggende sikkerhedstjeklister til daglig brug &&& SDS-søgning kun (skrivebeskyttet, ingen filhentninger) &&& PDF-rapporteksport og e-mail-notifikationer &&& Brugergrænse: Op til 10 brugere (inklusive 2 admin) &&& Ideel til: Små hold eller enkeltstående lokationer, der søger enkle og effektive EHS-grundlæggende. &&& E-mail og live chat support.",
    nordguardianFeatures:
      "Indeholder alt i NordShield, plus: &&& Tilpasselige risikovurderinger med risikomatrix. &&& Op til 10 SDS-filhentninger (plus fuld søgefunktionalitet). &&& Værktøjer til lokaleovervågning og opgavefordeling. &&& Adgang til alle 20 EHS e-læringsmoduler. &&& Rollebaserede brugertilladelser. &&& E-mail og live chat support. &&& Brugergrænse: Op til 25 brugere (inklusive 5 administratorer). &&& Ideel til: Voksende virksomheder, der har brug for en dybere sikkerhedsintegration og fleksible holdværktøjer. &&& AI-drevne sikkerhedsindsigter og prædiktive risikotendenser.",
    nordtitanFeatures:
      "Indeholder alt i NordGuardian, plus: &&& Værktøjer til hændelsesefterforskning med rodårsagsanalyse &&& AI-drevne sikkerhedsindsigter og prædiktive risikotendenser &&& Værktøjer til lokaleovervågning og opgavefordeling &&& Prioriteret support &&& Op til 20 SDS-filhentninger (plus fuld søgefunktionalitet) &&& Brugergrænse: Op til 50 brugere (inklusive 10 administratorer) &&& Ideel til: Enterprise og højrisikobrancher, der kræver avancerede værktøjer og topkvalitets support. &&& E-mail og live chat support.",

    nordshieldDescription:
      "Kom i gang med struktureret sikkerhed ved at lade dit team rapportere hændelser og fremme bevidsthed.",
    nordguardianDescription:
      "Opgrader din sikkerhedsledelse med skræddersyede værktøjer, udvidet SDS-adgang og dækning på tværs af lokaliteter.",
    nordtitanDescription:
      "Oplev fuldskala EHS-ydelse med automation, prædiktive indsigter og virksomhedsomspændende kontrol.",

    servicesTitle: "Vores sikkerhedstjenester",
    servicesDescription:
      "Vi leverer sikkerhedsløsninger, der går ud over blot at overholde regler, og som beskytter dine medarbejdere, sikrer dine aktiver og bygger en kultur af sikkerhedsfremmende excellence i hele din organisation. Vores tjenester er designet til at imødekomme dine unikke operationelle behov, samtidig med at de sikrer, at du forbliver foran branchereglerne.",
    siteAuditsTitle: "Sikkerhedsrevisioner og hændelsesundersøgelser",
    siteAuditsDesc:
      "Grundige evaluering på stedet og hændelsesundersøgelser for at identificere farer, vurdere risici og fastslå grundårsager. Hvert engagement inkluderer en prioriteret handlingsplan for øjeblikkelige og langsigtede sikkerhedsforbedringer.",
    sdsManagementTitle: "SDS-håndtering",
    sdsManagementDesc:
      "Udvikling og vedligeholdelse af opdaterede sikkerhedsdatablade (SDS) for at sikre regelmæssig compliance. Vi tilbyder nem adgang til kritiske sikkerhedsoplysninger for hurtige, informerede reaktioner under nødsituationer.",
   
      what_we_offer_title: "Omfattende SDS-håndteringsløsninger",
      what_we_offer_p1: "Vores Safety Data Sheet (SDS) håndteringssystem forenkler kemikaliesikkerhedsefterlevelse. Vi leverer en komplet løsning til opbevaring, organisering og adgang til kritisk sikkerhedsinformation om farlige materialer, der anvendes på din arbejdsplads.",
      what_we_offer_p2: "Med vores platform kan du opretholde et opdateret bibliotek af SDS-dokumenter, sikre overholdelse af GHS- og REACH-forskrifter og give øjeblikkelig adgang til sikkerhedsinformation for dine teammedlemmer, når de har brug for det.",
      what_we_offer_p3_1: "Vores SDS-håndtering integreres problemfrit med ",
      what_we_offer_link_3: "arbejdspladsrisikovurderinger",
      what_we_offer_p3_2: " for at give omfattende kemikaliefarehåndtering.",
      what_we_offer_p4_1: "Vores system sporer automatisk SDS-revisioner, sender advarsler om forældede dokumenter og genererer overholdelsesrapporter, hvilket sparer dig tid og reducerer risikoen for lovovertrædelser. Kombiner dette med regelmæssige ",
      what_we_offer_link_4: "sikkerhedsrevisioner på stedet",
      what_we_offer_p4_2: " for at sikre fuld EHS-overholdelse i hele din organisation.",

      platform_features_title: "Platformsfunktioner",
      sds_mng_title_1: "Centraliseret Database",
      sds_mng_content_1: "Få adgang til alle dine Safety Data Sheets fra én sikker, cloud-baseret platform",
      sds_mng_title_2: "Hurtig Søgning",
      sds_mng_content_2: "Find den eksakte SDS, du har brug for, på få sekunder med kraftfuld søgefunktionalitet",
      sds_mng_title_3: "Overholdelsessporing",
      sds_mng_content_3: "Automatiske opdateringer sikrer, at dit SDS-bibliotek altid er i overensstemmelse med de seneste regler",
      sds_cta_title: "Forenkel dit SDS-management i dag",
      sds_cta_description: "Kom i gang med vores omfattende SDS-managementplatform og sikr, at kemikaliesikkerheden på din arbejdsplads altid er i overensstemmelse.",
      contact_us_button: "Kontakt os",
      view_all_services_button: "Se alle tjenester",
    riskAssessmentTitle: "Sikkerhedstjeklister og risikovurdering",
    riskAssessmentDesc:
      "Skræddersyede daglige sikkerhedstjeklister og dybdegående risikovurderinger tilpasset din virksomhed. Disse værktøjer giver dit team mulighed for proaktivt at identificere farer, reducere risici og forebygge hændelser før de opstår, styrkende sikkerhedskulturen på alle niveauer i din organisation.",
   
      eras_title:"Ekspertrisikovurderingstjenester",
eras_p1:"Vores omfattende risikovurderingstjenester hjælper organisationer med at identificere, evaluere og kontrollere arbejdspladsfarer, før de resulterer i hændelser. Vi følger internationalt anerkendte metoder inklusive ISO 45001 og OHSAS 18001 standarder.",
eras_p2_1:"Vores risikovurderere arbejder tæt sammen med dit team for at forstå dine unikke operationelle udfordringer. Vi udfører detaljerede arbejdspladsinspektioner, analyserer arbejdsprocesser, konsulterer med medarbejdere og gennemgår hændelseshistorik for at opbygge en komplet risikoprofil. Til omfattende facilitetsevaluering bør du overveje at planlægge ",
eras_link_1:"professionelle sikkerhedsinspektioner på stedet",
eras_p2_2:"sammen med din risikovurdering.",
eras_p3_1:"Resultatet er en detaljeret risikovurderingsrapport, der prioriterer farer baseret på alvorlighed og sandsynlighed, og giver praktiske, omkostningseffektive anbefalinger til risikoreducering. Organisationer, der arbejder med farlige kemikalier, bør også implementere vores ",
eras_link_2:"SDS-håndteringssystem",
eras_p3_2:"for at sikre fuldstændig kemikaliesikkerhedsoverholdelse. Vi tilbyder også løbende support for at hjælpe med implementering af kontrolforanstaltninger og overvåge deres effektivitet.",
ra_process_title: "Vores risikovurderingsproces",
ra_title_1: "Fareidentifikation",
ra_content_1: "Systematisk identifikation af arbejdspladsfarer på tværs af alle operationelle områder",
ra_title_2: "Risikoanalyse",
ra_content_2: "Kvantitativ og kvalitativ vurdering af identificerede risici og deres potentielle virkning",
ra_title_3: "Kontrolforanstaltninger",
ra_content_3: "Udvikling af effektive strategier til at eliminere eller minimere arbejdspladsrisici",
ra_cta_title: "Beskyt din arbejdsplads med ekspertrisikovurdering",
ra_cta_description: "Planlæg en konsultation med vores risikovurderingsspecialister for effektivt at identificere og mindske arbejdspladsfarer.",
schedule_consultation_button: "Planlæg konsultation",
      aboutTitle: "Om NordSafe EHS",
    aboutQuote:
      "At NordSafe EHS, vi anser sikkerhed ikke kun for et lovkrav, det er en kultur, der bør være indlejret på enhver arbejdsplads. Vi leverer et smart, alt-i-ett system til styring af miljømæssige, sundheds- og sikkerhedsprocesser, som kombinerer avancerede digitale værktøjer, opmærksomhedsvideoer og realtidsrapportering for at hjælpe virksomheder med at forhindre hændelser, før de sker, og sikre overholdelse af internationale standarder.",
    aboutDescription:
      "Fra små virksomheder til globale koncerner leverer vi fleksible, tilpassede løsninger, der styrker teams på tværs af alle brancher, med en klar vision om sikrere, mere bæredygtige arbejdspladser.",
    aboutTagline:
      "Med NordSafe EHS bliver sikkerhed ikke bare håndteret, det bliver mestret.",
    ourMission: "Vores mission",
    missionDescription:
      "Hos NordSafe EHS tror vi, at enhver arbejder skal vende hjem sikkert og sundt i slutningen af hver dag. Vores mission er at levere innovative og praktiske sikkerhedsløsninger, der ikke kun overholder regler, men konsekvent sætter højere standarder for arbejdspladssikkerhed på tværs af brancher.",
    aboutValues: "Vores værdier",
    safetyFirst: "Sikkerhed først, altid",
    safetyFirstDesc:
      "Enhver handling, vi tager, er guidet af forpligtelsen til at beskytte liv.",
    excellence: "Ekspertise i udførelse",
    excellenceDesc:
      "Vi leverer pålidelige, effektive og fremadtænkende sikkerhedsløsninger.",
    partnership: "Partnerskab og samarbejde",
    partnershipDesc:
      "Vi arbejder hånd i hånd med kunder for at skabe sikrere, stærkere arbejdspladser.",
    improvement: "Kontinuerlig forbedring",
    improvementDesc:
      "Vi forfiner konstant vores processer for at tilpasse os udviklende sikkerhedsbehov.",
    safetyStandards: "Vores sikkerhedsstandarder",
    safetyStandardsDesc:
      "På NordSafe EHS er vores arbejde vejledt af internationalt anerkendte bedste praksis og i overensstemmelse med ISO 45001-rammen for ledelse af arbejdsmiljø og sikkerhed. Vi implementerer proaktiv risikostyring for at forebygge hændelser, før de sker, og fremmer en kultur for sikkerhedsbevidsthed blandt alle interessenter. Vi sikrer, at vores sikkerhedsprotokoller opfylder eller overstiger både lovmæssige og branchemæssige krav, og vi gennemgår og forbedrer regelmæssigt vores systemer for at holde trit med nye risici og teknologier.",

    // proactiveRisk:
    //   "• Implementer proaktiv risikostyring for at forhindre hændelser, før de sker.",
    // safetyCulture:
    //   "• Fremme en kultur af sikkerhedsbevidsthed blandt alle interessenter.",
    // protocolsCompliance:
    //   "• Sikre, at vores sikkerhedsprotokoller opfylder eller overgår både juridiske og branchekrav.",
    // reviewImprove:
    //   "• Regelmæssigt gennemgå og forbedre vores systemer for at følge med nye risici og teknologier.",
    whyChooseTitle: "Hvorfor vælge NordSafe EHS",
    empowerWorkforce: "Styrk din arbejdsstyrke",
    empowerDesc:
      "Fremme en kultur, hvor enhver medarbejder aktivt bidrager til sikkerhed og compliance, hvilket forenkler ISO 45001-kravene.",
    boostEfficiency: "Øg operationel effektivitet",
    boostDesc:
      "Eliminer papirarbejde og spildtid ved at erstatte manuelle processer med automatiserede workflows og centraliserede sikkerhedsdata.",
    enhanceRisk: "Forbedr risikobevidsthed",
    enhanceDesc:
      "Identificer potentielle farer tidligt gennem proaktive vurderinger, gennemsigtig rapportering og klar kommunikation af arbejdspladsrisici.",
    stayCompliant: "Bliv selvsikkert compliant",
    stayDesc:
      "Oprethold revisionsklare registre, mens du holder din organisation tilpasset udviklende standarder og regulatoriske sikkerhedsforpligtelser.",
    faqTitle: "Ofte stillede spørgsmål",
    faqDescription: "Få svar på de mest almindelige spørgsmål om NordSafe EHS",
    faq1Question:
      "Hvordan får jeg adgang til NordSafe og kommer hurtigt i gang?",
    faq1Answer:
      "Vi leverer klare onboarding-trin og løbende support for at sikre en jævn og selvsikker overgang til platformen. Vores team vil guide dig gennem opsætningsprocessen og give træning for at få dit team hurtigt op at køre.",
    faq2Question: "Er NordSafe EHS kompatibel med alle enheder og browsere?",
    faq2Answer:
      "Ja! NordSafe EHS responsive design garanterer problemfri adgang, uanset om du er på en desktop, tablet eller smartphone. Vores platform virker på tværs af alle moderne browsere og operativsystemer.",
    faq3Question:
      "Hvordan kan NordSafe EHS hjælpe min organisation med at være revisjonsklar?",
    faq3Answer:
      "NordSafe EHS organiserer al sikkerhedsdokumentation, træningsregistre og hændelsesrapporter i et centraliseret, søgbart system. Dette gør revisioner enkle og stressfrie, og sikrer, at du altid har den nødvendige dokumentation for compliance.",
    faq4Question: "Kan alle medarbejdere rapportere sikkerhhedsproblemer?",
    faq4Answer:
      "Absolut. NordSafe EHS giver enhver medarbejder mulighed for at bidrage til arbejdspladsens sikkerhed ved at rapportere farer og hændelser på kun få klik. Vores brugervenlige interface gør det nemt for alle at indsende rapporter og deltage i sikkerhedskulturen.",
    faq5Question:
      "Hvilke sikkerhedsstandarder følger NordSafe EHS for at beskytte mine data?",
    faq5Answer:
      "Vi implementerer robust kryptering og strenge datastyringsregler (GDPR-kompatible) for at beskytte din information på hvert trin. Dine data gemmes sikkert, og adgang kontrolleres strengt med rollebaserede tilladelser.",
    footerDescription:
      "Styrker organisationer med innovative EHS-løsninger for at forhindre hændelser, sikre compliance og beskytte det, der betyder mest.",
    allRightsReserved: "Alle rettigheder forbeholdes.",
    cookieSettings: "Cookie-indstillinger",

    // Core System Capabilities
    coreCapabilitiesTitle: "Systemets kernefunktioner",
    capability1: "Hændelse- og afvigelseshåndtering",
    capability2: "Risikovurdering og matrixmotor",
    capability3: "SDS-håndtering og kontrolleret adgang",
    capability4: "Stedsovervågning og digitale logfiler",
    capability5: "Undersøgelse og rodårsagsanalyse",
    capability6: "Analyse og prædiktiv risikoindsigt",

    // Pilot Access
    pilotAccessTitle: "Struktureret pilotadgang",
    pilotAccessDescription: "Udvalgte organisationer modtager 30-dages operationel adgang til at evaluere NordSafe EHS i deres virkelige miljø.",
    pilotAccessDuring: "I denne periode:",
    pilotAccessFeature1: "Fuld funktionsaktivering",
    pilotAccessFeature2: "Guidet onboarding",
    pilotAccessFeature3: "Systemydeevnegennemgang",
    pilotAccessFeature4: "Tilpasset implementeringsforslag",
    applyForAccess: "Ansøg om adgang",
    requestDemo: "Anmod om demo",
    quickLinks: "Hurtige links",
    support: "Support",
    documentation: "Systeminstrukser",
    helpCenter: "Hjælpecenter",
    contactSupport: "Kontakt support",
    privacyPolicy: "Privatlivspolitik",
    buildingSafer: "Where Innovation Meets ",
    buildingSafer_2: "Sustainability",

    contactUs: "Kontakt os",
    contactDescription:
      "Klar til at transformere din arbejdsplads' sikkerhed? Kom i kontakt med vores team.",
    getStartedToday: "Kom i gang i dag",
    yourName: "Dit navn",
    yourEmail: "Din e-mail",
    subject: "Emne",
    yourMessage: "Din besked",
    optional: "valgfri",
    enterFullName: "Indtast dit fulde navn",
    enterEmailAddress: "Indtast din e-mailadresse",
    whatCanWeHelp: "Hvad kan vi hjælpe dig med?",
    tellUsMore: "Fortæl os mere om dine sikkerhedshåndtering behov...",
    sendMessage: "Send besked",
    messageSent: "Besked sendt!",
    messageDescription: "Vi vender tilbage til dig så hurtigt som muligt.",
    packagesPlans: "Pakker & Planer",
    choosePlan:
      "Vælg den perfekte plan for din organisations sikkerhedshåndtering behov",
    mostPopular: "Mest populær",
    pricingGetStarted: "Log ind i systemet",
    month: "/måned",

    // Plan Names
    starterPlan: "Starter",
    professionalPlan: "Professionel",
    enterprisePlan: "Virksomhed",

    // Plan Descriptions
    starterDesc:
      "Kom i gang med struktureret sikkerhed ved at gøre det muligt for dit team at rapportere hændelser og fremme bevidsthed.",
    professionalDesc:
      "Opgrader din sikkerhedshåndtering med tilpassede værktøjer, udvidet SDS-adgang og multi-site dækning.",
    enterpriseDesc:
      "Oplev fuld-skala EHS ydeevne med automatisering, forudsigelige indsigter og virksomhedsniveau kontrol.",

    // Additional translations needed
    includesEverything: "Inkluderer alt i NordShield, plus:",
    includesGuardian: "Inkluderer alt i NordGuardian, plus:",
    idealSmall:
      "Ideel til: Små teams eller enkelt-lokations operationer der leder efter simple, effektive EHS fundamenter.",
    idealGrowing:
      "Ideel til: Voksende virksomheder der har brug for dybere sikkerhedsintegration og fleksible værktøjer til teams.",
    idealEnterprise:
      "Ideel til: Virksomheder og højrisiko industrier der kræver avancerede værktøjer, automatisering og topklasse support.",
    nordshieldBasic: "NordShield Grundlæggende Beskyttelse",
    nordguardianAdvanced: "NordGuardian Avanceret Beskyttelse",
    nordtitanMaximum: "NordTitan Maksimal Dækning",
    nordshieldBasicDesc:
      "Kom i gang med struktureret sikkerhed, styrk teams til at rapportere hændelser og forbedre varig bevidsthed.",
    nordguardianAdvancedDesc:
      "Opgradér sikkerhedshåndtering med tilpassede værktøjer, udvidede SDS-ressourcer og multi-site dækningsmuligheder",
    nordtitanMaximumDesc:
      "Opnå fuld-skala EHS-ydeevne med automation, prædiktive indsigter og virksomhedsniveau kontrolløsninger",
    limitedTimeOfferSentence:
      "🎉 Tidsbegrænset tilbud! Få hele {{percentage}}% rabat de næste {{duration}} dage! Gå ikke glip af det! 🚀",
    limitedTime: "Tidsbegrænset tilbud! Få hele ",
    off: " rabat de næste ",
    miss: " dage! Gå ikke glip af det!",

    // Payment Methods
    paymentMethodsTitle: "Betalingsmetoder",
    paymentMethodsDesc:
      "Vi tilbyder en række sikre og praktiske betalingsmuligheder for at gøre din abonnementsoplevelse smidig og pålidelig. Du kan gennemføre dit abonnement ved at bruge:",
    paymentSecurityNote:
      "Alle transaktioner er krypteret og behandlet gennem betroede betalingsudbydere, hvilket sikrer, at dine personlige og økonomiske data forbliver beskyttet til enhver tid.",

    // Copyrights & Trademarks

    copyrightsTrademarks: "Ophavsret & Varemærker",
    copyrightNotice: "© 2025 NordSafe EHS. Alle rettigheder forbeholdes.",
    contentProtection:
      "Al tekst, design og indhold på denne hjemmeside er NordSafe EHS's ejendom.",
    trademarkNotice: "Logoer og varemærker er deres respektive ejeres ejendom.",

    ourPartners: "Vores partnere",

    downloadApp: "Download vores app",
    downloadAppDescription:
      "Få NordSafe EHS mobilapp for øjeblikkelig adgang til sikkerhedsressourcer, træningsmateriale og compliance-værktøjer uanset hvor du arbejder.",
    mobileAppTitle: "NordSafe EHS Mobilapp",
    mobileFeature1:
      "Registrer site-indgange hurtigt og sikkert ved at scanne en QR-kode",
    mobileFeature2: "Realtids hændelsesrapportering",
    mobileFeature3:
      "Søg og få adgang til SDS-stoffkataloget øjeblikkeligt via QR-kode scanning",
    getItOn: "Få den på",
    availableAllPlatforms: "Tilgængelig på alle større platforme",

    // Complete feature lists for pricing plans
    digitalIncidentReporting: "Digital hændelse- og afvigelsesrapportering",
    basicSafetyChecklists: "Grundlæggende sikkerhedstjeklister til daglig brug",
    sdsSearchViewOnly: "SDS-søgning kun (kun visning, ingen fildownloads)",
    pdfExportEmail: "PDF-rapporteksport og e-mail-notifikationer",
    singleSiteBasicUser: "Enkelt-site adgang med grundlæggende brugerstyring",
    userLimit5Admin1: "Brugergrænse: Op til 5 brugere (inkl. 1 admin)",
    customizableRiskAssessments:
      "Tilpassede risikovurderinger med risikomatrix",
    sdsDownloads10Plus:
      "Op til 10 SDS-fildownloads (plus fuld søgefunktionalitet)",
    siteMonitoringTasks: "Site monitoring værktøjer og opgavetildelinger",
    elearning21Modules: "Adgang til alle 20 EHS e-læringsmoduler",
    roleBasedPermissions: "Rolle-baserede brugertilladelser",
    multiSiteAnalytics: "Multi-site support og analyser",
    emailLiveChatSupport: "E-mail og live chat support",
    userLimit10Admin2: "Brugergrænse: Op til 10 brugere (inkl. 2 admins)",
    incidentInvestigationTools:
      "Hændelsesundersøgelsesværktøjer med årsagsanalyse",
    aiPoweredInsights:
      "AI-drevne sikkerhedsindsigter og forudsigelige risikotendenser",
    siteMonitoringTaskAssignments:
      "Site monitoring værktøjer og opgavetildelinger",
    prioritySupportAccess: "Prioritetssupport",
    sdsDownloads20Plus:
      "Op til 20 SDS-fildownloads (plus fuld søgefunktionalitet)",
    userLimit25Admin5: "Brugergrænse: Op til 25 brugere (inkl. 5 admins)",
    resourcesTitle: "Ressourcer og indsigter",
    resourcesDescription:
      "Hold dig informeret med de seneste EHS bedste praksis, brancheindsigter og downloadbare ressourcer.",
    latestInsights: "Seneste indsigter",
    downloadableResources: "Systeminstrukser",
    readMore: "Læs mere",
    downloadNow: "Download nu",
    blogPost1Title:
      "Væsentlige sikkerhedsstyringssystemer for moderne arbejdspladser",
    blogPost1Excerpt:
      "Lær hvordan man implementerer omfattende sikkerhedsstyringssystemer, der reducerer hændelser og forbedrer arbejdspladskultur.",
    blogPost2Title: "Risikovurdering bedste praksis: En komplet guide",
    blogPost2Excerpt:
      "Opdag beviste metoder til at udføre grundige risikovurderinger og udvikle effektive afbødningsstrategier.",
    blogPost3Title:
      "Medarbejdersikkerhedstræning: Opbygning af en kultur af bevidsthed",
    blogPost3Excerpt:
      "Udforsk innovative tilgange til sikkerhedstræning, der engagerer medarbejdere og skaber varig adfærdsændring.",
    safetyManagement: "Sikkerhedsledelse",
    training: "Træning",
    ehsChecklist: "EHS compliance tjekliste",
    ehsChecklistDesc:
      "Komplet tjekliste, der dækker alle væsentlige EHS compliance-krav for din branche.",
    sdsSearchGuide: "SDS-søgning på forskellige sprog og substansskatalog",
    sdsSearchGuideDesc:
      "Trin-for-trin guide til søgning efter sikkerhedsdatablade på flere sprog og korrekt lagring af stoffer.",
    incidentReportGuide: "Hændelsesrapportguide",
    incidentReportGuideDesc:
      "Trin-for-trin guide til korrekt hændelsesdokumentation og undersøgelsesprocedurer.",
    downloadablePdf: "Downloadbar PDF",
    template: "Skabelon",
    guide: "Guide",

    // Blog page specific translations (missing from current Danish)
    blogsPageTitle: "EHS Videnscenter",
    blogsPageDescription:
      "Hold dig informeret med de seneste indsigter, bedste praksis og branchetendenser inden for miljø-, sundheds- og sikkerhedsledelse.",
    searchArticles: "Søg artikler...",
    allCategories: "Alle kategorier",
    noArticlesFound: "Ingen artikler fundet",
    tryAdjusting: "Prøv at justere dine søgetermer eller valgte kategori.",
    loadMoreArticles: "Indlæs flere artikler",
    minRead: "min læsning",
    by: "af",
    getStartedTitle: "Klar til at transformere dit EHS-program?",
    getStartedDescription:
      "Planlæg en gratis konsultation med vores EHS-eksperter for at diskutere dine specifikke behov og opdage, hvordan vi kan hjælpe dig med at bygge en sikrere, mere kompatibel arbejdsplads.",
    bookConsultation: "Book din live konsultation",
    fullName: "Fulde navn",
    company: "Virksomhed",
    enterCompany: "Indtast dit virksomhedsnavn",
    phone: "Telefonnummer",
    enterPhone: "Indtast dit telefonnummer",
    serviceType: "Servicetype",
    selectService: "Vælg den service, du er interesseret i",
    urgency: "Prioritetsniveau",
    selectUrgency: "Vælg prioritet",
    additionalInfo: "Yderligere information",
    describeChallenges: "Fortæl os om dine nuværende EHS-udfordringer og mål",
    requestConsultation: "Anmod om gratis konsultation",
    riskAssessment: "Site-sikkerhedsrevisioner og hændelsesundersøgelser",
    safetyTraining: "SDS-håndtering",
    safetyTrainingDesc:
      "Udvikling og vedligeholdelse af opdaterede sikkerhedsdatablade (SDS) for at sikre regulatorisk compliance. Vi tilbyder nem adgang til kritiske sikkerhedsoplysninger for hurtige, informerede reaktioner under nødsituationer.",
    siteEntrancePreTask: "Site-indgang og før-opgave sikkerhed",
    siteEntrancePreTaskDesc:
      "Før-indgang sikkerhedstjek og opgave-specifikke sikkerhedsprotokoller for at sikre sikker site-adgang og arbejdsforberedelse",
    lowPriority: "Lav prioritet",
    mediumPriority: "Mellem prioritet",
    highPriority: "Høj prioritet",
    urgent: "Hastende",
    ourServicesContact: "Vores sikkerhhedstjenester",
    quickContact: "Hurtig kontakt",
    responseTime24h: "24t responstid",
    responseTimeBusinessHours: "0800 - 1600 man - fre",
    requestSubmitted: "Anmodning indsendt med succes!",
    requestSubmittedDesc:
      "Tak for din interesse i vores EHS-tjenester. Vores team vil gennemgå din anmodning og kontakte dig inden for 24 timer for at planlægge din gratis konsultation.",
    submitAnother: "Indsend en anden anmodning",
    backToHome: "Tilbage til hjem",
    formError: "Formularfejl",
    fillRequiredFields: "Udfyld venligst alle påkrævede felter",
    consultationRequested: "Konsultation anmodet",
    consultationRequestedDesc:
      "Din konsultationsanmodning er blevet indsendt med succes. Vi kontakter dig snart!",

    // Privacy Policy Page
    privacyPolicyTitle: "NordSafe EHS – Privatlivspolitik",
    privacyPolicySubtitle: "Beskyttelse af dine personlige oplysninger",
    privacyTab: "Privatlivspolitik",
    cookieTab: "Cookie-politik",
    eulaTab: "Slutbrugerlicensaftale",
    termsTab: "Vilkår og betingelser",

    // Privacy Policy Content
    privacyIntroduction: "Introduktion",
    privacyIntroText:
      'Denne privatlivspolitik beskriver, hvordan NordSafe EHS ("NordSafe", "vi", "vores" eller "os") indsamler, bruger, opbevarer og beskytter persondata leveret af brugere ("du") i forbindelse med vores tjenester og hjemmeside.',
    purposeDataCollection: "Formål med dataindsamling",
    purposeDataText: "Vi indsamler og behandler dine persondata for at:",
    purposeList1: "Give adgang til vores tjenester og digitale platform.",
    purposeList2: "Administrere brugerkonti og abonnementer.",
    purposeList3: "Sikre sikkerhed og overholdelse af juridiske forpligtelser.",
    purposeList4: "Forbedre vores tjenester, funktioner og kommunikation.",
    legalBasis: "Juridisk grundlag",
    legalBasisText: "Behandling af dine data er baseret på:",
    legalList1: "Dit eksplicitte samtykke, hvor det kræves.",
    legalList2: "Kontraktuel nødvendighed for at levere vores tjenester.",
    legalList3: "Juridiske forpligtelser under gældende love (f.eks. GDPR).",
    legalList4: "Legitime interesser i at forbedre og sikre vores systemer.",
    dataWeCollect: "Data vi indsamler",
    dataWeCollectText: "De data vi kan indsamle inkluderer:",
    dataList1: "Kontaktoplysninger (navn, email, telefonnummer)",
    dataList2: "Login-legitimationsoplysninger og brugslogger",
    dataList3: "Betalings- og faktureringsoplysninger",
    dataList4: "Kommunikationshistorik med support",
    dataList5: "Tekniske data såsom IP-adresse, browsertype og cookies",
    useOfData: "Brug af data",
    useOfDataText: "Dine data bruges til:",
    useList1: "Kontooprettelse og servicelevering",
    useList2: "Betalingsbehandling",
    useList3: "Systemsikkerhed og ydeevneoptimering",
    useList4: "Kundesupport og kommunikation",
    useList5: "Overholdelse af regulatoriske krav",
    aiDisclaimer: "Brug af Kunstig Intelligens (AI)",
    aiDisclaimerText:
      "Som en del af vores tjenester kan vi bruge kunstig intelligens (AI) værktøjer, herunder ChatGPT, til at levere sikkerhedsindsigt og rapportering. AI-genereret indhold er kun støttende og erstatter ikke vurderingen af kvalificerede fagfolk. Alle output skal gennemgås og valideres af en fagperson før brug.",
    dataRetention: "Dataopbevaring",
    dataRetentionText:
      "Vi opbevarer persondata så længe som nødvendigt for at opfylde de ovenfor beskrevne formål eller som krævet af loven. Hvis din konto annulleres, vil vi opbevare dine data i op til 3 måneder, hvorefter de vil blive permanent slettet, medmindre andet kræves af loven.",
    withdrawalRights:
      "Bemærk venligst, at for digitale abonnementer har forbrugere normalt en lovbestemt 14-dages fortrydelsesret under den norske fortrydelseslov (Angrerettloven). Hvis du vælger øjeblikkelig adgang til vores tjenester og udtrykkeligt giver afkald på denne ret, er abonnementsgebyrer ikke refunderbare, når adgang er givet.",
    dataSharing: "Datadeling",
    dataSharingText:
      "Vi sælger ikke dine persondata. Vi kan dog dele dine oplysninger med:",
    sharingList1:
      "Betroede tredjepartsleverandører (f.eks. betalingsbehandlere, hostingtjenester)",
    sharingList2: "Juridiske myndigheder, hvis krævet af loven",
    sharingList3: "Partnere kun med dit eksplicitte samtykke",
    sharingNote:
      "Alle tredjeparter er forpligtet til at opretholde fortrolighed og overholde databeskyttelsesstandarder.",
    yourRights: "Dine rettigheder",
    yourRightsText: "Du har ret til at:",
    rightsList1: "Få adgang til dine data",
    rightsList2: "Anmode om korrektion eller sletning",
    rightsList3: "Trække samtykke tilbage når som helst",
    rightsList4: "Indgive klager til din lokale databeskyttelsesmyndighed",
    rightsContact:
      "For forespørgsler, kontakt venligst: ahmad.alhaffar@nordsafe-ehs.com",
    dataSecurity: "Datasikkerhed",
    dataSecurityText:
      "Vi implementerer passende tekniske og organisatoriske foranstaltninger for at sikre dine persondata, herunder kryptering, adgangskontrol og overvågning.",
    crossBorderTransfers: "Grænseoverskridende overførsler",
    crossBorderText:
      "Vi overfører ikke persondata uden for EØS, medmindre passende beskyttelsesforanstaltninger er på plads og i overensstemmelse med GDPR-regler.",
    policyUpdates: "Politikopdateringer",
    policyUpdatesText:
      "Denne politik kan opdateres fra tid til anden. Den seneste version vil altid være tilgængelig på vores hjemmeside med den opdaterede ikrafttrædelsesdato.",
    consumerRights:
      "Forbrugerrettigheder: Intet i denne privatlivspolitik skal tilsidesætte eller begrænse dine lovbestemte forbrugerrettigheder under dansk eller EU-lov.",
    contactInformation: "Kontaktoplysninger",
    contactText:
      "For spørgsmål vedrørende denne privatlivspolitik, kontakt venligst:",
    companyName: "NordSafe EHS",
    companyAddress: "Sagbråtan, 2740 Roa, Norge",
    companyEmail: "support@nordsafe-ehs.com",
    companyPhone: "(+47) 477 39 298",

    // Cookie Policy Content
    cookieIntroduction: "Introduktion",
    cookieIntroText:
      'Denne cookie-politik forklarer, hvordan NordSafe EHS ("vi", "os" eller "vores") bruger cookies og lignende teknologier til at genkende dig, når du besøger vores hjemmeside på https://nordsafe-ehs.com.',
    whatAreCookies: "Hvad er cookies?",
    whatAreCookiesText:
      "Cookies er små tekstfiler, der placeres på din enhed for at hjælpe webstedet med at fungere effektivt og personalisere din oplevelse. De kan også bruges til analyse- og reklameformål.",
    typesOfCookies: "Typer af cookies vi bruger",
    essentialCookies:
      "Essentielle cookies: Påkrævet for at webstedet fungerer korrekt.",
    functionalCookies:
      "Funktionelle cookies: Muliggør personalisering og præferencer.",
    analyticsCookies: "Analyse-cookies: Hjælper os med at forstå webstedsbrug.",
    marketingCookies: "Marketing-cookies: Leverer relevante annoncer.",
    cookieLegalBasis: "Juridisk grundlag",
    cookieLegalText:
      "Essentielle cookies bruges baseret på vores legitime interesse i at levere et funktionelt websted. Alle andre cookies (funktionelle, analyse, marketing) bruges kun med dit eksplicitte samtykke i overensstemmelse med GDPR og ePrivacy-direktivet.",
    controlCookies: "Hvordan du kan kontrollere cookies",
    controlCookiesText:
      "Du kan administrere dine præferencer via vores Cookie Consent Manager, vælge at acceptere eller afvise kategorier af cookies. Du kan også justere dine browserindstillinger for at blokere eller slette cookies.",
    cookieNote:
      "Bemærk venligst: blokering af nogle cookies kan begrænse webstedets funktionalitet.",
    thirdPartyCookies: "Tredjepartscookies",
    thirdPartyCookiesText:
      "Nogle tredjepartstjenester (som analyseudbydere) kan sætte cookies, når du interagerer med vores websted. Disse parter kan indsamle data om din aktivitet på tværs af websteder.",
    cookieDataCollected: "Indsamlede data",
    cookieDataText:
      "Cookies kan indsamle: IP-adresse, enhedstype, browserversion, besøgte sider og udførte handlinger, henvisnings-URL'er. Vi bruger ikke cookies til direkte at identificere dig.",
    cookieRetention: "Opbevaring",
    cookieRetentionText:
      "Cookies kan være sessionsbaserede (slettet når browseren lukkes) eller vedvarende (gemt indtil udløb eller manuel sletning).",
    cookieUpdates: "Opdateringer",
    cookieUpdatesText:
      "Vi kan opdatere denne cookie-politik fra tid til anden. Tjek denne side regelmæssigt for ændringer.",

    // EULA Content
    eulaAgreement: "AFTALE OM VILKÅR",
    eulaAgreementText:
      'Denne slutbrugerlicensaftale ("Aftale") er en juridisk aftale mellem dig ("Bruger", "du") og NordSafe EHS ("Virksomhed", "vi", "vores", "os") vedrørende brugen af NordSafe EHS softwareplatform og tilhørende tjenester (samlet, "Applikationen").',
    eulaAgreementText2:
      "Ved at få adgang til, downloade, installere eller bruge Applikationen accepterer du at være bundet af vilkårene i denne Aftale. Hvis du ikke accepterer disse vilkår, må du ikke installere eller bruge Applikationen.",
    eulaLicense: "LICENSGIVNING",
    eulaLicenseText:
      "Vi giver dig en begrænset, ikke-eksklusiv, ikke-overførbar, tilbagekaldelig licens til at få adgang til og bruge Applikationen udelukkende til din interne forretnings- eller personlige brug, i overensstemmelse med denne Aftale.",
    eulaSubscription: "ABONNEMENT, BETALINGER OG FORNYELSE",
    eulaSubscriptionText:
      "Applikationen leveres på abonnementsbasis med månedlige eller årlige faktureringsplaner.",
    eulaSubscriptionList1: "Alle abonnementer faktureres på forhånd.",
    eulaSubscriptionList2:
      "Abonnementer fornyes automatisk, medmindre de annulleres før næste faktureringscyklus.",
    eulaSubscriptionList3:
      "Du er ansvarlig for at administrere dit abonnement gennem dine kontoindstillinger.",
    eulaRefunds: "REFUSIONER OG DATAOPBEVARING",
    eulaRefundsText:
      "Ved at købe et NordSafe-abonnement accepterer du følgende betingelser:",
    monthlySubscriptions: "Månedlige abonnementer:",
    monthlyText:
      "Alle betalinger for månedlige abonnementer kan ikke refunderes, selv hvis de annulleres før slutningen af faktureringsperioden.",
    annualSubscriptions: "Årlige abonnementer:",
    annualText:
      "Når betaling er foretaget for en årlig plan, kan abonnementet ikke annulleres eller refunderes. Du forpligter dig til den fulde 12-måneders periode.",
    withdrawalRightsEula: "Fortrydelsesrettigheder og afkald:",
    withdrawalEulaText:
      "I overensstemmelse med den norske fortrydelseslov (Angrerettloven) har forbrugere normalt en 14-dages fortrydelsesret for onlinetjenester. Ved at vælge øjeblikkelig adgang til vores tjenester giver du udtrykkeligt samtykke til at give afkald på denne fortrydelsesret. Abonnementsgebyrer kan derfor ikke refunderes, når adgang er givet.",
    dataRetentionEula: "Dataopbevaring efter annullering:",
    dataRetentionEulaText:
      "Hvis dit abonnement annulleres eller udløber, vil NordSafe opbevare dine kontodata i 3 måneder. Efter denne periode vil dine data blive permanent slettet, medmindre abonnementet genaktiveres.",
    eulaRestrictions: "BEGRÆNSNINGER",
    eulaRestrictionsText: "Du accepterer ikke at:",
    restrictionsList1:
      "Dekompilere, reverse-engineere eller modificere Applikationen.",
    restrictionsList2:
      "Bruge Applikationen til ulovlige eller uautoriserede formål.",
    restrictionsList3: "Dele din konto eller licens med nogen tredjepart.",
    restrictionsList4:
      "Kopiere eller reproducere Applikationen undtagen som udtrykkeligt tilladt.",
    intellectualProperty: "INTELLEKTUEL EJENDOM",
    intellectualPropertyText:
      "Alle rettigheder, titel og interesse i Applikationen, herunder dens indhold, kode, design og varemærker, forbliver ejendom af NordSafe EHS eller dets licensgivere. Denne Aftale giver dig ikke ejerskab af nogen intellektuelle ejendomsrettigheder.",
    eulaTermination: "OPSIGELSE",
    eulaTerminationText:
      "Vi kan suspendere eller opsige din adgang til Applikationen til enhver tid, med eller uden varsel, for overtrædelser af denne Aftale. Ved opsigelse skal du stoppe med at bruge Applikationen og slette alle kopier fra dine enheder.",
    disclaimerWarranties: "ANSVARSFRASKRIVELSE FOR GARANTIER",
    disclaimerWarrantiesText:
      'Applikationen leveres "som den er" og "som tilgængelig". Vi giver ingen garantier vedrørende pålidelighed, tilgængelighed eller egnethed til dine formål. Brug på egen risiko.',
    aiDisclaimerEula: "AI-ansvarsfraskrivelse",
    aiDisclaimerEulaText:
      "Visse funktioner i Applikationen kan være afhængige af kunstig intelligens (AI) værktøjer, herunder ChatGPT, til at generere indsigt eller anbefalinger. Sådanne output leveres kun til informationsformål og skal gennemgås af kvalificerede fagfolk. NordSafe EHS accepterer ikke ansvar for beslutninger truffet udelukkende baseret på AI-genereret indhold.",
    limitationLiability: "ANSVARSBEGRÆNSNING",
    limitationLiabilityText:
      "I det maksimale omfang tilladt af loven skal NordSafe ikke være ansvarlig for indirekte, tilfældige, særlige eller følgeskader, herunder datatab, selv hvis vi blev informeret om muligheden.",
    governingLaw: "GÆLDENDE LOV OG JURISDIKTION",
    governingLawText:
      "Denne Aftale skal styres af og fortolkes i overensstemmelse med norsk lov. Eventuelle tvister skal løses i domstolene i Oslo.",
    consumerRightsEula:
      "Forbrugerrettigheder: Intet i denne Aftale skal tilsidesætte eller begrænse dine lovbestemte forbrugerrettigheder under gældende norsk eller EU-lov.",

    // Terms and Conditions Content
    termsAgreement: "AFTALE OM VORES JURIDISKE VILKÅR",
    termsAgreementText:
      'Vi er NordSafe EHS ("Virksomhed", "vi", "os", "vores"). Vi driver Tjenesterne, samt andre relaterede produkter og tjenester, der refererer til eller linker til disse juridiske vilkår ("Juridiske Vilkår") (samlet, "Tjenesterne").',
    termsContactText:
      "Du kan kontakte os på telefon (+47) 477 39 298, e-mail support@nordsafe-ehs.com, eller per post til Sagbråtan, 2740 Roa, Norge.",
    termsBindingText:
      'Disse Juridiske Vilkår udgør en juridisk bindende aftale mellem dig, enten personligt eller på vegne af en enhed ("du"), og NordSafe EHS, vedrørende din adgang til og brug af Tjenesterne. Du accepterer, at ved at få adgang til Tjenesterne har du læst, forstået og accepteret at være bundet af alle disse Juridiske Vilkår. HVIS DU IKKE ACCEPTERER ALLE DISSE JURIDISKE VILKÅR, ER DU UDTRYKKELIGT FORBUDT FRA AT BRUGE TJENESTERNE OG DU SKAL OPHØRE BRUGEN ØJEBLIKKELIGT.',
    termsChangesText:
      'Vi forbeholder os retten, efter eget skøn, til at foretage ændringer eller modifikationer af disse Juridiske Vilkår til enhver tid og af enhver grund. Vi vil advare dig om eventuelle ændringer ved at opdatere "Sidst opdateret"-datoen for disse Juridiske Vilkår, og du giver afkald på retten til at modtage specifik besked om hver sådan ændring. Det er dit ansvar periodisk at gennemgå disse Juridiske Vilkår for at holde dig informeret om opdateringer.',
    ourServicesTerms: "VORES TJENESTER",
    ourServicesText:
      "Informationen leveret ved brug af Tjenesterne er ikke beregnet til distribution til eller brug af nogen person eller enhed i nogen jurisdiktion eller land, hvor sådan distribution eller brug ville være i strid med lov eller regulering eller som ville udsætte os for registreringskrav inden for sådan jurisdiktion eller land.",
    intellectualPropertyRights: "INTELLEKTUELLE EJENDOMSRETTIGHEDER",
    intellectualPropertyRightsText:
      'Vi er ejer eller licenshaver af alle intellektuelle ejendomsrettigheder i vores Tjenester, herunder al kildekode, databaser, funktionalitet, software, webstedsdesign, lyd, video, tekst, fotografier og grafik i Tjenesterne (samlet, "Indholdet"), samt varemærker, servicemærker og logoer indeholdt deri ("Mærkerne").',
    userRepresentations: "BRUGERREPRÆSENTATIONER",
    userRepresentationsText:
      "Ved at bruge Tjenesterne repræsenterer og garanterer du, at du har juridisk kapacitet, og du accepterer at overholde disse Juridiske Vilkår.",
    prohibitedActivities: "FORBUDTE AKTIVITETER",
    prohibitedActivitiesText:
      "Du må ikke få adgang til eller bruge Tjenesterne til andre formål end dem, vi gør Tjenesterne tilgængelige for. Tjenesterne må ikke bruges i forbindelse med kommercielle bestræbelser undtagen dem, der specifikt er godkendt af os.",
    servicesManagement: "TJENESTESTYRING",
    servicesManagementText:
      "Vi forbeholder os retten, men ikke forpligtelsen, til at: (1) overvåge Tjenesterne for overtrædelser af disse Juridiske Vilkår; (2) tage passende juridiske skridt mod enhver, der efter vores eget skøn overtræder loven eller disse Juridiske Vilkår; (3) fjerne fra Tjenesterne eller på anden måde deaktivere alle filer og indhold, der er overdrevne i størrelse eller på nogen måde belastende for vores systemer.",
  },

  sv: {
    consultaation_note:
      "Observera: konsultationer finns för närvarande tillgängliga på engelska",
    home: "Hem",
    services: "Tjänster",
    about: "Om oss",
    whyUs: "Varför oss",
    pricing: "Priser",
    ourValues: "Våra värderingar",
    blogs: "Bloggar",
    documents: "Systeminstruktioner",
    privacyPolicyNav: "Integritetspolicy",


    whatWeOffer: "Professionell säkerhetsinspektion av arbetsplatsen",
    whatWeOffer_p1: "Våra omfattande platsinspektionstjänster säkerställer att din arbetsplats uppfyller alla miljö-, hälsa- och säkerhetsföreskrifter. Vi genomför noggranna inspektioner som identifierar potentiella faror, utvärderar efterlevnaden av lokala och internationella säkerhetsstandarder, och ger detaljerade rekommendationer för förbättringar.",
    whatWeOffer_p2_1: "Varje inspektion utförs av HSE-professionella med omfattande erfarenhet från flera branscher. Vi använder avancerade inspektionstekniker och digitala verktyg för att dokumentera fynd, vilket säkerställer att ingenting förbises. Våra platsinspektioner kompletterar våra",
    whatWeOffer_p2_2: "riskanalystjänster",
    whatWeOffer_p2_3: "för att ge en heltäckande säkerhetsutvärdering av din arbetsplats.",

    whatWeOffer_p3_1: "Efter varje inspektion tillhandahåller vi omfattande rapporter som inkluderar rekommendationer för kemikaliesäkerhet. För organisationer som hanterar farligt material rekommenderar vi att integrera våra",
    whatWeOffer_p3_2: "SDS-hanteringslösningar",
    whatWeOffer_p3_3: "för att upprätthålla föreskriftsenlig dokumentation för kemikaliesäkerhet.",

    benefit_title_1 : "Omfattande inspektioner",
    benefit_title_2 : "Detaljerad rapportering",
    benefit_title_3 : "Riskidentifiering",
    key_benefits_title: "Viktiga fördelar",
    benefit_description_1: "Grundlig utvärdering av arbetsplatsens säkerhetsstandarder och efterlevnadskrav",
    benefit_description_2: "Ingående dokumentation av fynd med handlingsbara rekommendationer",
    benefit_description_3: "Proaktiv upptäckt av potentiella faror innan de blir incidenter",
    sa_cta_title: "Redo att schemalägga din platsinspektion?",
    sa_cta_description: "Kontakta oss idag för att boka en omfattande säkerhetsinspektion på plats och säkerställa att din arbetsplats uppfyller alla lagkrav.",

    // ai policy content
    aiPolicyTab: "AI Användarpolicy",
    aiPolicyIntroduction: "AI Användarpolicy",
    aiPolicyIntroText:
      "Detta avsnitt beskriver villkoren för användning av artificiell intelligens (AI)-funktioner integrerade i NordSafe EHS-plattformen. Genom att aktivera och använda dessa funktioner bekräftar du att du förstår och accepterar de begränsningar och villkor som beskrivs nedan.",
    aiOverview: "Översikt över AI-funktionalitet",
    aiOverviewText:
      "NordSafe EHS tillhandahåller AI-baserade verktyg designade för att hjälpa användare att förbättra säkerhetsledning, miljöprestanda och efterlevnadsrapportering. Dessa verktyg kan generera automatiserade förslag, sammanfattningar eller insikter med hjälp av artificiell intelligens-teknik, inklusive ChatGPT.",
    aiPurposeLimitations: "Syfte och begränsningar",
    aiPurposeText:
      "AI-genererat innehåll är endast avsett för stödjande och informationsändamål. Det ersätter inte professionell bedömning, certifierad expertis eller regelgivande rådgivning.",
    aiLimitationsText:
      "Användare måste oberoende verifiera alla AI-genererade utdata innan de tillämpas i rapporter, beslut eller åtgärder. NordSafe EHS garanterar inte noggrannheten, fullständigheten eller lämpligheten av AI-genererad information.",
    aiDisclaimerLiability: "Ansvarsfriskrivning",
    aiDisclaimerLiabilityText1:
      "AI-funktionen tillhandahålls 'i befintligt skick' och 'som tillgänglig'.",
    aiDisclaimerLiabilityText2:
      "NordSafe EHS och dess dotterbolag lämnar inga garantier eller försäkringar gällande tillförlitligheten, prestandan eller efterlevnaden av AI-genererade utdata.",
    aiDisclaimerLiabilityText3:
      "NordSafe EHS ska inte hållas ansvarig för några fel, utelämnanden, skador eller konsekvenser som uppstår från användningen av, eller förlitan på, AI-genererat innehåll. Alla åtgärder och beslut som fattas baserat på AI-utdata är helt och hållet användarens eget ansvar.",
    aiDataProcessing: "Databehandling och integritet",
    aiDataProcessingText1:
      "Användning av AI-funktioner kan innebära att begränsad användartillhandahållen text skickas till tredjeparts AI-leverantörer, såsom OpenAIs ChatGPT, enbart för att generera automatiserade svar eller insikter.",
    aiDataProcessingText2:
      "Vid användning av dessa funktioner förblir användaren datakontrollant för all information de väljer att mata in, och NordSafe behandlar sådan information endast för att underlätta AI-funktionaliteten.",
    aiDataProcessingText3:
      "NordSafe EHS garanterar eller säkerställer inte att databehandling som utförs av externa AI-leverantörer följer alla tillämpliga dataskyddslagar, eftersom dessa leverantörer arbetar under sina egna oberoende integritets-, säkerhets- och databehandlingspolicyer, som ligger utanför NordSafe:s kontroll.",
    aiDataProcessingText4:
      "NordSafe lagrar inte avsiktligt, återanvänder eller delar personuppgifter för att träna externa AI-modeller.",
    aiDataProcessingText5:
      "Användare uppmanas att inte mata in konfidentiell, känslig eller proprietär information när de använder AI-funktioner.",
    aiUserResponsibility: "Användaransvar",
    aiUserResponsibilityText:
      "Genom att aktivera och använda AI-funktionen samtycker användare till att använda den etiskt, ansvarsfullt och efter eget gottfinnande. Användare förblir helt ansvariga för att verifiera, tolka och tillämpa all AI-genererad information. NordSafe EHS är inte ansvarig för missbruk, feltolkning eller förlitan på AI-utdata.",
    aiPolicyUpdates: "Uppdateringar av denna policy",
    aiPolicyUpdatesText:
      "NordSafe EHS förbehåller sig rätten att ändra eller uppdatera denna AI Användarpolicy när som helst för att återspegla tekniska, juridiska eller operativa förändringar. Den senaste versionen kommer alltid att finnas tillgänglig under 'AI Användarpolicy'-fliken på vår webbplats.",
    aiContactText:
      "För frågor om denna AI-funktion eller dess ansvarsfulla användning, vänligen kontakta oss!",

    // language names
    english: "English",
    norwegian: "Norsk",
    german: "Deutsch",
    danish: "Dansk",
    swedish: "Svenska",
    finnish: "Suomi",
    frensh: "français",
    heroTitle: "Vår partner för en",
    saferFuture: "säker framtid",
    heroDescription:
      "Stärker organisationer med innovativa EHS-lösningar för att förhindra incidenter, säkerställa efterlevnad och skydda det som betyder mest, och främjar en kultur där säkerhet är allas ansvar.",
    heroGetStarted: "Kom igång",
    RegisterButton: "Påbörja din säkerhetsresa",
    scroll: "Rulla",
    servicesTitle: "Våra säkerhetstjänster",
    email: "e-post",
    servicesDescription:
      "Vi erbjuder säkerhetslösningar som går längre än att bara uppfylla regelkrav, skyddar din personal, säkrar dina tillgångar och bygger en kultur av säkerhetsexcellens i hela organisationen. Våra tjänster är utformade för att möta dina unika operativa behov samtidigt som de säkerställer att du håller dig steget före branschregler.",
    siteAuditsTitle: "Säkerhetsrevisioner och incidentutredningar",
    siteAuditsDesc:
      "Grundliga utvärderingar på plats och incidentutredningar för att identifiera faror, bedöma risker och fastställa grundorsaker. Varje uppdrag inkluderar en prioriterad handlingsplan för omedelbara och långsiktiga säkerhetsförbättringar.",
    sdsManagementTitle: "SDS-hantering",
    enterEmail: "ange din e-postadress",
    sdsManagementDesc:
      "Utveckling och underhåll av uppdaterade säkerhetsdatablad (SDS) för att säkerställa regulatorisk efterlevnad. Vi tillhandahåller enkel åtkomst till kritisk säkerhetsinformation för snabba, informerade reaktioner under nödsituationer.",
      what_we_offer_title: "Omfattande SDS-hanteringslösningar",
      what_we_offer_p1: "Vårt Safety Data Sheet (SDS) hanteringssystem förenklar kemikaliesäkerhetsuppfyllelse. Vi levererar en komplett lösning för lagring, organisering och tillgång till kritisk säkerhetsinformation om farliga material som används på din arbetsplats.",
      what_we_offer_p2: "Med vår plattform kan du upprätthålla ett uppdaterat bibliotek med SDS-dokument, säkerställa efterlevnad av GHS- och REACH-föreskrifter och ge omedelbar tillgång till säkerhetsinformation för dina teammedlemmar när de behöver det.",
      what_we_offer_p3_1: "Vår SDS-hantering integreras sömlöst med ",
      what_we_offer_link_3: "arbetsplatsriskanalyser",
      what_we_offer_p3_2: " för att ge omfattande kemikaliehantering.",
      what_we_offer_p4_1: "Vårt system spårar automatiskt SDS-revisioner, skickar varningar om föråldrade dokument och genererar efterlevnadsrapporter, sparar din tid och minskar risken för regelöverträdelser. Kombinera detta med regelbundna ",
      what_we_offer_link_4: "säkerhetsrevisioner på plats",
      what_we_offer_p4_2: " för att säkerställa fullständig EHS-efterlevnad i hela din organisation.",
    
      platform_features_title: "Plattformfunktioner",
      sds_mng_title_1: "Centraliserad databas",
      sds_mng_content_1: "Få tillgång till alla dina Safety Data Sheets från en säker, molnbaserad plattform",
      sds_mng_title_2: "Snabb sökning",
      sds_mng_content_2: "Hitta exakt den SDS du behöver på några sekunder med kraftfull sökfunktionalitet",
      sds_mng_title_3: "Efterlevnadsspårning",
      sds_mng_content_3: "Automatiska uppdateringar säkerställer att ditt SDS-bibliotek alltid följer de senaste föreskrifterna",
      sds_cta_title: "Förenkla din SDS-hantering idag",
      sds_cta_description: "Kom igång med vår omfattande SDS-hanteringsplattform och säkerställ att kemikaliesäkerheten på arbetsplatsen alltid är efterlevnad.",
      contact_us_button: "Kontakta oss",
      view_all_services_button: "Se alla tjänster",
      riskAssessmentTitle: "Säkerhetschecklistor och riskbedömning",
    riskAssessmentDesc:
      "Skräddarsydda dagliga säkerhetschecklistor och djupgående riskbedömningar anpassade till din verksamhet. Dessa verktyg ger ditt team möjlighet att proaktivt identifiera faror, minska risker och förebygga incidenter innan de inträffar, och stärker säkerhetskulturen på alla nivåer i din organisation.",
      eras_title:"Expertriskbedömningstjänster",
      eras_p1:"Våra omfattande riskbedömningstjänster hjälper organisationer att identifiera, utvärdera och kontrollera arbetsplatsfaror innan de resulterar i incidenter. Vi följer internationellt erkända metoder inklusive ISO 45001 och OHSAS 18001 standarder.",
      eras_p2_1:"Våra riskbedömare arbetar nära tillsammans med ditt team för att förstå dina unika operativa utmaningar. Vi genomför detaljerade arbetsplatsinspektioner, analyserar arbetsprocesser, konsulterar med anställda och granskar incidenthistorik för att bygga en komplett riskprofil. För omfattande anläggningsutvärdering bör du överväga att schemalägga ",
      eras_link_1:"professionella säkerhetsinspektioner på plats",
      eras_p2_2:"tillsammans med din riskbedömning.",
      eras_p3_1:"Resultatet är en detaljerad riskbedömningsrapport som prioriterar faror baserat på allvarlighetsgrad och sannolikhet, och ger praktiska, kostnadseffektiva rekommendationer för riskminskning. Organisationer som arbetar med farliga kemikalier bör också implementera vårt ",
      eras_link_2:"SDS-hanteringssystem",
      eras_p3_2:"för att säkerställa fullständig kemikaliesäkerhetsuppfyllelse. Vi erbjuder också löpande stöd för att hjälpa till med implementering av kontrollåtgärder och övervakning av deras effektivitet.",
  
      ra_process_title: "Vår riskbedömningsprocess",
      ra_title_1: "Faridentifiering",
      ra_content_1: "Systematisk identifiering av arbetsplatsfaror över alla operativa områden",
      ra_title_2: "Riskanalys",
      ra_content_2: "Kvantitativ och kvalitativ utvärdering av identifierade risker och deras potentiella påverkan",
      ra_title_3: "Kontrollåtgärder",
      ra_content_3: "Utveckling av effektiva strategier för att eliminera eller minimera arbetsplatsrisker",
      ra_cta_title: "Skydda din arbetsplats med expertriskbedömning",
      ra_cta_description: "Schemalägg en konsultation med våra riskbedömningsspecialister för att effektivt identifiera och minska arbetsplatsfaror.",
      schedule_consultation_button: "Schemalägg konsultation",
      aboutTitle: "Om NordSafe EHS",
    aboutQuote:
      "På NordSafe EHS anser vi att säkerhet inte bara är ett juridiskt krav, det är en kultur som bör vara inbäddad på varje arbetsplats. Vi levererar ett smart, heltäckande system för hantering av miljö-, hälso- och säkerhetsprocesser, som kombinerar avancerade digitala verktyg, medvetandevideor och realtidsrapportering för att hjälpa företag att förhindra incidenter innan de händer och säkerställa efterlevnad av internationella standarder.",
    aboutDescription:
      "Från små företag till globala koncerner tillhandahåller vi flexibla, anpassningsbara lösningar som stärker team inom alla branscher, med en tydlig vision för säkrare, mer hållbara arbetsplatser.",
    aboutTagline:
      "Med NordSafe EHS blir säkerhet inte bara hanterat, det bemästras.",
    ourMission: "Vårt uppdrag",
    missionDescription:
      "På NordSafe EHS tror vi att varje arbetare ska återvända hem säkert och friskt i slutet av varje dag. Vårt uppdrag är att leverera innovativa och praktiska säkerhetslösningar som inte bara följer regler utan konsekvent sätter högre standarder för arbetsplatssäkerhet i alla branscher.",
    aboutValues: "Våra värderingar",
    safetyFirst: "Säkerhet först, alltid",
    //plans
    nordshieldFeatures:
      "Digital rapportering av incidenter och avvikelser &&& Grundläggande säkerhetschecklistor för dagligt bruk &&& Endast SDS-sökning (visning, ingen filhämtning) &&& PDF-rapportexport och e-postaviseringar &&& Användargräns: Upp till 10 användare (inklusive 2 admin) &&& Idealisk för: Små team eller verksamheter på en plats som söker enkla, effektiva EHS-grunder. &&& E-post- och livechattstöd.",
    nordguardianFeatures:
      "Inkluderar allt i NordShield, plus: &&& Anpassbara riskbedömningar med riskmatris &&& Upp till 10 SDS-filnedladdningar (plus full sökfunktionalitet) &&& Verktyg för platsövervakning och uppgiftsfördelning &&& Tillgång till alla 20 EHS e-lärandemoduler &&& Rollbaserade användarbehörigheter &&& E-post- och livechattstöd &&& Användargräns: Upp till 25 användare (inklusive 5 admins) &&& Idealisk för: Växande företag som behöver djupare säkerhetsintegration och flexibla teamverktyg. &&& AI-drivna säkerhetsinsikter och prediktiva risktrender.",
    nordtitanFeatures:
      "Inkluderar allt i NordGuardian, plus: &&& Incidentutredningsverktyg med rotorsaksanalys &&& AI-drivna säkerhetsinsikter och prediktiva risktrender &&& Verktyg för platsövervakning och uppgiftsfördelning &&& Prioriterat stöd &&& Upp till 20 SDS-filnedladdningar (plus full sökfunktionalitet) &&& Användargräns: Upp till 50 användare (inklusive 10 admins) &&& Idealisk för: Företag och riskfyllda branscher som kräver avancerade verktyg och stöd på högsta nivå. &&& E-post- och livechattstöd.",

    nordshieldDescription:
      "Kom igång med strukturerad säkerhet genom att låta ditt team rapportera incidenter och främja medvetenhet.",
    nordguardianDescription:
      "Uppgradera ditt säkerhetshanteringssystem med anpassningsbara verktyg, utökad SDS-åtkomst och flerplatstäckning.",
    nordtitanDescription:
      "Upplev fullskalig EHS-prestanda med automation, prediktiva insikter och företagsomfattande kontroll.",

    safetyFirstDesc:
      "Varje åtgärd vi vidtar styrs av åtagandet att skydda liv.",
    excellence: "Excellens i utförande",
    excellenceDesc:
      "Vi levererar pålitliga, effektiva och framtidsinriktade säkerhetslösningar.",
    partnership: "Partnerskap och samarbete",
    partnershipDesc:
      "Vi arbetar hand i hand med kunder för att skapa säkrare, starkare arbetsplatser.",
    improvement: "Kontinuerlig förbättring",
    improvementDesc:
      "Vi förfinar ständigt våra processer för att anpassa oss till utvecklande säkerhetsbehov.",
    safetyStandards: "Våra säkerhetsstandarder",
    safetyStandardsDesc:
      "På NordSafe EHS styrs vårt arbete av internationellt erkända bästa praxis och är anpassat till ISO 45001-ramverket för arbetsmiljö- och säkerhetsledning. Vi implementerar proaktiv riskhantering för att förhindra incidenter innan de inträffar och främjar en kultur av säkerhetsmedvetenhet bland alla intressenter. Vi säkerställer att våra säkerhetsprotokoll uppfyller eller överträffar både lagstadgade och branschspecifika krav, och vi granskar och förbättrar regelbundet våra system för att hålla jämna steg med nya risker och teknologier.",

    // proactiveRisk:
    //   "• Implementera proaktiv riskhantering för att förhindra incidenter innan de händer.",
    // safetyCulture:
    //   "• Främja en kultur av säkerhetsmedvetenhet bland alla intressenter.",
    // protocolsCompliance:
    //   "• Säkerställa att våra säkerhetsprotokoll uppfyller eller överträffar både juridiska och branschkrav.",
    // reviewImprove:
    //   "• Regelbundet granska och förbättra våra system för att hålla jämna steg med nya risker och teknologier.",
    whyChooseTitle: "Varför välja NordSafe EHS",
    empowerWorkforce: "Stärk din arbetsstyrka",
    empowerDesc:
      "Främja en kultur där varje anställd aktivt bidrar till säkerhet och efterlevnad.",
    boostEfficiency: "Förstärk operationell effektivitet",
    boostDesc:
      "Eliminera pappersarbete och slöseri med tid genom att ersätta manuella processer med automatiserade arbetsflöden och centraliserade säkerhetsdata.",
    enhanceRisk: "Förstärk riskmedvetenhet",
    enhanceDesc:
      "Identifiera potentiella faror tidigt genom proaktiva bedömningar, transparent rapportering och tydlig kommunikation av arbetsplatsrisker.",
    stayCompliant: "Håll er säkert kompatibla",
    stayDesc:
      "Upprätthåll revisionsklara register samtidigt som ni håller er organisation i linje med utvecklande standarder och regulatoriska säkerhetsförpliktelser.",

    // FAQ
    faqTitle: "Vanliga frågor",
    faqDescription: "Få svar på de vanligaste frågorna om NordSafe EHS",
    faq1Question:
      "Hur får jag tillgång till NordSafe EHS och kommer igång snabbt?",
    faq1Answer:
      "Vi tillhandahåller tydliga introduktionssteg och pågående support för att säkerställa en smidig och trygg övergång till plattformen. Vårt team guidar dig genom installationsprocessen och tillhandahåller utbildning för att få ditt team igång snabbt.",
    faq2Question: "Är NordSafe EHS kompatibel med alla enheter och webbläsare?",
    faq2Answer:
      "Ja! NordSafe EHS responsiva design garanterar sömlös åtkomst oavsett om du är på en stationär dator, surfplatta eller smarttelefon. Vår plattform fungerar i alla moderna webbläsare och operativsystem.",
    faq3Question:
      "Hur kan NordSafe EHS hjälpa min organisation att hålla sig revisionsklar?",
    faq3Answer:
      "NordSafe EHS organiserar all säkerhetsdokumentation, utbildningsregister och incidentrapporter i ett centraliserat, sökbart system. Detta gör revisioner enkla och stressfria, och säkerställer att du alltid har den dokumentation som krävs för efterlevnad.",
    faq4Question: "Kan alla anställda rapportera säkerhetsproblem?",
    faq4Answer:
      "Absolut. NordSafe EHS ger varje anställd möjlighet att bidra till arbetsplatsens säkerhet genom att rapportera faror och incidenter med bara några klick. Vårt användarvänliga gränssnitt gör det enkelt för alla att skicka in rapporter och delta i säkerhetskulturen.",
    faq5Question:
      "Vilka säkerhetsstandarder följer NordSafe EHS för att skydda mina data?",
    faq5Answer:
      "Vi implementerar robust kryptering och strikta datastyrningsriktlinjer (GDPR-kompatibla) för att skydda din information i varje steg. Din data lagras säkert och åtkomst kontrolleras strikt med rollbaserade behörigheter.",

    // Footer & Contact
    footerDescription:
      "Stärker organisationer med innovativa EHS-lösningar för att förhindra incidenter, säkerställa efterlevnad och skydda det som betyder mest.",
    allRightsReserved: "Alla rättigheter förbehållna.",
    cookieSettings: "Cookie-inställningar",

    // Core System Capabilities
    coreCapabilitiesTitle: "Systemets kärnfunktioner",
    capability1: "Incident- och avvikelsehantering",
    capability2: "Riskbedömning och matrismotor",
    capability3: "SDS-hantering och kontrollerad åtkomst",
    capability4: "Platsövervakning och digitala loggar",
    capability5: "Utredning och rotorsaksanalys",
    capability6: "Analys och prediktiva riskinsikter",

    // Pilot Access
    pilotAccessTitle: "Strukturerad pilotåtkomst",
    pilotAccessDescription: "Utvalda organisationer får 30-dagars operativ åtkomst för att utvärdera NordSafe EHS i sin verkliga miljö.",
    pilotAccessDuring: "Under denna period:",
    pilotAccessFeature1: "Full funktionsaktivering",
    pilotAccessFeature2: "Guidad onboarding",
    pilotAccessFeature3: "Systemprestanda granskning",
    pilotAccessFeature4: "Anpassat distributionsförslag",
    applyForAccess: "Ansök om åtkomst",
    requestDemo: "Begär en demo",
    quickLinks: "Snabblänkar",
    support: "Support",
    documentation: "Systeminstruktioner",
    helpCenter: "Hjälpcenter",
    contactSupport: "Kontakta support",
    privacyPolicy: "Integritetspolicy",
    buildingSafer: "Where Innovation Meets ",
    buildingSafer_2: "Sustainability",

    contactUs: "Kontakta oss",
    contactDescription:
      "Redo att transformera din arbetsplats säkerhet? Kontakta vårt team för att lära dig mer om hur NordSafe EHS kan hjälpa din organisation.",
    getStartedToday: "Kom igång idag",
    yourName: "Ditt namn",
    yourEmail: "Din e-post",
    subject: "Ämne",
    yourMessage: "Ditt meddelande",
    optional: "valfritt",
    enterFullName: "Ange ditt fullständiga namn",
    enterEmailAddress: "Ange din e-postadress",
    whatCanWeHelp: "Vad kan vi hjälpa dig med?",
    tellUsMore: "Berätta mer om dina säkerhetshanteringsbehov...",
    sendMessage: "Skicka meddelande",
    messageSent: "Meddelande skickat!",
    messageDescription: "Vi hör av oss så snart som möjligt.",

    // Pricing
    packagesPlans: "Paket och planer",
    choosePlan: "Välj den perfekta planen för din organisations säkerhetsbehov",
    mostPopular: "Mest populär",
    pricingGetStarted: "Logga in i systemet",
    month: "/månad",

    // Plan Names
    starterPlan: "Starter",
    professionalPlan: "Professional",
    enterprisePlan: "Enterprise",

    // Plan Descriptions
    starterDesc:
      "Kom igång med strukturerad säkerhet genom att ge ditt team möjlighet att rapportera incidenter och främja medvetenhet.",
    professionalDesc:
      "Uppgradera din säkerhetshantering med anpassningsbara verktyg, utökad SDS-åtkomst och flersitestäckning.",
    enterpriseDesc:
      "Upplev fullskalig EHS-prestanda med automatisering, prediktiva insikter och företagsnivåkontroll.",

    // Additional translations needed
    includesEverything: "Inkluderar allt i NordShield, plus:",
    includesGuardian: "Inkluderar allt i NordGuardian, plus:",
    idealSmall:
      "Idealisk: Små team eller enplatsoperationer som letar efter enkla, effektiva EHS-grunder.",
    idealGrowing:
      "Idealisk: Växande företag som behöver djupare säkerhetsintegration och flexibla teamverktyg.",
    idealEnterprise:
      "Idealisk: Företag och högriskbranscher som kräver avancerade verktyg, automation och förstklassig support.",
    nordshieldBasic: "NordShield Grundläggande skydd",
    nordguardianAdvanced: "NordGuardian Avancerat skydd",
    nordtitanMaximum: "NordTitan Maximalt täckning",
    nordshieldBasicDesc:
      "Kom igång med strukturerad säkerhet, ge team möjlighet att rapportera incidenter och förbättra varaktig medvetenhet.",
    nordguardianAdvancedDesc:
      "Uppgradera säkerhetshanteringen med anpassningsbara verktyg, utökade SDS-resurser och flersitestäckningsalternativ",
    nordtitanMaximumDesc:
      "Uppnå fullskalig EHS-prestanda med automatisering, prediktiva insikter och företagsnivåkontrolllösningar",
    limitedTimeOfferSentence:
      "🎉 Tidsbegränsat erbjudande! Få fantastiska {{percentage}}% rabatt under de nästa {{duration}} dagarna! Missa inte! 🚀",
    limitedTime: "Tidsbegränsat erbjudande! Få fantastiska ",
    off: " rabatt under de nästa ",
    miss: " dagarna! Missa inte!",

    // Payment Methods
    paymentMethodsTitle: "Betalningsmetoder",
    paymentMethodsDesc:
      "Vi erbjuder en mängd säkra och bekväma betalningsalternativ för att göra din prenumerationsupplevelse smidig och pålitlig. Du kan slutföra din prenumeration genom att använda:",
    paymentSecurityNote:
      "Alla transaktioner är krypterade och behandlas genom betrodda betalningsleverantörer, vilket säkerställer att dina personliga och finansiella data förblir skyddade hela tiden.",

    // Copyrights & Trademarks
    copyrightsTrademarks: "Upphovsrätt & Varumärken",
    copyrightNotice: "© 2025 NordSafe EHS. Alla rättigheter förbehållna.",
    contentProtection:
      "All text, design och innehåll på denna webbplats är egendom till NordSafe EHS.",
    trademarkNotice:
      "Logotyper och varumärken är egendom till deras respektive ägare.",

    ourPartners: "Våra partners",

    // Cookie Policy Content
    cookieIntroduction: "Introduktion",
    cookieIntroText:
      'Denna cookie-policy förklarar hur NordSafe EHS ("vi", "oss" eller "vårt") använder cookies och liknande teknologier för att känna igen dig när du besöker vår webbplats på https://nordsafe-ehs.com.',
    whatAreCookies: "Vad är cookies?",
    whatAreCookiesText:
      "Cookies är små textfiler som placeras på din enhet för att hjälpa webbplatsen att fungera effektivt och personalisera din upplevelse. De kan också användas för analys- och reklamändamål.",
    typesOfCookies: "Typer av cookies vi använder",
    essentialCookies:
      "Nödvändiga cookies: Krävs för att webbplatsen ska fungera korrekt.",
    functionalCookies:
      "Funktionella cookies: Möjliggör personalisering och preferenser.",
    analyticsCookies:
      "Analytiska cookies: Hjälper oss att förstå webbplatsanvändning.",
    marketingCookies: "Marknadsförings-cookies: Levererar relevanta annonser.",
    cookieLegalBasis: "Rättslig grund",
    cookieLegalText:
      "Nödvändiga cookies används baserat på vårt berättigade intresse av att tillhandahålla en funktionell webbplats. Alla andra cookies (funktionella, analytiska, marknadsföring) används endast med ditt uttryckliga samtycke, i enlighet med GDPR och ePrivacy-direktivet.",
    controlCookies: "Hur du kan kontrollera cookies",
    controlCookiesText:
      "Du kan hantera dina preferenser via vår Cookie Consent Manager, välja att acceptera eller avvisa kategorier av cookies. Du kan också justera dina webbläsarinställningar för att blockera eller ta bort cookies.",
    cookieNote:
      "Observera: att blockera vissa cookies kan begränsa webbplatsens funktionalitet.",
    thirdPartyCookies: "Tredjepartscookies",
    thirdPartyCookiesText:
      "Vissa tredjepartstjänster (som analysleverantörer) kan ställa in cookies när du interagerar med vår webbplats. Dessa parter kan samla in data om din aktivitet över webbplatser.",
    cookieDataCollected: "Insamlad data",
    cookieDataText:
      "Cookies kan samla in: IP-adress, enhetstyp, webbläsarversion, besökta sidor och utförda åtgärder, referens-URLer. Vi använder inte cookies för att direkt identifiera dig.",
    cookieRetention: "Lagring",
    cookieRetentionText:
      "Cookies kan vara sessionsbaserade (raderade när webbläsaren stängs) eller beständiga (lagrade tills de går ut eller raderas manuellt).",
    cookieUpdates: "Uppdateringar",
    cookieUpdatesText:
      "Vi kan uppdatera denna cookie-policy från tid till annan. Kontrollera den här sidan regelbödligt för ändringar.",

    // Privacy Policy Page
    privacyPolicyTitle: "NordSafe EHS – Integritetspolicy",
    privacyPolicySubtitle: "Skyddar dina personuppgifter",
    privacyTab: "Integritetspolicy",
    cookieTab: "Cookie-policy",
    eulaTab: "Slutanvändarlicens",
    termsTab: "Villkor och bestämmelser",

    // Privacy Policy Content
    privacyIntroduction: "Introduktion",
    privacyIntroText:
      'Denna integritetspolicy beskriver hur NordSafe EHS ("NordSafe", "vi", "vårt" eller "oss") samlar in, använder, lagrar och skyddar personuppgifter som tillhandahålls av användare ("du") i samband med våra tjänster och webbplats.',
    purposeDataCollection: "Syfte med datainsamling",
    purposeDataText: "Vi samlar in och behandlar dina personuppgifter för att:",
    purposeList1: "Ge åtkomst till våra tjänster och digitala plattform.",
    purposeList2: "Hantera användarkonton och prenumerationer.",
    purposeList3:
      "Säkerställa säkerhet och efterlevnad av juridiska förpliktelser.",
    purposeList4: "Förbättra våra tjänster, funktioner och kommunikation.",
    legalBasis: "Juridisk grund",
    legalBasisText: "Behandling av dina data baseras på:",
    legalList1: "Ditt uttryckliga samtycke där det krävs.",
    legalList2:
      "Kontraktuell nödvändighet för att tillhandahålla våra tjänster.",
    legalList3:
      "Juridiska förpliktelser enligt tillämpliga lagar (t.ex. GDPR).",
    legalList4: "Berättigade intressen av att förbättra och säkra våra system.",
    dataWeCollect: "Data vi samlar in",
    dataWeCollectText: "Data vi kan samla in inkluderar:",
    dataList1: "Kontaktinformation (namn, e-post, telefonnummer)",
    dataList2: "Inloggningsuppgifter och användningsloggar",
    dataList3: "Betalnings- och faktureringsinformation",
    dataList4: "Kommunikationshistorik med support",
    dataList5: "Teknisk data som IP-adress, webbläsartyp och cookies",
    useOfData: "Användning av data",
    useOfDataText: "Dina data används för:",
    useList1: "Kontoskapande och tjänsteleverans",
    useList2: "Betalningsbehandling",
    useList3: "Systemsäkerhet och prestandaoptimering",
    useList4: "Kundsupport och kommunikation",
    useList5: "Efterlevnad av regulatoriska krav",
    aiDisclaimer: "Användning av artificiell intelligens (AI)",
    aiDisclaimerText:
      "Som en del av våra tjänster kan vi använda artificiell intelligens (AI) verktyg, inklusive ChatGPT, för att tillhandahålla säkerhetsinsikter och rapportering. AI-genererat innehåll är endast stödjande och ersätter inte bedömningen av kvalificerade yrkespersoner. Alla utdata måste granskas och valideras av en professionell innan användning.",
    dataRetention: "Datalagring",
    dataRetentionText:
      "Vi behåller personuppgifter så länge som nödvändigt för att uppfylla de syften som beskrivs ovan eller enligt lag. Om ditt konto avbryts kommer vi att behålla dina data i upp till 3 månader, varefter de raderas permanent om inte annat krävs enligt lag.",
    withdrawalRights:
      "Observera att för digitala prenumerationer har konsumenter normalt en lagstadgad 14-dagars ångerrätt enligt norsk ångersätt (Angrerettloven). Om du väljer omedelbar åtkomst till våra tjänster och uttryckligen avstår från denna rätt, är prenumerationsavgifter icke-återbetalningsbara när åtkomst har beviljats.",
    dataSharing: "Datadelning",
    dataSharingText:
      "Vi säljer inte dina personuppgifter. Vi kan dock dela din information med:",
    sharingList1:
      "Betrodda tredjepartsleverantörer (t.ex. betalningsbehandlare, hostingtjänster)",
    sharingList2: "Juridiska myndigheter, om det krävs enligt lag",
    sharingList3: "Partners endast med ditt uttryckliga samtycke",
    sharingNote:
      "Alla tredje parter är skyldiga att upprätthålla konfidentialitet och följa dataskyddsstandarder.",
    yourRights: "Dina rättigheter",
    yourRightsText: "Du har rätt att:",
    rightsList1: "Få åtkomst till dina data",
    rightsList2: "Begära rättelse eller radering",
    rightsList3: "Återkalla samtycke när som helst",
    rightsList4: "Lämna klagomål till din lokala dataskyddsmyndighet",
    rightsContact:
      "För förfrågningar, kontakta: ahmad.alhaffar@nordsafe-ehs.com",
    dataSecurity: "Datasäkerhet",
    dataSecurityText:
      "Vi implementerar lämpliga tekniska och organisatoriska åtgärder för att säkra dina personuppgifter, inklusive kryptering, åtkomstkontroll och övervakning.",
    crossBorderTransfers: "Gränsöverskridande överföringar",
    crossBorderText:
      "Vi överför inte personuppgifter utanför EES om inte lämpliga skyddsåtgärder finns på plats och i enlighet med GDPR-regler.",
    policyUpdates: "Policyuppdateringar",
    policyUpdatesText:
      "Denna policy kan uppdateras från tid till annan. Den senaste versionen kommer alltid att finnas tillgänglig på vår webbplats med det uppdaterade ikraftträdandedatumet.",
    consumerRights:
      "Konsumenträttigheter: Inget i denna integritetspolicy ska åsidosätta eller begränsa dina lagstadgade konsumenträttigheter under svensk eller EU-lag.",
    contactInformation: "Kontaktinformation",
    contactText: "För frågor angående denna integritetspolicy, kontakta:",
    companyName: "NordSafe EHS",
    companyAddress: "Sagbråtan, 2740 Roa, Norge",
    companyEmail: "support@nordsafe-ehs.com",
    companyPhone: "(+47) 477 39 298",

    // Blog & Resources
    resourcesTitle: "Resurser och insikter",
    resourcesDescription:
      "Håll dig informerad med de senaste EHS-bästa praxis, branschinsikter och nedladdningsbara resurser för att hjälpa dig att upprätthålla en säker och kompatibel arbetsplats.",
    latestInsights: "Senaste insikter",
    downloadableResources: "Systeminstruktioner",
    readMore: "Läs mer",
    downloadNow: "Ladda ner nu",
    blogPost1Title:
      "Väsentliga säkerhetshanteringssystem för moderna arbetsplatser",
    blogPost1Excerpt:
      "Lär dig hur du implementerar omfattande säkerhetshanteringssystem som minskar incidenter och förbättrar arbetsplatskulturen.",
    blogPost2Title: "Riskbedömning bästa praxis: En komplett guide",
    blogPost2Excerpt:
      "Upptack bevisade metoder för att utföra grundliga riskbedömningar och utveckla effektiva åtgärdsstrategier.",
    blogPost3Title:
      "Anställds säkerhetsutbildning: Bygga en kultur av medvetenhet",
    blogPost3Excerpt:
      "Utforska innovativa tillvägagångssätt till säkerhetsutbildning som engagerar anställda och skapar varaktig beteendevetenskaplig.",
    safetyManagement: "Säkerhetshantering",
    training: "Utbildning",
    ehsChecklist: "EHS-efterlevnadschecklista",
    ehsChecklistDesc:
      "Komplett checklista som täcker alla väsentliga EHS-efterlevnadskrav för din bransch.",
    sdsSearchGuide: "SDS-sökning på olika språk och ämneskatalog",
    sdsSearchGuideDesc:
      "Steg-för-steg-guide för att söka säkerhetsdatablad på flera språk och korrekt spara ämnen i din katalog för enkel åtkomst och efterlevnadsspårning.",
    incidentReportGuide: "Incidentrapportguide",
    incidentReportGuideDesc:
      "Steg-för-steg-guide för korrekt incidentdokumentation och utredningsprocedurer.",
    downloadablePdf: "Nedladdningsbar PDF",
    template: "Mall",
    guide: "Guide",

    // Blogs page
    blogsPageTitle: "EHS Kunskapscenter",
    blogsPageDescription:
      "Håll dig informerad med de senaste insikterna, bästa praxis och industritrender inom miljö-, hälso- och säkerhetshantering.",
    searchArticles: "Sök artiklar...",
    allCategories: "Alla kategorier",
    noArticlesFound: "Inga artiklar hittades",
    tryAdjusting: "Försök justera dina söktermer eller valda kategori.",
    loadMoreArticles: "Ladda fler artiklar",
    minRead: "min läsning",
    by: "av",

    // App Download Section
    downloadApp: "Ladda ner vår app",
    downloadAppDescription:
      "Få NordSafe EHS mobilapp för omedelbar åtkomst till säkerhetsresurser, utbildningsmaterial och efterlevnadsverktyg oavsett var du arbetar.",
    mobileAppTitle: "NordSafe EHS Mobilapp",
    mobileFeature1:
      "Registrera platsingångar snabbt och säkert genom att skanna en QR-kod",
    mobileFeature2: "Realtids incidentrapportering",
    mobileFeature3:
      "Sök och få åtkomst till SDS-ämneskatalogen omedelbart via QR-kodskanning",
    getItOn: "Få den på",
    availableAllPlatforms: "Tillgänglig på alla större plattformar",

    // Plan Features
    digitalIncidentReporting: "Digital incident- och avvikelserapportering",
    basicSafetyChecklists:
      "Grundläggande säkerhetschecklistor för daglig användning",
    sdsSearchViewOnly:
      "SDS-sökning endast (endast visning, inga filnedladdningar)",
    pdfExportEmail: "PDF-rapportexport och e-postmeddelanden",
    singleSiteBasicUser:
      "Åtkomst till en enda plats med grundläggande användarhantering",
    userLimit5Admin1: "Användargräns: Upp till 5 användare (inklusive 1 admin)",
    customizableRiskAssessments:
      "Anpassningsbara riskbedömningar med riskmatris",
    sdsDownloads10Plus:
      "Upp till 10 SDS-filnedladdningar (plus full sökfunktionalitet)",
    siteMonitoringTasks: "Platsövervakningsverktyg och uppgiftstilldelningar",
    elearning21Modules: "Åtkomst till alla 20 EHS e-lärningsmoduler",
    roleBasedPermissions: "Rollbaserade användarbehörigheter",
    multiSiteAnalytics: "Multisitesupport och analys",
    emailLiveChatSupport: "E-post och live chat support",
    userLimit10Admin2:
      "Användargräns: Upp till 10 användare (inklusive 2 admins)",
    incidentInvestigationTools:
      "Incidentutredningsverktyg med grundorsaksanalys",
    aiPoweredInsights:
      "AI-drivna säkerhetsinsikter och förutsagande risktrender",
    siteMonitoringTaskAssignments:
      "Platsövervakningsverktyg och uppgiftstilldelningar",
    prioritySupportAccess: "Prioriterad support",
    sdsDownloads20Plus:
      "Upp till 20 SDS-filnedladdningar (plus full sökfunktionalitet)",
    userLimit25Admin5:
      "Användargräns: Upp till 25 användare (inklusive 5 admins)",

    // Get Started / Consultation
    getStartedTitle: "Redo att transformera ditt EHS-program?",
    getStartedDescription:
      "Boka en gratis konsultation med våra EHS-experter för att diskutera dina specifika behov och upptäcka hur vi kan hjälpa dig att bygga en säkrare, mer kompatibel arbetsplats.",
    bookConsultation: "Boka din live konsultation",
    fullName: "Fullständigt namn",
    company: "Företag",
    enterCompany: "Ange ditt företagsnamn",
    phone: "Telefonnummer",
    enterPhone: "Ange ditt telefonnummer",
    serviceType: "Tjänsttyp",
    selectService: "Välj den tjänst du är intresserad av",
    urgency: "Prioritetsnivå",
    selectUrgency: "Välj prioritetsnivå",
    additionalInfo: "Ytterligare information",
    describeChallenges:
      "Berätta för oss om dina nuvarande EHS-utmaningar och mål",
    requestConsultation: "Begär gratis konsultation",
    riskAssessment: "Plats säkerhetsrevisioner och incidentutredningar",
    safetyTraining: "SDS-hantering",
    safetyTrainingDesc:
      "Utveckling och underhåll av uppdaterade säkerhetsdatablad (SDS) för att säkerställa regulatorisk efterlevnad. Vi tillhandahåller enkel åtkomst till kritisk säkerhetsinformation för snabba, informerade reaktioner under nödsituationer.",
    siteEntrancePreTask: "Platsingång och föruppgift säkerhet",
    siteEntrancePreTaskDesc:
      "Förinträdessäkerhetskontroller och uppgiftsspecifika säkerhetsprotokoll för att säkerställa säker platsåtkomst och arbetsförberedelse",
    lowPriority: "Låg prioritet",
    mediumPriority: "Mellan prioritet",
    highPriority: "Hög prioritet",
    urgent: "Branskände",
    ourServicesContact: "Våra säkerhetsförsäkringstjänster",
    quickContact: "Snabb kontakt",
    responseTime24h: "24h svarstid",
    responseTimeBusinessHours: "0800 - 1600 mån - fre",
    requestSubmitted: "Förfrågan skickad framgångsrikt!",
    requestSubmittedDesc:
      "Tack för ditt intresse för våra EHS-tjänster. Vårt team kommer att granska din förfrågan och kontakta dig inom 24 timmar för att schemalägga din gratis konsultation.",
    submitAnother: "Skicka in en annan förfrågan",
    backToHome: "Tillbaka till hem",
    formError: "Formulärfel",
    fillRequiredFields: "Fyll i alla obligatoriska fält",
    consultationRequested: "Konsultation begärd",
    consultationRequestedDesc:
      "Din konsultationsförfrågan har skickats framgångsrikt. Vi hör av oss snart!",

    // EULA Content
    eulaAgreement: "AVTAL OM VILLKOR",
    eulaAgreementText:
      'Detta slutanvändarlicensavtal ("Avtal") är ett juridiskt avtal mellan dig ("Användare", "du") och NordSafe EHS ("Företag", "vi", "vårt", "oss") angående användningen av NordSafe-mjukvaruplattform och tillhörande tjänster (kollektivt, "Applikationen").',
    eulaAgreementText2:
      "Genom att få tillgång till, ladda ner, installera eller använda Applikationen, samtycker du till att vara bunden av villkoren i detta Avtal. Om du inte samtycker till dessa villkor, installera eller använd inte Applikationen.",
    eulaLicense: "LICENSBEVILJANDE",
    eulaLicenseText:
      "Vi beviljar dig en begränsad, icke-exklusiv, icke-överlåtbar, återkallelig licens att få tillgång till och använda Applikationen enbart för din interna affärs- eller personliga användning, i enlighet med detta Avtal.",
    eulaSubscription: "PRENUMERATION, BETALNINGAR OCH FÖRNYELSE",
    eulaSubscriptionText:
      "Applikationen tillhandahålls på prenumerationsbasis, med månadsvis eller årlig faktureringsplaner.",
    eulaSubscriptionList1: "Alla prenumerationer faktureras i förskott.",
    eulaSubscriptionList2:
      "Prenumerationer förnyas automatiskt om de inte avbryts före nästa faktureringscykel.",
    eulaSubscriptionList3:
      "Du är ansvarig för att hantera din prenumeration genom dina kontoinställningar.",
    eulaRefunds: "ÅTERBETALNINGAR OCH DATALAGRING",
    eulaRefundsText:
      "Genom att köpa en NordSafe-prenumeration samtycker du till följande villkor:",
    monthlySubscriptions: "Månatliga prenumerationer:",
    monthlyText:
      "Alla betalningar för månadsvis prenumerationer är icke-återbetalningsbara, även om de avbryts före slutet av faktureringsperioden.",
    annualSubscriptions: "Årliga prenumerationer:",
    annualText:
      "När betalning har gjorts för en årsplan kan prenumerationen inte avbrytas eller återbetalas. Du förbinder dig till hela 12-månaders perioden.",
    withdrawalRightsEula: "Ångerrätt och undantag:",
    withdrawalEulaText:
      "I enlighet med norsk ångersätt (Angrerettloven) har konsumenter normalt en 14-dagars ångerrätt för onlinetjänster. Genom att välja omedelbar tillgång till våra tjänster samtycker du uttryckligen till att avstå från denna ångerrätt. Prenumerationsavgifter är därför icke-återbetalningsbara när tillgång har beviljats.",
    dataRetentionEula: "Datalagring efter avbokning:",
    dataRetentionEulaText:
      "Om din prenumeration avbryts eller löper ut kommer NordSafe att behålla dina kontodata i 3 månader. Efter denna period kommer dina data att raderas permanent, såvida inte prenumerationen återaktiveras.",
    eulaRestrictions: "BEGRÄNSNINGAR",
    eulaRestrictionsText: "Du samtycker till att inte:",
    restrictionsList1:
      "Dekompilera, reverse-engineera eller modifiera Applikationen.",
    restrictionsList2:
      "Använda Applikationen för olagliga eller obehöriga ändamål.",
    restrictionsList3:
      "Dela ditt konto eller din licens med någon tredje part.",
    restrictionsList4:
      "Kopiera eller reproducera Applikationen utom som uttryckligen tillåtet.",
    intellectualProperty: "IMMATERIELL EGENDOM",
    intellectualPropertyText:
      "Alla rättigheter, titel och intresse i Applikationen, inklusive dess innehåll, kod, design och varumärken, förblir egendom av NordSafe eller dess licensgivare. Detta Avtal beviljar dig inte äganderätt till någon immateriell egendom.",
    eulaTermination: "UPPSÄGNING",
    eulaTerminationText:
      "Vi kan stänga av eller avsluta din tillgång till Applikationen när som helst, med eller utan förvarning, för överträdelser av detta Avtal. Vid uppsägning måste du sluta använda Applikationen och radera alla kopior från dina enheter.",
    disclaimerWarranties: "ANSVARSFRISKRIVNING FÖR GARANTIER",
    disclaimerWarrantiesText:
      'Applikationen tillhandahålls "som den är" och "som tillgänglig". Vi ger inga garantier angående tillförlitlighet, tillgänglighet eller lämplighet för dina ändamål. Användning på egen risk.',
    aiDisclaimerEula: "AI-ansvarsfriskrivning",
    aiDisclaimerEulaText:
      "Vissa funktioner i Applikationen kan vara beroende av verktyg för artificiell intelligens (AI), inklusive ChatGPT, för att generera insikter eller rekommendationer. Sådana resultat tillhandahålls endast i informationssyfte och måste granskas av kvalificerade yrkespersoner. NordSafe EHS accepterar inte ansvar för beslut som fattas enbart baserat på AI-genererat innehåll.",
    limitationLiability: "ANSVARSBEGRÄNSNING",
    limitationLiabilityText:
      "I den utsträckning som lagen tillåter ska NordSafe inte vara ansvarigt för indirekta, tillfälliga, särskilda eller följdskador, inklusive dataförlust, även om vi informerades om möjligheten.",
    governingLaw: "TILLÄMPLIG LAG OCH JURISDIKTION",
    governingLawText:
      "Detta Avtal ska styras av och tolkas i enlighet med norsk lag. Eventuella tvister ska lösas i domstolarna i Oslo.",
    consumerRightsEula:
      "Konsumenträttigheter: Inget i detta Avtal ska åsidosätta eller begränsa dina lagstadgade konsumenträttigheter under tillämplig norsk eller EU-lag.",

    // Terms and Conditions Content
    termsAgreement: "AVTAL OM VÅRA JURIDISKA VILLKOR",
    termsAgreementText:
      'Vi är NordSafe EHS ("Företag", "vi", "oss", "vårt"). Vi driver Tjänsterna, samt andra relaterade produkter och tjänster som hänvisar till eller länkar till dessa juridiska villkor ("Juridiska Villkor") (kollektivt, "Tjänsterna").',
    termsContactText:
      "Du kan kontakta oss på telefon (+47) 477 39 298, e-post support@nordsafe-ehs.com, eller per post till Sagbråtan, 2740 Roa, Norge.",
    termsBindingText:
      'Dessa Juridiska Villkor utgör ett juridiskt bindande avtal mellan dig, antingen personligen eller på uppdrag av en enhet ("du"), och NordSafe EHS, angående din tillgång till och användning av Tjänsterna. Du samtycker till att genom att få tillgång till Tjänsterna har du läst, förstått och samtyckt till att vara bunden av alla dessa Juridiska Villkor. OM DU INTE SAMTYCKER TILL ALLA DESSA JURIDISKA VILLKOR ÄR DU UTTRYCKLIGEN FÖRBJUDEN FRÅN ATT ANVÄNDA TJÄNSTERNA OCH DU MÅSTE AVBRYTA ANVÄNDNINGEN OMEDELBART.',
    termsChangesText:
      'Vi förbehåller oss rätten, efter eget gottfinnande, att göra ändringar eller modifieringar av dessa Juridiska Villkor när som helst och av vilken anledning som helst. Vi kommer att uppmärksamma dig på eventuella ändringar genom att uppdatera "Senast uppdaterad"-datumet för dessa Juridiska Villkor, och du avstår från rätten att få specifikt meddelande om varje sådan förändring. Det är ditt ansvar att regelbundet granska dessa Juridiska Villkor för att hålla dig informerad om uppdateringar.',
    ourServicesTerms: "VÅRA TJÄNSTER",
    ourServicesText:
      "Informationen som tillhandahålls vid användning av Tjänsterna är inte avsedd för distribution till eller användning av någon person eller enhet i någon jurisdiktion eller land där sådan distribution eller användning skulle strida mot lag eller förordning eller som skulle utsätta oss för registreringskrav inom sådan jurisdiktion eller land.",
    intellectualPropertyRights: "IMMATERIALRÄTTER",
    intellectualPropertyRightsText:
      'Vi är ägare eller licensinnehavare av alla immaterialrätter i våra Tjänster, inklusive all källkod, databaser, funktionalitet, mjukvara, webbplatsdesign, ljud, video, text, fotografier och grafik i Tjänsterna (kollektivt, "Innehållet"), samt varumärken, servicemärken och logotyper som finns däri ("Märkena").',
    userRepresentations: "ANVÄNDARFÖRSÄKRINGAR",
    userRepresentationsText:
      "Genom att använda Tjänsterna representerar och garanterar du att du har juridisk behörighet och du samtycker till att följa dessa Juridiska Villkor.",
    prohibitedActivities: "FÖRBJUDNA AKTIVITETER",
    prohibitedActivitiesText:
      "Du får inte få tillgång till eller använda Tjänsterna för andra ändamål än de för vilka vi gör Tjänsterna tillgängliga. Tjänsterna får inte användas i samband med kommersiella ansträngningar utom de som specifikt godkänts av oss.",
    servicesManagement: "TJÄNSTEHANTERING",
    servicesManagementText:
      "Vi förbehåller oss rätten, men inte skyldigheten, att: (1) övervaka Tjänsterna för överträdelser av dessa Juridiska Villkor; (2) vidta lämpliga juridiska åtgärder mot alla som, enligt vårt eget gottfinnande, bryter mot lagen eller dessa Juridiska Villkor; (3) ta bort från Tjänsterna eller på annat sätt inaktivera alla filer och innehåll som är överdrivna i storlek eller på något sätt betungande för våra system.",
  },

  fi: {
    consultaation_note:
      "Huomioithan: neuvonnat ovat tällä hetkellä saatavilla englanniksi",
    home: "Koti",
    services: "Palvelut",
    about: "Tietoa meistä",
    whyUs: "Miksi me",
    pricing: "Hinnoittelu",
    ourValues: "Arvomme",
    blogs: "Blogit",
    documents: "Järjestelmäohjeet",
    privacyPolicyNav: "Tietosuojakäytäntö",

    // ai policy content
    aiPolicyTab: "AI Käyttökäytäntö",
    aiPolicyIntroduction: "AI Käyttökäytäntö",
    aiPolicyIntroText:
      "Tämä osio kuvaa tekoälyn (AI) ominaisuuksien käyttöä koskevat ehdot NordSafe EHS -alustalla. Aktivoimalla ja käyttämällä näitä toimintoja vahvistat, että ymmärrät ja hyväksyt alla kuvatut rajoitukset ja ehdot.",
    aiOverview: "AI-toiminnallisuuden yleiskatsaus",
    aiOverviewText:
      "NordSafe EHS tarjoaa tekoälyyn perustuvia työkaluja, jotka on suunniteltu auttamaan käyttäjiä parantamaan turvallisuuden hallintaa, ympäristösuorituskykyä ja vaatimustenmukaisuusraportointia. Nämä työkalut voivat luoda automaattisia ehdotuksia, yhteenvetoja tai oivalluksia käyttämällä tekoälyteknologioita, mukaan lukien ChatGPT.",
    aiPurposeLimitations: "Tarkoitus ja rajoitukset",
    aiPurposeText:
      "Tekoälyn luoma sisältö on tarkoitettu vain tukemaan ja tiedottamaan. Se ei korvaa ammatillista harkintaa, sertifioitua asiantuntemusta tai sääntelyneuvontaa.",
    aiLimitationsText:
      "Käyttäjien on itsenäisesti varmennettava kaikki tekoälyn luomat tulokset ennen kuin niitä sovelletaan raporteissa, päätöksissä tai toimenpiteissä. NordSafe EHS ei takaa tekoälyn luoman tiedon tarkkuutta, täydellisyyttä tai sopivuutta.",
    aiDisclaimerLiability: "Vastuuvapaus",
    aiDisclaimerLiabilityText1:
      "Tekoälyominaisuus tarjotaan 'sellaisenaan' ja 'saatavilla olevana'.",
    aiDisclaimerLiabilityText2:
      "NordSafe EHS ja sen tytäryhtiöt eivät anna takuita tai ilmoituksia tekoälyn luomien tulosten luotettavuudesta, suorituskyvystä tai vaatimustenmukaisuudesta.",
    aiDisclaimerLiabilityText3:
      "NordSafe EHS:ää ei voida pitää vastuussa virheistä, puutteista, vahingoista tai seurauksista, jotka johtuvat tekoälyn luoman sisällön käytöstä tai siihen luottamisesta. Kaikki tekoälyn tuloksiin perustuvat toimet ja päätökset ovat kokonaan käyttäjän omaa vastuuta.",
    aiDataProcessing: "Tietojen käsittely ja tietosuoja",
    aiDataProcessingText1:
      "Tekoälyominaisuuksien käyttö voi sisältää rajoitetun käyttäjän antaman tekstin lähettämisen kolmannen osapuolen tekoälytarjoajille, kuten OpenAIn ChatGPT:lle, ainoastaan automaattisten vastausten tai oivallusten luomiseksi.",
    aiDataProcessingText2:
      "Käyttäessä näitä ominaisuuksia käyttäjä pysyy tiedon ohjaajana kaikesta valitsemastaan syötetystä tiedosta, ja NordSafe käsittelee tällaista tietoa vain tekoälytoiminnallisuuden mahdollistamiseksi.",
    aiDataProcessingText3:
      "NordSafe EHS ei takaa tai varmista, että ulkoisten tekoälytarjoajien suorittama tietojen käsittely noudattaa kaikkia sovellettuja tietosuojalakeja, koska nämä tarjoajat toimivat omien itsenäisten tietosuoja-, turvallisuus- ja tietojenkäsittelykäytäntöjensä alaisuudessa, jotka ovat NordSafen hallinnan ulkopuolella.",
    aiDataProcessingText4:
      "NordSafe ei tarkoituksella tallenna, käytä uudelleen tai jaa henkilötietoja ulkoisten tekoälymallien kouluttamiseksi.",
    aiDataProcessingText5:
      "Käyttäjiä neuvotaan olemaan syöttämättä luottamuksellista, arkaluonteista tai omaisuutena pidettävää tietoa käyttäessään tekoälyominaisuuksia.",
    aiUserResponsibility: "Käyttäjän vastuu",
    aiUserResponsibilityText:
      "Aktivoimalla ja käyttämällä tekoälyominaisuutta käyttäjät sitoutuvat käyttämään sitä eettisesti, vastuullisesti ja oman harkintansa mukaan. Käyttäjät ovat täysin vastuussa kaiken tekoälyn luoman tiedon varmistamisesta, tulkitsemisesta ja soveltamisesta. NordSafe EHS ei ole vastuussa väärinkäytöksistä, virhetulkinnasta tai tekoälyn tuotoksiin luottamisesta.",
    aiPolicyUpdates: "Tämän käytännön päivitykset",
    aiPolicyUpdatesText:
      "NordSafe EHS pidättää oikeuden muuttaa tai päivittää tätä AI Käyttökäytäntöä milloin tahansa heijastamaan teknisiä, oikeudellisia tai toiminnallisia muutoksia. Uusin versio on aina saatavilla 'AI Käyttökäytäntö'-välilehdellä verkkosivustollamme.",
    aiContactText:
      "Jos sinulla on kysymyksiä tästä tekoälyominaisuudesta tai sen vastuullisesta käytöstä, ota yhteyttä!",

      whatWeOffer: "Ammattimainen työmaan turvallisuustarkastus",
      whatWeOffer_p1: "Kattavat työmaatarkastuspalvelumme varmistavat, että työpaikkasi täyttää kaikki ympäristö-, terveys- ja turvallisuusmääräykset. Suoritamme perusteellisia tarkastuksia, jotka tunnistavat mahdolliset vaarat, arvioivat paikallisten ja kansainvälisten turvallisuusstandardien noudattamista ja tarjoavat yksityiskohtaisia parannusehdotuksia.",
      whatWeOffer_p2_1: "Jokaisen tarkastuksen suorittavat YTT-ammattilaiset, joilla on laajaa kokemusta useista toimialoista. Käytämme kehittyneitä tarkastustekniikoita ja digitaalisia työkaluja havaintojen dokumentointiin varmistaen, että mitään ei jää huomiotta. Työmaatarkastuksemme täydentävät",
      whatWeOffer_p2_2: "riskienarviointipalvelujamme",
      whatWeOffer_p2_3: "tarjotaksemme täydellisen turvallisuusarvioinnin työpaikastanne.",
  
      whatWeOffer_p3_1: "Jokaisen tarkastuksen jälkeen toimittamme kattavat raportit, jotka sisältävät kemikaaliturvallisuuskäytäntöjä koskevia suosituksia. Organisaatioille, jotka käsittelevät vaarallisia aineita, suosittelemme integroimaan",
      whatWeOffer_p3_2: "SDS-hallintaratkaisumme",
      whatWeOffer_p3_3: "säädöstenmukaisen kemikaaliturvallisuusdokumentaation ylläpitämiseksi.",
      benefit_title_1 : "Kattavat tarkastukset",
      benefit_title_2 : "Yksityiskohtainen raportointi",
      benefit_title_3 : "Riskien tunnistaminen",
      key_benefits_title: "Tärkeät edut",
      benefit_description_1: "Työpaikan turvallisuusstandardien ja vaatimustenmukaisuuden perusteellinen arviointi",
      benefit_description_2: "Löydöksien yksityiskohtainen dokumentointi toteuttamiskelpoisine suosituksineen",
      benefit_description_3: "Mahdollisten vaarojen ennakoiva havaitseminen ennen kuin niistä tulee tapauksia",
      sa_cta_title: "Valmiina aikatauluttamaan tilaustarkastuksesi?",
      sa_cta_description: "Ota yhteyttä tänään varataksesi kattavan turvallisuustarkastuksen ja varmistaaksesi, että työpaikkasi täyttää kaikki säädösten vaatimukset.",
    // language names
    english: "English",
    norwegian: "Norsk",
    german: "Deutsch",
    danish: "Dansk",
    swedish: "Svenska",
    finnish: "Suomi",
    frensh: "français",
    heroTitle: "Kumppanisi turvallisemman",
    saferFuture: "tulevaisuuden rakentamisessa",
    heroDescription:
      "Voimaannutamme organisaatioita innovatiivisilla EHS-ratkaisuilla ehkäistäksemme tapaturmia, varmistamaan compliance ja suojaamaan sitä mikä on tärkeintä, edistäen kulttuuria, jossa turvallisuus on kaikkien vastuulla.",
    heroGetStarted: "Aloita",
    RegisterButton: "Aloita turvallisuusmatkasi",
    scroll: "Vieritä",
    servicesTitle: "Turvallisuutemme Takuupalvelut",
    email: "Sähköposti",
    servicesDescription:
      "Tarjoamme turvallisuusratkaisuja, jotka ylittävät täysin lakisääteiset vaatimukset, suojaavat työntekijöitäsi, turvaavat omaisuutesi ja rakentavat turvallisuuskulttuuria koko organisaatiossasi. Palvelumme on suunniteltu vastaamaan ainutlaatuisiin toimintatarpeisiisi samalla varmistaen, että pysyt alan säädösten edellä.",
    siteAuditsTitle: "Turvallisuusauditoinnit ja tapaustutkimukset",
    siteAuditsDesc:
      "Perusteelliset arvioinnit paikan päällä ja tapaustutkimukset vaarojen tunnistamiseksi, riskien arvioimiseksi ja juurisyiden selvittämiseksi. Jokainen toimeksianto sisältää priorisoituneen toimintasuunnitelman välittömiin ja pitkän aikavälin turvallisuusparannuksiin.",
    sdsManagementTitle: "SDS-hallinta",
    bookConsultation: "Varaa live-konsultaatiosi",
    fullName: "Koko nimi",
    company: "Yritys",
    enterEmail: "Syötä sähköpostiosoitteesi",
    enterPhone: "Syötä puhelinnumerosi",
    enterCompany: "Syötä yrityksesi nimi",
    phone: "Puhelinnumero",
    sdsManagementDesc:
      "Ajan tasalla olevien käyttöturvallisuustiedotteiden (SDS) kehittäminen ja ylläpito säädösten noudattamisen varmistamiseksi. Tarjoamme helpon pääsyn kriittisiin turvallisuustietoihin nopeita, tietoisia reaktioita varten hätätilanteissa.",
      what_we_offer_title: "Kattavat SDS-hallintaratkaisut",
      what_we_offer_p1: "Safety Data Sheet (SDS) -hallintajärjestelmämme yksinkertaistaa kemikaaliturvallisuuden noudattamista. Tarjoamme täydellisen ratkaisun vaarallisten työpaikalla käytettävien aineiden kriittisen turvallisuustiedon tallentamiseen, organisointiin ja käyttöön.",
      what_we_offer_p2: "Alustallamme voit ylläpitää ajan tasalla olevaa SDS-asiakirjakirjastoa, varmistaa GHS- ja REACH-säädösten noudattamisen sekä tarjota välittömän pääsyn turvallisuustietoihin tiimisi jäsenille heidän tarvitessaan niitä.",
      what_we_offer_p3_1: "SDS-hallintamme integroituu saumattomasti ",
      what_we_offer_link_3: "työpaikan riskienarviointeihin",
      what_we_offer_p3_2: " tarjoten kattavan kemikaalivaarojen hallinnan.",
      what_we_offer_p4_1: "Järjestelmämme seuraa automaattisesti SDS-tarkistuksia, lähettää varoitukset vanhentuneista asiakirjoista ja luo noudattamisraportteja, säästäen aikaasi ja vähentäen säädösten rikkomisten riskiä. Yhdistä tämä säännöllisiin ",
      what_we_offer_link_4: "työmaaturvallisuustarkastuksiin",
      what_we_offer_p4_2: " varmistaaksesi täydellisen ympäristö-, terveys- ja turvallisuusnoudattamisen koko organisaatiossasi.",

      platform_features_title: "Alustatoiminnot",
      sds_mng_title_1: "Keskitetty tietokanta",
      sds_mng_content_1: "Pääse kaikkiin Safety Data Sheet -asiakirjoihisi yhdestä turvallisesta, pilvipohjaisesta alustasta",
      sds_mng_title_2: "Nopea haku",
      sds_mng_content_2: "Löydä tarvitsemasi SDS sekunneissa tehokkaalla hakutoiminnolla",
      sds_mng_title_3: "Noudattamisen seuranta",
      sds_mng_content_3: "Automaattiset päivitykset varmistavat, että SDS-kirjastosi on aina uusimpien säädösten mukainen",
      sds_cta_title: "Yksinkertaista SDS-hallintaasi tänään",
      sds_cta_description: "Aloita kattavalla SDS-hallinta-alustallamme ja varmista, että työpaikkasi kemikaaliturvallisuus on aina säädösten mukainen.",
      contact_us_button: "Ota yhteyttä",
      view_all_services_button: "Näytä kaikki palvelut",


      riskAssessmentTitle: "Turvallisuustarkastuslistat ja riskienarviointi",
    riskAssessmentDesc:
      "Räätälöidyt päivittäiset turvallisuustarkastuslistat ja perusteelliset riskiarvioinnit mukautettuna toimintoihisi. Nämä työkalut antavat tiimillesi mahdollisuuden ennakoivasti tunnistaa vaaroja, vähentää riskejä ja ehkäistä tapahtumia ennen niiden ilmenemistä, vahvistaen turvallisuuskulttuuria organisaatiosi kaikilla tasoilla.",
  
      eras_title:"Asiantuntijan riskinarviointipalvelut",
      eras_p1:"Laajat riskinarviointipalvelumme auttavat organisaatioita tunnistamaan, arvioimaan ja hallitsemaan työpaikan vaaroja ennen kuin ne johtavat tapaturmiin. Noudatamme kansainvälisesti tunnustettuja menetelmiä, mukaan lukien ISO 45001 ja OHSAS 18001 standardit.",
      eras_p2_1:"Riskinarvioijamme työskentelevät tiiviisti tiimisi kanssa ymmärtääksesi ainutlaatuiset toiminnalliset haasteesi. Suoritamme yksityiskohtaisia työpaikkatarkastuksia, analysoimme työprosesseja, neuvottelemme työntekijöiden kanssa ja tarkastelemme tapaturmahistoriaa rakentaaksemme täydellisen riskiprofiilin. Laajaan tilojen arviointiin harkitse ",
      eras_link_1:"ammattimaisten turvallisuustarkastusten",
      eras_p2_2:"aikatauluttamista riskinarvioinnin ohella.",
      eras_p3_1:"Tuloksena on yksityiskohtainen riskinarviointiraportti, joka priorisoi vaarat vakavuuden ja todennäköisyyden perusteella ja tarjoaa käytännöllisiä, kustannustehokkaita suosituksia riskien vähentämiseksi. Vaarallisten kemikaalien kanssa työskentelevien organisaatioiden tulisi myös ottaa käyttöön ",
      eras_link_2:"SDS-hallintajärjestelmämme",
      eras_p3_2:"varmistaakseen täydellisen kemikaaliturvallisuuden noudattamisen. Tarjoamme myös jatkuvaa tukea ohjauskeinojen toteuttamiseen ja niiden tehokkuuden seurantaan.",
  
      ra_process_title: "Riskinarviointiprosessimme",
      ra_title_1: "Vaarojen tunnistaminen",
      ra_content_1: "Systemaattinen työpaikan vaarojen tunnistaminen kaikilla toiminta-alueilla",
      ra_title_2: "Riskanalyysi",
      ra_content_2: "Tunnistettujen riskien ja niiden mahdollisten vaikutusten kvantitatiivinen ja kvalitatiivinen arviointi",
      ra_title_3: "Hallintatoimet",
      ra_content_3: "Tehokkaiden strategioiden kehittäminen työpaikan riskien poistamiseksi tai vähentämiseksi",
      ra_cta_title: "Suojaa työpaikkasi asiantuntijan riskinarvioinnilla",
      ra_cta_description: "Aikatauluta konsultaatio riskinarviointiasiantuntijoidemme kanssa tunnistaaksesi ja vähentääksesi työpaikan vaaroja tehokkaasti.",
      schedule_consultation_button: "Aikatauluta konsultaatio",
      
      aboutTitle: "Tietoa NordSafesta",
    //plans
    nordshieldFeatures:
      "Digitaalinen tapahtuma- ja poikkeamaraportointi &&& Yksinkertaiset päivittäiset turvallisuustarkistuslistat &&& Aineettoturvallisuustietolomakkeiden (SDS) haku (vain katselu, ei latauksia) &&& PDF-raporttien vienti ja sähköposti-ilmoitukset &&& Käyttäjämäärä: Enintään 10 käyttäjää (mukaan lukien 2 ylläpitäjä) &&& Sopii: Pienille tiimeille tai yksittäisille toimipisteille, jotka etsivät yksinkertaisia, tehokkaita ympäristö-, työterveys- ja turvallisuusperusteita. &&& Sähköposti- ja live-chat-tuki.",
    nordguardianFeatures:
      "Sisältää kaiken NordShield-ominaisuudet, plus: &&& Mukautettavat riskinarvioinnit riskimatriisilla &&& Enintään 10 SDS-tiedoston lataus (sekä täysi hakutoiminto) &&& Toimipisteen seurantatyökalut ja tehtävien jakaminen &&& Pääsy kaikkiin 20 ympäristö-, työterveys- ja turvallisuuden e-oppimismoduuliin &&& Roolipohjaiset käyttöoikeudet &&& Sähköposti- ja live-chat-tuki &&& Käyttäjämäärä: Enintään 25 käyttäjää (mukaan lukien 5 ylläpitäjää) &&& Sopii: Kasvaville yrityksille, jotka tarvitsevat syvempää turvallisuuden integrointia ja joustavia tiimityökaluja. &&& Tekoälyavusteiset turvallisuusnäkymät ja ennakoivat riskitrendit.",
    nordtitanFeatures:
      "Sisältää kaiken NordGuardian-ominaisuudet, plus: &&& Tapaturmatutkimustyökalut juurisyyanalyysillä &&& Tekoälyavusteiset turvallisuusnäkymät ja ennakoivat riskitrendit &&& Toimipisteen seurantatyökalut ja tehtävien jakaminen &&& Etusijainen tuki &&& Enintään 20 SDS-tiedoston lataus (sekä täysi hakutoiminto) &&& Käyttäjämäärä: Enintään 50 käyttäjää (mukaan lukien 10 ylläpitäjää) &&& Sopii: Yrityksille ja vaarateollisuudelle, jotka vaativat kehittyneitä työkaluja ja huippuluokan tukea. &&& Sähköposti- ja live-chat-tuki.",

    nordshieldDescription:
      "Aloita jäsennelty turvallisuus työntekijöidesi raportoidessa tapaturmia ja edistettäessä tietoisuutta.",
    nordguardianDescription:
      "Päivitä turvallisuuden hallintasi mukautettavilla työkaluilla, laajennetulla SDS-saatavuudella ja usean toimipisteen kattavuudella.",
    nordtitanDescription:
      "Koe kattava EHS-suorituskyky automatiivalla, ennakoivilla oivalluksilla ja yritystason hallinnalla.",

    aboutQuote:
      "NordSafe EHS:llä uskomme, että turvallisuus ei ole vain lakisääteinen vaatimus, vaan kulttuuri, joka tulisi olla osana jokaista työpaikkaa. Tarjoamme älykkään, kaikki-ydessä -järjestelmän ympäristö-, terveys- ja turvallisuusprosessien hallintaan, joka yhdistää kehittyneet digitaaliset työkalut, tietoisuusvideot ja reaaliaikaisen raportoinnin auttaaksemme yrityksiä estämään tapaturmia ennen niiden tapahtumista ja varmistamaan kansainvälisten standardien noudattamisen.",

    aboutDescription:
      "Pienistä yrityksistä globaaleihin yrityksiin tarjoamme joustavia, mukautettavia ratkaisuja, jotka voimaannuttavat tiimejä kaikilla toimialoilla, selkeällä visiolla turvallisemmista, kestävämmistä työpaikoista.",
    aboutTagline:
      "NordSafe EHS:n kanssa turvallisuutta ei vain hallita, se hallitaan täydellisesti.",
    ourMission: "Tehtävämme",
    missionDescription:
      "NordSafessa uskomme, että jokaisen työntekijän tulisi palata kotiin turvallisesti ja terveenä jokaisen päivän päätteeksi. Tehtävämme on toimittaa innovatiivisia ja käytännöllisiä turvallisuusratkaisuja, jotka eivät ainoastaan noudata säädöksiä vaan asettavat jatkuvasti korkeammat standardit työpaikkojen turvallisuudelle kaikilla toimialoilla.",
    aboutValues: "Arvomme",
    safetyFirst: "Turvallisuus ensin, aina",
    safetyFirstDesc:
      "Jokaista toimintaa ohjaa sitoutuminen elämien suojelemiseen.",
    excellence: "Huippuosaaminen toteutuksessa",
    excellenceDesc:
      "Toimitamme luotettavia, tehokkaita ja tulevaisuuteen suuntautuvia turvallisuusratkaisuja.",
    partnership: "Kumppanuus ja yhteistyö",
    partnershipDesc:
      "Työskentelemme käsi kädessä asiakkaiden kanssa luodaksemme turvallisempia, vahvempia työpaikkoja.",
    improvement: "Jatkuva parantaminen",
    improvementDesc:
      "Hiomme jatkuvasti prosessejamme mukautuaksemme kehittyviin turvallisuustarpeisiin.",
    safetyStandards: "Turvallisuusstandardimme",
    safetyStandardsDesc:
      "Työmme NordSafe EHS:ssä noudattaa kansainvälisesti tunnustettuja parhaita käytäntöjä ja on linjassa ISO 45001 työterveys- ja turvallisuusjohtamisjärjestelmän viitekehyksen kanssa. Toteutamme proaktiivista riskienhallintaa estääksemme tapaturmat ennen kuin ne tapahtuvat ja edistämme turvallisuustietoisuuden kulttuuria kaikkien sidosryhmien keskuudessa. Varmistamme, että turvallisuuskäytäntömme täyttävät tai ylittävät sekä lakisääteiset että alan vaatimukset, ja arvioimme ja parantelemme järjestelmiämme säännöllisesti pysyäksemme ajan tasalla uusien riskien ja teknologioiden myötä.",

    // proactiveRisk:
    //   "• Toteuta ennakoiva riskinhallinta ehkäistäksesi tapauksia ennen niiden tapahtumista.",
    // safetyCulture:
    //   "• Edistä turvallisuustietoisuuden kulttuuria kaikkien sidosryhmien keskuudessa.",
    // protocolsCompliance:
    //   "• Varmista, että turvallisuusprotokollat täyttävät tai ylittävät sekä lakisääteiset että toimialan vaatimukset.",
    // reviewImprove:
    //   "• Tarkista ja paranna järjestelmiä säännöllisesti pysyäksesi mukana nousevien riskien ja teknologioiden kanssa.",
    whyChooseTitle: "Miksi valita NordSafe EHS",
    empowerWorkforce: "Voimaannuta työvoimaasi",
    empowerDesc:
      "Edistä kulttuuria, jossa jokainen työntekijä osallistuu aktiivisesti turvallisuuteen ja säädösten noudattamiseen.",
    boostEfficiency: "Tehosta toimintatehokkuutta",
    boostDesc:
      "Poista paperityö ja hukattu aika korvaamalla manuaaliset prosessit automatisoiduilla työnkuluilla ja keskitetyllä turvallisuusdatalla.",
    enhanceRisk: "Paranna riskitietoisuutta",
    enhanceDesc:
      "Tunnista mahdolliset vaarat varhain ennakoivien arviointien, läpinäkyvän raportoinnin ja selkeän työpaikkariskien viestinnän kautta.",
    stayCompliant: "Pysy luottavaisesti säädösten mukaisena",
    stayDesc:
      "Pidä tarkastusvalmiit tietueet samalla kun pidät organisaatiosi kehittyvän standardien ja sääntelyyn perustuvan turvallisuusvelvoitteiden mukaisena.",
    faqTitle: "Usein kysytyt kysymykset",
    faqDescription:
      "Saa vastaukset yleisimpiin NordSafe EHS:tä koskeviin kysymyksiin",
    faq1Question: "Miten pääsen NordSafeen ja aloitan nopeasti?",
    faq1Answer:
      "Tarjoamme selkeät käyttöönottovaiheet ja jatkuvan tuen varmistaaksemme sujuvan ja luottavaisen siirtymisen alustalle. Tiimimme opastaa sinut asennusprosessin läpi ja tarjoaa koulutusta saadaksesi tiimisi toimintaan nopeasti.",
    faq2Question:
      "Onko NordSafe EHS yhteensopiva kaikkien laitteiden ja selainten kanssa?",
    faq2Answer:
      "Kyllä! NordSafen responsiivinen suunnittelu takaa saumattoman pääsyn oli kyse sitten työpöytäkoneesta, tabletista tai älypuhelimesta. Alustamme toimii kaikissa moderneissa selaimissa ja käyttöjärjestelmissä.",
    faq3Question:
      "Miten NordSafe EHS voi auttaa organisaatiotani pysymään tarkastusvalmiina?",
    faq3Answer:
      "NordSafe järjestää kaiken turvallisuusdokumentaation, koulutustietueet ja tapausraportit keskitettyyn, haettavaan järjestelmään. Tämä tekee auditoinneista suoraviivaisia ja stressittömiä, varmistaen että sinulla on aina compliance-tarvittava dokumentaatio.",
    faq4Question:
      "Voivatko kaikki työntekijät raportoida turvallisuusongelmia?",
    faq4Answer:
      "Ehdottomasti. NordSafe EHS antaa jokaiselle työntekijälle mahdollisuuden osallistua työpaikan turvallisuuteen raportoimalla vaaroja ja tapauksia vain muutamalla klikkauksella. Käyttäjäystävällinen käyttöliittymämme tekee sen helpoksi kenelle tahansa lähettää raportteja ja osallistua turvallisuuskulttuuriin.",
    faq5Question:
      "Mitä turvallisuusstandardeja NordSafe EHS noudattaa tietojeni suojelemiseksi?",
    faq5Answer:
      "Toteutamme vankan salauksen ja tiukat tiedonhallintakäytännöt (GDPR-yhteensopivat) suojataksemme tietojasi jokaisessa vaiheessa. Tietosi tallennetaan turvallisesti ja pääsyä kontrolloidaan tiukasti rooliperusteisilla käyttöoikeuksilla.",
    footerDescription:
      "Voimaannutamme organisaatioita innovatiivisilla EHS-ratkaisuilla ehkäistäksemme tapauksia, varmistaaksemme säädösten noudattamisen ja suojataksemme sitä mikä on tärkeintä.",
    allRightsReserved: "Kaikki oikeudet pidätetään.",
    cookieSettings: "Evästeasetukset",

    // Core System Capabilities
    coreCapabilitiesTitle: "Järjestelmän ydinominaisuudet",
    capability1: "Tapaus- ja poikkeamahallinta",
    capability2: "Riskiarviointi ja matriisimoottori",
    capability3: "SDS-hallinta ja valvottu pääsy",
    capability4: "Paikan valvonta ja digitaaliset lokit",
    capability5: "Tutkimus ja perimmäisen syyn analyysi",
    capability6: "Analytiikka ja ennakoivat riskitiedot",

    // Pilot Access
    pilotAccessTitle: "Strukturoitu pilottipääsy",
    pilotAccessDescription: "Valitut organisaatiot saavat 30 päivän operatiivisen pääsyn arvioidakseen NordSafe EHS:ää todellisessa ympäristössään.",
    pilotAccessDuring: "Tänä aikana:",
    pilotAccessFeature1: "Täysi ominaisuuksien aktivointi",
    pilotAccessFeature2: "Ohjattu käyttöönotto",
    pilotAccessFeature3: "Järjestelmän suorituskyvyn tarkastelu",
    pilotAccessFeature4: "Räätälöity käyttöönottoehdotus",
    applyForAccess: "Hae pääsyä",
    requestDemo: "Pyydä demoa",
    quickLinks: "Pikalinkit",
    support: "Tuki",
    documentation: "Järjestelmäohjeet",
    helpCenter: "Tukikeskus",
    contactSupport: "Ota yhteyttä tukeen",
    privacyPolicy: "Tietosuojakäytäntö",
    buildingSafer: "Where Innovation Meets ",
    buildingSafer_2: "Sustainability",

    contactUs: "Ota yhteyttä",
    contactDescription:
      "Valmis muuttamaan työpaikkasi turvallisuutta? Ota yhteyttä tiimiimme.",
    getStartedToday: "Aloita tänään",
    yourName: "Nimesi",
    yourEmail: "Sähköpostisi",
    subject: "Aihe",
    yourMessage: "Viestisi",
    optional: "valinnainen",
    enterFullName: "Syötä koko nimesi",
    enterEmailAddress: "Syötä sähköpostiosoitteesi",
    whatCanWeHelp: "Miten voimme auttaa sinua?",
    tellUsMore: "Kerro meille lisää turvallisuushallintatarpeistasi...",
    sendMessage: "Lähetä viesti",
    messageSent: "Viesti lähetetty!",
    messageDescription: "Palaamme asiaan mahdollisimman pian.",
    packagesPlans: "Paketit ja suunnitelmat",
    choosePlan:
      "Valitse täydellinen suunnitelma organisaatiosi turvallisuushallintatarpeisiin",
    mostPopular: "Suosituin",
    pricingGetStarted: "Kirjaudu järjestelmään",
    month: "/kuukausi",

    // Plan Names
    starterPlan: "Aloittaja",
    professionalPlan: "Ammattilainen",
    enterprisePlan: "Yritys",

    // Plan Descriptions
    starterDesc:
      "Aloita strukturoidulla turvallisuudella antamalla tiimillesi mahdollisuus raportoida tapahtumia ja edistää tietoisuutta.",
    professionalDesc:
      "Päivitä turvallisuushallintoasi mukautettavilla työkaluilla, laajennetulla SDS-pääsyllä ja monisivustokattavuudella.",
    enterpriseDesc:
      "Koe täysimittainen EHS-suorituskyky automaatiolla, ennustavilla näkemyksillä ja yritystason kontrollilla.",

    // Additional translations needed
    includesEverything: "Sisältää kaiken NordShieldissa, plus:",
    includesGuardian: "Sisältää kaiken NordGuardianissa, plus:",
    idealSmall:
      "Ihanteellinen: Pienet tiimit tai yhden toimipisteen operaatiot, jotka etsivät yksinkertaisia, tehokkaita EHS-perusteita.",
    idealGrowing:
      "Ihanteellinen: Kasvavat yritykset, jotka tarvitsevat syvempää turvallisuusintegraatioa ja joustavia tiimivälineitä.",
    idealEnterprise:
      "Ihanteellinen: Yritykset ja korkean riskin teollisuudet, jotka vaativat edistyneitä työkaluja, automaatiota ja huippuluokan tukea.",
    nordshieldBasic: "NordShield Perussuoja",
    nordguardianAdvanced: "NordGuardian Kehittynyt suoja",
    nordtitanMaximum: "NordTitan Maksimaalinen kattavuus",
    nordshieldBasicDesc:
      "Aloita rakenteellisella turvallisuudella, anna tiimeille mahdollisuus raportoida tapahtumia ja parantaa pysyvää tietoisuutta.",
    nordguardianAdvancedDesc:
      "Päivitä turvallisuushallintoasi mukautettavilla työkaluilla, laajennetuilla SDS-resursseilla ja monisivustojen kattavuusvaihtoehdoilla",
    nordtitanMaximumDesc:
      "Saavuta täysimittainen EHS-suorituskyky automaatiolla, ennakoivilla näkemyksillä ja yritystason kontrolliratkaisuilla",
    limitedTimeOfferSentence:
      "🎉 Rajoitetun ajan tarjous! Saa mahtava {{percentage}}% alennus seuraavan {{duration}} päivän ajan! Älä jätä väliin! 🚀",
    limitedTime: "Rajoitetun ajan tarjous! Saa mahtava ",
    off: " alennus seuraavan ",
    miss: " päivän ajan! Älä jätä väliin!",
    digitalIncidentReporting:
      "Digitaalinen tapahtumaraportointi ja poikkeamien raportointi",
    basicSafetyChecklists:
      "Perusturvallisuuden tarkistuslistat päivittäiseen käyttöön",
    sdsSearchViewOnly:
      "SDS-haku vain (vain katselutila, ei tiedostojen latauksia)",
    pdfExportEmail: "PDF-raportin vienti ja sähköposti-ilmoitukset",
    singleSiteBasicUser: "Yksittäisen sivuston pääsy perusukaisyhallinnalla",
    userLimit5Admin1: "Käyttäjäraja: Jopa 5 käyttäjää (mukaan lukien 1 admin)",
    customizableRiskAssessments:
      "Mukautettavat riskiarvioinnit riskimatriisilla",
    sdsDownloads10Plus:
      "Jopa 10 SDS-tiedostojen latausta (sekä täysi hakutoiminallisuus)",
    siteMonitoringTasks: "Sivuston seurantatyökalut ja tehtävämääritykset",
    elearning21Modules: "Pääsy kaikkiin 20 EHS e-oppimismoduuliin",
    roleBasedPermissions: "Roolitasoiset käyttäjäoikeudet",
    multiSiteAnalytics: "Monisivuston tuki ja analytiikka",
    emailLiveChatSupport: "Sähköposti- ja live chat -tuki",
    userLimit10Admin2:
      "Käyttäjäraja: Jopa 10 käyttäjää (mukaan lukien 2 adminia)",
    incidentInvestigationTools: "Tapahtumatutkintatykalit juurisyyanalyysilla",
    aiPoweredInsights:
      "AI-voimisteiset turvallisuusnäkemykset ja ennakoivat riskitrendit",
    siteMonitoringTaskAssignments:
      "Sivuston seurantatyökalut ja tehtävämääritykset",
    prioritySupportAccess: "Ensisijainen tuki",
    sdsDownloads20Plus:
      "Jopa 20 SDS-tiedostojen latausta (sekä täysi hakutoiminallisuus)",
    userLimit25Admin5:
      "Käyttäjäraja: Jopa 25 käyttäjää (mukaan lukien 5 adminia)",
    resourcesTitle: "Resurssit ja oivallukset",
    resourcesDescription:
      "Pysy ajan tasalla uusimmista EHS-parhaista käytännöistä, toimialan oivalluksista ja ladattavista resursseista.",
    latestInsights: "Uusimmat oivallukset",
    downloadableResources: "Järjestelmäohjeet",
    readMore: "Lue lisää",
    downloadNow: "Lataa nyt",
    downloadApp: "Lataa sovelluksemme",
    downloadAppDescription:
      "Hanki NordSafe-mobiilisovellus välittömään pääsyyn turvallisuusresursseihin, koulutusmateriaaleihin ja säädöstenmukaiuustyökaluihin.",
    mobileAppTitle: "NordSafe-mobiilisovellus",
    mobileFeature1:
      "Rekisteröi sivustosisäänkäynnit nopeasti ja turvallisesti skannaamalla QR-koodi",
    mobileFeature2: "Reaaliaikainen tapahtumara portointi",
    mobileFeature3:
      "Etsi ja käytä SDS-ainekatalogia välittömästi QR-koodiskannauksella",
    getItOn: "Hanki se",
    availableAllPlatforms: "Saatavilla kaikilla tärkeimmillä alustoilla",

    // Payment Methods
    paymentMethodsTitle: "Maksutavat",
    paymentMethodsDesc:
      "Tarjoamme useita turvallisia ja käteviä maksuvaihtoehtoja tehdäksemme tilauskoostamuksestasi sujuvan ja luotettavan. Voit suorittaa tilauksesi käyttämällä:",
    paymentSecurityNote:
      "Kaikki tapahtumat on salattu ja käsitelty luotettujen maksunvälittäjien kautta, varmistaen että henkilökohtaiset ja taloudelliset tietosi pysyvät suojattuina koko ajan.",

    // Copyrights & Trademarks

    copyrightsTrademarks: "Tekijänoikeudet & Tavaramerkit",
    copyrightNotice: "© 2025 NordSafe EHS. Kaikki oikeudet pidätetään.",
    contentProtection:
      "Kaikki teksti, suunnittelu ja sisältö tällä verkkosivustolla ovat NordSafe EHS:n omaisuutta.",
    trademarkNotice: "Logot ja tavaramerkit ovat niiden omistajien omaisuutta.",

    ourPartners: "Kumppanimme",

    blogPost1Title:
      "Olennaiset turvallisuushallintajärjestelmät nykyaikaisille työpaikoille",
    blogPost1Excerpt:
      "Opi toteuttamaan kattavia turvallisuushallintajärjestelmiä, jotka vähentävät tapauksia ja parantavat työpaikkakulttuuria.",
    blogPost2Title: "Riskiarvioinnin parhaat käytännöt: Täydellinen opas",
    blogPost2Excerpt:
      "Löydä todistettuja menetelmiä perusteellisten riskiarviointien tekemiseen ja tehokkaiden lieventämisstrategioiden kehittämiseen.",
    blogPost3Title:
      "Työntekijöiden turvallisuuskoulutus: Tietoisuuden kulttuurin rakentaminen",
    blogPost3Excerpt:
      "Tutki innovatiivisia lähestymistapoja turvallisuuskoulutukseen, jotka sitouttavat työntekijöitä ja luovat pysyvää käyttäytymismuutosta.",
    safetyManagement: "Turvallisuushallinta",
    training: "Koulutus",
    ehsChecklist: "EHS säädöstenmukaisuustarkistuslista",
    ehsChecklistDesc:
      "Täydellinen tarkistuslista, joka kattaa kaikki olennaiset EHS säädöstenmukaisuusvaatimukset alallesi.",
    sdsSearchGuide: "SDS-haku eri kielillä ja ainekatalogi",
    sdsSearchGuideDesc:
      "Vaiheittainen opas käyttöturvallisuustiedotteiden hakemiseen useilla kielillä ja aineiden oikeaan tallentamiseen.",
    incidentReportGuide: "Tapauksenraporttiopas",
    incidentReportGuideDesc:
      "Vaiheittainen opas oikeaan tapausdokumentointiin ja tutkintamenettelyihin.",
    downloadablePdf: "Ladattava PDF",
    template: "Malli",
    guide: "Opas",

    // Blog page specific translations
    blogsPageTitle: "EHS Tietokeskus",
    blogsPageDescription:
      "Pysy ajan tasalla uusimmista oivalluksista, parhaista käytännöistä ja toimialan trendeistä ympäristö-, terveys- ja turvallisuudenhallinnassa.",
    searchArticles: "Etsi artikkeleita...",
    allCategories: "Kaikki kategoriat",
    noArticlesFound: "Artikkeleita ei löytynyt",
    tryAdjusting: "Yritä säätää hakutermejäsi tai valitsemaasi kategoriaa.",
    loadMoreArticles: "Lataa lisää artikkeleita",
    minRead: "min lukuaika",
    by: "tekijä",

    // Service types
    serviceType: "Palvelutyyppi",
    selectService: "Valitse kiinnostava palvelu",
    urgency: "Prioriteettitaso",
    selectUrgency: "Valitse prioriteettitaso",
    additionalInfo: "Lisätietoja",
    describeChallenges: "Kerro nykyisistä EHS-haasteistasi ja tavoitteistasi",
    requestConsultation: "Pyydä ilmainen konsultaatio",
    riskAssessment: "Sivuston turvallisuusauditoinnit ja tapaustutkimukset",
    safetyTraining: "SDS-hallinta",
    safetyTrainingDesc:
      "Ajan tasalla olevien käyttöturvallisuustiedotteiden (SDS) kehittäminen ja ylläpito säädösten noudattamisen varmistamiseksi. Tarjoamme helpon pääsyn kriittisiin turvallisuustietoihin nopeita, tietoisia reaktioita varten hätätilanteissa.",
    siteEntrancePreTask:
      "Sivuston sisäänkäynti ja tehtävää edeltävä turvallisuus",
    siteEntrancePreTaskDesc:
      "Sisäänkäyntiä edeltävät turvallisuustarkastukset ja tehtäväkohtaiset turvallisuusprotokollat turvallisen sivustopääsyn ja työn valmistelun varmistamiseksi",
    lowPriority: "Matala prioriteetti",
    mediumPriority: "Keskitaso prioriteetti",
    highPriority: "Korkea prioriteetti",
    urgent: "Kiireellinen",
    ourServices: "Palvelumme",
    ourServicesContact: "Turvallisuuspalvelumme",
    quickContact: "Pikayhteydenotto",
    responseTime24h: "24h vastausaika",
    responseTimeBusinessHours: "0800 - 1600 ma - pe",
    requestSubmitted: "Pyyntö lähetetty onnistuneesti!",
    requestSubmittedDesc:
      "Kiitos kiinnostuksestasi EHS-palvelujamme kohtaan. Tiimimme tarkastelee pyyntösi ja ottaa sinuun yhteyttä 24 tunnin sisällä.",
    submitAnother: "Lähetä toinen pyyntö",
    backToHome: "Takaisin kotiin",
    formError: "Lomakevirhe",
    fillRequiredFields: "Täytä kaikki vaaditut kentät",
    consultationRequested: "Konsultaatio pyydetty",
    consultationRequestedDesc:
      "Konsultaatiopyyntösi on lähetetty onnistuneesti. Olemme pian yhteydessä!",

    // Privacy Policy Page
    privacyPolicyTitle: "NordSafe EHS – Tietosuojakäytäntö",
    privacyPolicySubtitle: "Henkilötietojesi suojaaminen",
    privacyTab: "Tietosuojakäytäntö",
    cookieTab: "Evästekäytäntö",
    eulaTab: "Käyttöoikeussopimus",
    termsTab: "Käyttöehdot",

    // Privacy Policy Content
    privacyIntroduction: "Johdanto",
    privacyIntroText:
      'Tämä tietosuojakäytäntö kuvaa, kuinka NordSafe EHS ("NordSafe", "me", "meidän" tai "meitä") kerää, käyttää, tallentaa ja suojaa käyttäjien ("sinun") toimittamia henkilötietoja palvelujemme ja verkkosivumme yhteydessä.',
    purposeDataCollection: "Tiedonkeräyksen tarkoitus",
    purposeDataText: "Keräämme ja käsittelemme henkilötietojasi:",
    purposeList1:
      "Tarjotaksemme pääsyn palveluihimme ja digitaaliseen alustaanme.",
    purposeList2: "Hallitaksemme käyttäjätilejä ja tilauksia.",
    purposeList3:
      "Varmistaksemme turvallisuuden ja lakisääteisten velvoitteiden noudattamisen.",
    purposeList4: "Parantaaksemme palvelujamme, ominaisuuksia ja viestintää.",
    legalBasis: "Oikeudellinen perusta",
    legalBasisText: "Tietojesi käsittely perustuu:",
    legalList1: "Nimenomaiseen suostumukseesi tarvittaessa.",
    legalList2:
      "Sopimukselliseen välttämättömyyteen palvelujemme tarjoamiseksi.",
    legalList3:
      "Lakisääteisiin velvoitteisiin sovellettavien lakien mukaan (esim. GDPR).",
    legalList4:
      "Oikeutettuihin etuihin järjestelmiemme parantamisessa ja turvaamisessa.",
    dataWeCollect: "Keräämämme tiedot",
    dataWeCollectText: "Keräämämme tiedot voivat sisältää:",
    dataList1: "Yhteystiedot (nimi, sähköposti, puhelinnumero)",
    dataList2: "Kirjautumistiedot ja käyttölokit",
    dataList3: "Maksu- ja laskutustiedot",
    dataList4: "Viestintähistoria tuen kanssa",
    dataList5: "Teknistä tietoa, kuten IP-osoite, selaimen tyyppi ja evästeet",
    useOfData: "Tietojen käyttö",
    useOfDataText: "Tietojasi käytetään:",
    useList1: "Tilin luomiseen ja palvelun toimittamiseen",
    useList2: "Maksujen käsittelyyn",
    useList3: "Järjestelmän turvallisuuteen ja suorituskyvyn optimointiin",
    useList4: "Asiakastukeen ja viestintään",
    useList5: "Sääntelyvaatimusten noudattamiseen",
    aiDisclaimer: "Tekolyn (AI) käyttö",
    aiDisclaimerText:
      "Osana palvelujamme voimme käyttää tekolyn työkaluja, mukaan lukien ChatGPT, turvallisuusnäkemysten ja raportoinnin tarjoamiseksi. AI:n tuottama sisältö on vain tukevaa eikä korvaa pätevien ammattilaisten harkintaa. Kaikki tulokset on tarkistettava ja validoitava ammattilaisen toimesta ennen käyttöä.",
    dataRetention: "Tietojen säilytys",
    dataRetentionText:
      "Säilytämme henkilötietoja niin kauan kuin on tarpeen yllä kuvattujen tarkoitusten toteuttamiseksi tai lain mukaan vaaditaan. Jos tilisi peruutetaan, säilytämme tietosi enintään 3 kuukautta, jonka jälkeen ne poistetaan pysyvästi, ellei laki muuta vaadi.",
    withdrawalRights:
      "Huomaa, että digitaalisille tilauksille kuluttajilla on yleensä lakisääteinen 14 päivän peruutusoikeus Norjan peruutuslain (Angrerettloven) mukaan. Jos valitset välittömän pääsyn palveluihimme ja nimenomaisesti luovut tästä oikeudesta, tilausmaksut eivät ole hyvitettävissä pääsyn myöntämisen jälkeen.",
    dataSharing: "Tietojen jakaminen",
    dataSharingText:
      "Emme myy henkilötietojasi. Voimme kuitenkin jakaa tietojasi:",
    sharingList1:
      "Luotettujen kolmannen osapuolen palveluntarjoajien kanssa (esim. maksujen käsittelijät, hosting-palvelut)",
    sharingList2: "Laillisten viranomaisten kanssa, jos laki niin vaatii",
    sharingList3: "Kumppanien kanssa vain nimenomaisella suostumuksellasi",
    sharingNote:
      "Kaikki kolmannet osapuolet ovat velvollisia yläpitämään luottamuksellisuutta ja noudattamaan tietosuojastandardeja.",
    yourRights: "Oikeutesi",
    yourRightsText: "Sinulla on oikeus:",
    rightsList1: "Päästä tietoihisi",
    rightsList2: "Pyytää korjausta tai poistoa",
    rightsList3: "Perää suostumus milloin tahansa",
    rightsList4: "Tehdä valitus paikalliselle tietosuojaviranomaiselle",
    rightsContact:
      "Pyyntöjä varten, ota yhteyttä: ahmad.alhaffar@nordsafe-ehs.com",
    dataSecurity: "Tietoturva",
    dataSecurityText:
      "Toteutamme asianmukaiset tekniset ja organisatoriset toimenpiteet henkilötietojesi turvaamiseksi, mukaan lukien salaus, käyttöoikeuksien hallinta ja valvonta.",
    crossBorderTransfers: "Rajat ylittävät siirrot",
    crossBorderText:
      "Emme siirrä henkilötietoja ETA-alueen ulkopuolelle, ellei riittäviä suojatoimenpiteitä ole käytössä GDPR-säädösten mukaisesti.",
    policyUpdates: "Käytännön päivitykset",
    policyUpdatesText:
      "Tätä käytäntöä voidaan päivittää ajoittain. Uusin versio on aina saatavilla verkkosivustollamme päivitetyllä voimaantulopiivämäärällä.",
    consumerRights:
      "Kuluttajan oikeuksien huomautus: Mikään tässä tietosuojakäytännössä ei saa syrjäyttää tai rajoittaa lakisääteisiä kuluttajaoikeuksiasi Suomen tai EU:n lain mukaan.",
    contactInformation: "Yhteystiedot",
    contactText:
      "Tätä tietosuojakäytäntöä koskevissa kysymyksissä, ota yhteyttä:",
    companyName: "NordSafe EHS",
    companyAddress: "Sagbråtan, 2740 Roa, Norja",
    companyEmail: "support@nordsafe-ehs.com",
    companyPhone: "(+47) 477 39 298",
    getStartedTitle: "Varaa ilmainen konsultaatiosi",
    // Cookie Policy Content
    cookieIntroduction: "Johdanto",
    cookieIntroText:
      'Tämä evästrekäytäntö selittää, kuinka NordSafe EHS ("me", "meitä" tai "meidän") käyttää evästeitä ja vastaavia teknologioita tunnistaakseen sinut, kun vierailet verkkosivustollamme osoitteessa https://nordsafe-ehs.com.',
    whatAreCookies: "Mitä evästeet ovat?",
    whatAreCookiesText:
      "Evästeet ovat pieniä tekstitiedostoja, jotka sijoitetaan laitteellesi auttamaan verkkosivustoa toimimaan tehokkaasti ja personoimaan kokemuksesi. Niitä voidaan käyttää myös analytiikka- ja mainostarkoituksiin.",
    typesOfCookies: "Käyttämämme evästetyypit",
    essentialCookies:
      "Välttämättömät evästeet: Vaaditaan sivuston toimivuuteen.",
    functionalCookies:
      "Toiminnalliset evästeet: Mahdollistavat personoinnin ja asetukset.",
    analyticsCookies:
      "Analytiikkaevästeet: Auttavat ymmärtämään sivuston käyttöä.",
    marketingCookies:
      "Markkinointievästeet: Tarjoavat asiaankuuluvia mainoksia.",
    cookieLegalBasis: "Oikeusperuste",
    cookieLegalText:
      "Välttämättömiä evästeitä käytetään oikeutetun etumme perusteella toimivan verkkosivuston tarjoamiseksi. Kaikkia muita evästeitä (toiminnalliset, analytiikka, markkinointi) käytetään vain nimenomaisella suostumuksellasi GDPR:n ja ePrivacy-direktiivin mukaisesti.",
    controlCookies: "Kuinka voit hallita evästeitä",
    controlCookiesText:
      "Voit hallita asetuksiasi evästesuostumuksen hallintapaneelin kautta, valita hyväksyä tai hylkää evästekategorioita. Voit myös muuttaa selaimen asetuksia estaa tai poistaa evästeet.",
    cookieNote:
      "Huomaa: joidenkin evästeiden esto voi rajoittaa verkkosivuston toiminnallisuutta.",
    thirdPartyCookies: "Kolmannen osapuolen evästeet",
    thirdPartyCookiesText:
      "Jotkin kolmannen osapuolen palvelut (kuten analytiikkatarjoajat) voivat asettaa evästeitä vuorovaikutuksessasi sivustomme kanssa. Nämä tahot voivat kerätä tietoja toiminnastasi eri verkkosivustoilla.",
    cookieDataCollected: "Kerätyt tiedot",
    cookieDataText:
      "Evästeet voivat kerätä: IP-osoitteen, laitteen tyypin, selaimen version, vieraillut sivut ja suoritetut toiminnot, viittaavat URL:t. Emme käytä evästeitä tunnistamaan sinua suoraan.",
    cookieRetention: "Säilytys",
    cookieRetentionText:
      "Evästeet voivat olla istuntopohjaisia (poistetaan selaimen sulkeutuessa) tai pysyviä (tallennettu vanhenemiseen tai manuaaliseen poistoon asti).",
    cookieUpdates: "Päivitykset",
    cookieUpdatesText:
      "Voimme päivittää tätä evästekäytäntöä ajoittain. Tarkista tämä sivu säännöllisesti muutosten varalta.",

    // EULA Content
    eulaAgreement: "SOPIMUSEHTOJEN HYVÄKSYMINEN",
    eulaAgreementText:
      'Tämä loppukäyttäjälisenssisopimus ("Sopimus") on juridinen sopimus sinun ("Käyttäjä", "sinun") ja NordSafe EHS:n ("Yhtiö", "me", "meidän", "meitä") välillä NordSafe-ohjelmistoalustan ja siihen liittyvien palvelujen (yhdessä "Sovellus") käytöstä.',
    eulaAgreementText2:
      "Käyttämällä, lataamalla, asentamalla tai käyttämällä Sovellusta hyväksyt olevasi sidottu tämän Sopimuksen ehtoihin. Jos et hyväksy näitä ehtoja, älä asenna tai käytä Sovellusta.",
    eulaLicense: "LISENSSIN MYÖNTÖ",
    eulaLicenseText:
      "Myönnämme sinulle rajoitetun, ei-yksinomaisen, siirtokelvoton, peruutettavan lisenssin käyttää Sovellusta ainoastaan sisäiseen liiketoiminta- tai henkilökohtaiseen käyttöön tämän Sopimuksen mukaisesti.",
    eulaSubscription: "TILAUS, MAKSUT JA UUDISTAMINEN",
    eulaSubscriptionText:
      "Sovellus tarjotaan tilauspohjaisesti kuukausittaisilla tai vuosittaisilla laskutussuunnitelmilla.",
    eulaSubscriptionList1: "Kaikki tilaukset laskutetaan etukäteen.",
    eulaSubscriptionList2:
      "Tilaukset uudistuvat automaattisesti, ellei niitä peruuteta ennen seuraavaa laskutuskiertoa.",
    eulaSubscriptionList3:
      "Olet vastuussa tilauksesi hallinnasta tiliasetusten kautta.",
    eulaRefunds: "HYVITYKSET JA TIETOJEN SÄILYTYS",
    eulaRefundsText: "Ostamalla NordSafe-tilauksen hyväksyt seuraavat ehdot:",
    monthlySubscriptions: "Kuukausitilaukset:",
    monthlyText:
      "Kaikki kuukausitilausten maksut eivät ole hyvitettävissä, vaikka ne peruutettaisiin ennen laskutuskauden päättymistä.",
    annualSubscriptions: "Vuositilaukset:",
    annualText:
      "Kun maksu on suoritettu vuosisuunnitelmasta, tilausta ei voi peruuttaa tai hyvittää. Sitoudut koko 12 kuukauden jaksoon.",
    withdrawalRightsEula: "Peruutusoikeudet ja luopuminen:",
    withdrawalEulaText:
      "Norjan peruutuslain (Angrerettloven) mukaisesti kuluttajilla on normaalisti 14 päivän peruutusoikeus verkkopalveluille. Valitsemalla välitön pääsy palveluihimme suostut nimenomaisesti luopumaan tästä peruutusoikeudesta. Tilausmaksut eivät siksi ole hyvitettävissä pääsyn myöntämisen jälkeen.",
    dataRetentionEula: "Tietojen säilytys peruutuksen jälkeen:",
    dataRetentionEulaText:
      "Jos tilauksesi peruutetaan tai päättyy, NordSafe EHS säilyttää tilitietosi 3 kuukautta. Tämän jakson jälkeen tietosi poistetaan pysyvästi, ellei tilausta aktivoida uudelleen.",
    eulaRestrictions: "RAJOITUKSET",
    eulaRestrictionsText: "Suostut olemaan:",
    restrictionsList1: "Purkamatta, kääntämättä tai muokkaamatta Sovellusta.",
    restrictionsList2:
      "Käyttämättä Sovellusta laittomiin tai luvattomiin tarkoituksiin.",
    restrictionsList3:
      "Jakamatta tiliäsi tai lisenssiäsi kolmansien osapuolien kanssa.",
    restrictionsList4:
      "Kopioimatta tai jäljentämättä Sovellusta paitsi nimenomaisesti sallittuna.",
    intellectualProperty: "HENKILÖKOHTAINEN OMAISUUS",
    intellectualPropertyText:
      "Kaikki oikeudet, omistusoikeudet ja edut Sovelluksessa, mukaan lukien sen sisältö, koodi, suunnittelu ja tavaramerkit, pysyvät NordSafen tai sen lisenssien antajien omaisuutena. Tämä Sopimus ei anna sinulle omistusoikeuksia minkäänlaisiin henkilökohtaisiin oikeuksiin.",
    eulaTermination: "IRTISANOMINEN",
    eulaTerminationText:
      "Voimme keskeyttaa tai lopettaa pääsysi Sovellukseen millä tahansa hetkellä, ilmoituksella tai ilman, tämän Sopimuksen rikkomisen vuoksi. Irtisanomisen yhteydessä sinun on lopetettava Sovelluksen käyttö ja poistettava kaikki kopiot laitteiltasi.",
    disclaimerWarranties: "TAKUUVASTUU",
    disclaimerWarrantiesText:
      'Sovellus tarjotaan "sellaisenaan" ja "saatavuuden mukaan". Emme anna takuita luotettavuudesta, saatavuudesta tai soveltuvuudesta tarkoituksiisi. Käyttö omalla vastuullasi.',
    aiDisclaimerEula: "AI-vastuuvapautuslauseke",
    aiDisclaimerEulaText:
      "Jotkin Sovelluksen ominaisuudet voivat tukeutua tekolyn työkaluihin, mukaan lukien ChatGPT, näkemysten tai suositusten tuottamiseksi. Tällaisia tuloksia tarjotaan vain tiedotustarkoituksiin ja pätevien ammattilaisten on tarkistettava ne. NordSafe EHS ei ota vastuuta päätöksistä, jotka tehdään yksinomaan tekolyn tuottaman sisällön perusteella.",
    limitationLiability: "VASTUUN RAJOITUS",
    limitationLiabilityText:
      "Lain sallimassa laajuudessa NordSafe ei ole vastuussa välillisistä, satunnaisista, erityisistä tai seuraamuksellisista vahingoista, mukaan lukien tietojen menetys, vaikka olimme tietoisia mahdollisuudesta.",
    governingLaw: "SOVELLETTAVA LAKI JA TUOMIOVALTA",
    governingLawText:
      "Tätä Sopimusta hallitaan ja tulkitaan Norjan lakien mukaisesti. Mahdolliset riidat ratkaistaan Oslon tuomioistuimissa.",
    consumerRightsEula:
      "Kuluttajan oikeudet: Mikään tässä Sopimuksessa ei saa ohittaa tai rajoittaa lakisääteisiä kuluttajansuojan oikeuksiasi Suomen tai EU:n lain mukaan.",

    // Terms and Conditions Content
    termsAgreement: "SOPIMUS OIKEUDELLISISTA EHDOISTAMME",
    termsAgreementText:
      'Olemme NordSafe EHS ("Yhtiö", "me", "meitä", "meidän"). Operoimme Palveluja sekä muita liittyviä tuotteita ja palveluja, jotka viittaavat tai linkittävät näihin oikeudellisiin ehtoihin ("Oikeudelliset Ehdot") (yhdessä "Palvelut").',
    termsContactText:
      "Voit ottaa meihin yhteyttä puhelimitse numeroon (+47) 477 39 298, sähköpostitse osoitteeseen support@nordsafe-ehs.com tai postitse osoitteeseen Sagbråtan, 2740 Roa, Norja.",
    termsBindingText:
      'Nämä Oikeudelliset Ehdot muodostavat oikeudellisesti sitovan sopimuksen sinun, joko henkilökohtaisesti tai yhteisn toimesta ("sinun"), ja NordSafe EHS:n välillä koskien pääsyäsi ja käyttöäsi Palveluihin. Hyväksyt, että käyttämällä Palveluja olet lukenut, ymmärtänyt ja hyväksynyt olevasi sidottu kaikkiin näihin Oikeudellisiin Ehtoihin. JOS ET HYVÄKSY KAIKKIA NÄITÄ OIKEUDELLISIA EHTOJA, SINULLA ON NIMENOMAISESTI KIELLETTY KÄYTTÄÄ PALVELUJA JA SINUN ON LOPETETTAVA KÄYTTÖ VÄLITTÖMÄSTI.',
    termsChangesText:
      'Pidätämme oikeuden harkintamme mukaan tehdä muutoksia näihin Oikeudellisiin Ehtoihin millä tahansa hetkellä ja mistä tahansa syystä. Ilmoitamme muutoksista päivittämällä "Viimeksi päivitetty" -päivämäärän ja luovut oikeudesta saada erityistä ilmoitusta jokaisesta muutoksesta. On sinun vastuullasi tarkistaa nämä Oikeudelliset Ehdot säännöllisesti pysyaksesi ajan tasalla päivityksistä.',
    ourServicesTerms: "PALVELUMME",
    ourServicesText:
      "Palveluja käytettäessä annetut tiedot eivät ole tarkoitettu jaettavaksi tai käytettäviksi minkään henkilön tai yhteistä toimesta millään lainkiaykällä tai maassa, jossa tällainen jakaminen tai käyttö olisi lain tai määräysten vastaista tai aiheuttaisi meille rekisteröintivelvoitteen kyseisessä lainkiaykesssä tai maassa.",
    intellectualPropertyRights: "HENKILÖKOHTAISET OIKEUDET",
    intellectualPropertyRightsText:
      'Olemme omistajia tai lisenssinhaltjoita kaikkiin henkilökohtaisiin oikeuksiin Palveluissamme, mukaan lukien kaikki lähdekoodi, tietokannat, toiminnallisuus, ohjelmistot, verkkosivustojen suunnittelu, ääni, video, teksti, valokuvat ja grafiikka Palveluissa (yhdessä "Sisältö") sekä tavaramerkit, palvelumerkit ja logot, jotka sisältyvät siihen ("Merkit").',
    userRepresentations: "KÄYTTÄJÄN VAKUUTUKSET",
    userRepresentationsText:
      "Käyttämällä Palveluja vakuutat ja takaat, että sinulla on oikeudellinen kelpoisuus ja hyväksyt noudattaa näitä Oikeudellisia Ehtoja.",
    prohibitedActivities: "KIELLETYT TOIMINNOT",
    prohibitedActivitiesText:
      "Et saa käyttää Palveluja muihin tarkoituksiin kuin niihin, joihin teemme Palvelut saataville. Palveluja ei saa käyttää kaupallisiin tarkoituksiin paitsi niissä, jotka olemme erityisesti hyväksyneet.",
    servicesManagement: "PALVELUJEN HALLINTA",
    servicesManagementText:
      "Pidätämme oikeuden, mutta emme ole velvollisia: (1) valvomaan Palveluja näiden Oikeudellisten Ehtojen rikkomisen varalta; (2) ryätymään asianmukaisiin oikeudellisiin toimiin keitä tahansa vastaan, jotka harkintamme mukaan rikkovat lakia tai näitä Oikeudellisia Ehtoja; (3) poistamaan Palveluista tai muuten poistamaan käytöstä kaikki tiedostot ja sisällön, jotka ovat liian suuria tai jollakin tavalla kuormittavia järjestelmillemme.",
  },

  fr: {
    consultation_note:
      "Veuillez noter : les consultations sont actuellement disponibles en anglais",
    // Navigation
    home: "Accueil",
    services: "Services",
    about: "À propos",
    whyUs: "Pourquoi nous",
    pricing: "Tarifs",
    ourValues: "Nos Valeurs",
    blogs: "Blogs",
    documents: "Instructions Système",
    privacyPolicyNav: "Politique de Confidentialité",

    whatWeOffer: "Inspection professionnelle de sécurité sur site",
    whatWeOffer_p1: "Nos services d'inspection de site complets garantissent que votre lieu de travail respecte toutes les réglementations environnementales, sanitaires et de sécurité. Nous effectuons des inspections approfondies qui identifient les risques potentiels, évaluent la conformité aux normes de sécurité locales et internationales, et fournissent des recommandations détaillées pour des améliorations.",
    whatWeOffer_p2_1: "Chaque inspection est réalisée par des professionnels SST possédant une vaste expérience dans de multiples secteurs. Nous utilisons des techniques d'inspection avancées et des outils numériques pour documenter les résultats, garantissant qu'aucun élément n'est négligé. Nos inspections de site complètent nos",
    whatWeOffer_p2_2: "services d'évaluation des risques",
    whatWeOffer_p2_3: "pour fournir une évaluation de sécurité complète de votre lieu de travail.",

    whatWeOffer_p3_1: "Suite à chaque inspection, nous fournissons des rapports comprenant des recommandations en matière de sécurité chimique. Pour les organisations manipulant des matières dangereuses, nous recommandons d'intégrer nos",
    whatWeOffer_p3_2: "solutions de gestion des FDS",
    whatWeOffer_p3_3: "pour maintenir une documentation de sécurité chimique conforme.",

    benefit_title_1 : "Inspections complètes",
    benefit_title_2 : "Rapports détaillés",
    benefit_title_3 : "Identification des risques",
    key_benefits_title: "Avantages clés",
    benefit_description_1: "Évaluation approfondie des normes de sécurité en milieu de travail et des exigences de conformité",
    benefit_description_2: "Documentation détaillée des constatations avec des recommandations actionnables",
    benefit_description_3: "Détection proactive des dangers potentiels avant qu'ils ne deviennent des incidents",
    sa_cta_title: "Prêt à programmer votre inspection de site?",
    sa_cta_description: "Contactez-nous dès aujourd'hui pour réserver une inspection de sécurité complète sur site et vous assurer que votre lieu de travail répond à toutes les exigences réglementaires.",
    // language names
    english: "English",
    norwegian: "Norsk",
    german: "Deutsch",
    danish: "Dansk",
    swedish: "Svenska",
    finnish: "Suomi",
    frensh: "français",
    enterEmail: "Saisissez votre adresse e-mail",
    // Hero
    heroTitle: "Votre partenaire pour construire un",
    saferFuture: "avenir plus sûr",
    heroDescription:
      "Nous dotons les organisations de solutions EHS innovantes pour prévenir les incidents, assurer la conformité et protéger l'essentiel, en favorisant une culture où la sécurité est la responsabilité de tous.",
    heroGetStarted: "Commencer",
    RegisterButton: "Démarrez votre parcours sécurité",
    scroll: "Défiler",

    // Services
    servicesTitle: "Nos Services de Garantie de Sécurité",
    servicesDescription:
      "Nous fournissons des solutions de sécurité qui vont au-delà de la simple conformité, protégeant votre personnel, sécurisant vos actifs et instaurant une culture d'excellence en matière de sécurité dans toute votre organisation. Nos services sont conçus pour répondre à vos besoins opérationnels uniques tout en vous maintenant en avance sur les réglementations du secteur.",
    siteAuditsTitle:
      "Inspections de sécurité sur site & Enquêtes sur incidents",
    siteAuditsDesc:
      "Évaluations approfondies sur site et enquêtes sur incidents pour identifier les dangers, évaluer les risques et déterminer les causes profondes. Chaque mission inclut un plan d'action priorisé pour des améliorations immédiates et à long terme en matière de sécurité.",
    sdsManagementTitle: "Gestion des SDS",
    sdsManagementDesc:
      "Élaboration et maintenance de Fiches de Données de Sécurité (FDS) à jour pour assurer la conformité réglementaire. Nous garantissons un accès facile aux informations de sécurité critiques pour une réponse rapide et éclairée en cas d'urgence.",
      what_we_offer_title: "Solutions complètes de gestion SDS",
      what_we_offer_p1: "Notre système de gestion des Fiches de Données de Sécurité (FDS/SDS) simplifie la conformité en matière de sécurité chimique. Nous fournissons une solution complète pour stocker, organiser et accéder aux informations de sécurité critiques concernant les matières dangereuses utilisées sur votre lieu de travail.",
      what_we_offer_p2: "Avec notre plateforme, vous pouvez maintenir une bibliothèque à jour de documents SDS, assurer la conformité avec les réglementations GHS et REACH, et fournir un accès instantané aux informations de sécurité à vos membres d'équipe quand ils en ont besoin.",
      what_we_offer_p3_1: "Notre gestion SDS s'intègre parfaitement avec les ",
      what_we_offer_link_3: "évaluations des risques professionnels",
      what_we_offer_p3_2: " pour fournir une gestion complète des risques chimiques.",
      what_we_offer_p4_1: "Notre système suit automatiquement les révisions SDS, envoie des alertes pour les documents obsolètes et génère des rapports de conformité, vous faisant gagner du temps et réduisant le risque de violations réglementaires. Associez cela à des ",
      what_we_offer_link_4: "audits de sécurité sur site",
      what_we_offer_p4_2: " réguliers pour assurer une conformité EHS complète dans toute votre organisation.",

      platform_features_title: "Fonctionnalités de la plateforme",
      sds_mng_title_1: "Base de données centralisée",
      sds_mng_content_1: "Accédez à toutes vos Fiches de Données de Sécurité depuis une plateforme sécurisée et basée sur le cloud",
      sds_mng_title_2: "Recherche rapide",
      sds_mng_content_2: "Trouvez la FDS exacte dont vous avez besoin en quelques secondes avec une fonctionnalité de recherche puissante",
      sds_mng_title_3: "Suivi de la conformité",
      sds_mng_content_3: "Les mises à jour automatiques garantissent que votre bibliothèque SDS est toujours conforme aux dernières réglementations",
      sds_cta_title: "Simplifiez votre gestion SDS dès aujourd'hui",
      sds_cta_description: "Démarrez avec notre plateforme de gestion SDS complète et assurez-vous que la sécurité chimique de votre lieu de travail est toujours conforme.",
      contact_us_button: "Contactez-nous",
      view_all_services_button: "Voir tous les services",

      riskAssessmentTitle:
      "Listes de contrôle de sécurité & Évaluation des risques",
    riskAssessmentDesc:
      "Listes de contrôle de sécurité quotidiennes sur mesure et évaluations des risques approfondies adaptées à vos opérations. Ces outils permettent à votre équipe d'identifier proactivement les dangers, de réduire les risques et de prévenir les incidents avant qu'ils ne surviennent, renforçant ainsi la culture de sécurité à tous les niveaux de votre organisation.",

      eras_title:"Services d'évaluation des risques par des experts",
      eras_p1:"Nos services complets d'évaluation des risques aident les organisations à identifier, évaluer et contrôler les dangers sur le lieu de travail avant qu'ils ne se transforment en incidents. Nous suivons des méthodes internationalement reconnues, y compris les normes ISO 45001 et OHSAS 18001.",
      eras_p2_1:"Nos évaluateurs de risques travaillent en étroite collaboration avec votre équipe pour comprendre vos défis opérationnels uniques. Nous réalisons des inspections détaillées du lieu de travail, analysons les processus de travail, consultons les employés et examinons l'historique des incidents pour établir un profil de risque complet. Pour une évaluation complète des installations, envisagez de planifier des ",
      eras_link_1:"inspections de sécurité professionnelles sur site",
      eras_p2_2:"en parallèle avec votre évaluation des risques.",
      eras_p3_1:"Le résultat est un rapport d'évaluation des risques détaillé qui hiérarchise les dangers en fonction de leur gravité et de leur probabilité, et fournit des recommandations pratiques et rentables pour l'atténuation des risques. Les organisations travaillant avec des produits chimiques dangereux devraient également mettre en œuvre notre ",
      eras_link_2:"système de gestion SDS",
      eras_p3_2:"pour assurer une conformité complète en matière de sécurité chimique. Nous proposons également un soutien continu pour aider à mettre en œuvre les mesures de contrôle et surveiller leur efficacité.",

      ra_process_title: "Notre processus d'évaluation des risques",
      ra_title_1: "Identification des dangers",
      ra_content_1: "Identification systématique des dangers sur le lieu de travail dans tous les domaines opérationnels",
      ra_title_2: "Analyse des risques",
      ra_content_2: "Évaluation quantitative et qualitative des risques identifiés et de leur impact potentiel",
      ra_title_3: "Mesures de contrôle",
      ra_content_3: "Développement de stratégies efficaces pour éliminer ou minimiser les risques sur le lieu de travail",
      ra_cta_title: "Protégez votre lieu de travail avec une évaluation des risques par des experts",
      ra_cta_description: "Planifiez une consultation avec nos spécialistes en évaluation des risques pour identifier et atténuer efficacement les dangers sur le lieu de travail.",
      schedule_consultation_button: "Planifier une consultation",

    // About
    aboutTitle: "À propos de NordSafe EHS",

    aboutQuote:
      "Chez NordSafe EHS, nous croyons que la sécurité n'est pas seulement une exigence légale, c'est une culture qui doit être intégrée à chaque lieu de travail. Nous fournissons un système intelligent et tout-en-un pour gérer les processus environnementaux, sanitaires et de sécurité, combinant des outils numériques avancés, des vidéos de sensibilisation et des rapports en temps réel pour aider les entreprises à prévenir les incidents avant qu'ils ne se produisent et à assurer la conformité avec les normes internationales.",

    // plans
    nordshieldFeatures:
      " Signalement numérique des incidents & écarts &&& Listes de contrôle de sécurité de base pour un usage quotidien &&& Recherche SDS uniquement (visualisation seule, pas de téléchargement de fichiers) &&& Export de rapports PDF & notifications par e-mail &&& Limite d'utilisateurs : Jusqu'à 10 utilisateurs (dont 2 Admin) &&& Idéal pour : Petites équipes ou opérations sur site unique cherchant des fondamentaux EHS simples et efficaces. &&& Support par e-mail et chat en direct.",
    nordguardianFeatures:
      "Comprend tout ce qui est dans NordShield, plus : &&& Évaluations des risques personnalisables avec matrice des risques. &&& Jusqu'à 10 téléchargements de fichiers SDS (plus la fonctionnalité de recherche complète). &&& Outils de surveillance de site et attributions de tâches. &&& Accès à tous les 20 modules d'e-learning EHS. &&& Permissions utilisateur basées sur les rôles. &&& Support par e-mail et chat en direct. &&& Limite d'utilisateurs : Jusqu'à 25 utilisateurs (dont 5 Admins). &&& Idéal pour : Entreprises en croissance ayant besoin d'une intégration plus poussée de la sécurité et d'outils d'équipe flexibles. &&& Insights de sécurité alimentés par l'IA et tendances prédictives des risques.",
    nordtitanFeatures:
      "Comprend tout ce qui est dans NordGuardian, plus : &&& Outils d'enquête sur les incidents avec analyse des causes profondes &&& Insights de sécurité alimentés par l'IA et tendances prédictives des risques &&& Outils de surveillance de site et attributions de tâches &&& Support prioritaire &&& Jusqu'à 20 téléchargements de fichiers SDS (plus la fonctionnalité de recherche complète) &&& Limite d'utilisateurs : Jusqu'à 50 utilisateurs (dont 10 Admins) &&& Idéal pour : Entreprises et industries à haut risque nécessitant des outils avancés et un support de premier ordre. &&& Support par e-mail et chat en direct.",

    nordshieldDescription:
      "Commencez avec une sécurité structurée en permettant à votre équipe de signaler des incidents et de promouvoir la sensibilisation.",
    nordguardianDescription:
      "Améliorez votre gestion de la sécurité avec des outils personnalisables, un accès SDS étendu et une couverture multi-sites.",
    nordtitanDescription:
      "Expérimentez une performance EHS à grande échelle avec l'automatisation, des insights prédictifs et un contrôle de niveau entreprise.",

    aboutDescription:
      "Des petites entreprises aux entreprises mondiales, nous fournissons des solutions flexibles et personnalisables qui habilitent les équipes dans tous les secteurs, avec une vision claire pour des lieux de travail plus sûrs et plus durables.",
    aboutTagline:
      "Avec NordSafe EHS, la sécurité n'est pas seulement gérée, elle est maîtrisée.",
    ourMission: "Notre Mission",
    missionDescription:
      "Chez NordSafe EHS, nous croyons que chaque travailleur devrait rentrer chez lui en sécurité et en bonne santé à la fin de chaque journée. Notre mission est de fournir des solutions de sécurité innovantes et pratiques qui non seulement respectent les réglementations, mais établissent constamment des normes plus élevées pour la sécurité au travail dans tous les secteurs.",
    aboutValues: "Nos Valeurs",
    safetyFirst: "La Sécurité d'Abord, Toujours",
    safetyFirstDesc:
      "Chaque action que nous entreprenons est guidée par l'engagement de protéger des vies.",
    excellence: "L'Excellence dans l'Exécution",
    excellenceDesc:
      "Nous fournissons des solutions de sécurité fiables, efficaces et tournées vers l'avenir.",
    partnership: "Partenariat & Collaboration",
    partnershipDesc:
      "Nous travaillons main dans la main avec les clients pour créer des lieux de travail plus sûrs et plus solides.",
    improvement: "Amélioration Continue",
    improvementDesc:
      "Nous affinons constamment nos processus pour nous adapter aux besoins de sécurité en évolution.",
    safetyStandards: "Nos Normes de Sécurité",

    safetyStandardsDesc:
      "Chez NordSafe EHS, notre travail est guidé par les meilleures pratiques internationalement reconnues et aligné sur le référentiel du système de management de la santé et de la sécurité au travail ISO 45001. Nous mettons en œuvre une gestion proactive des risques pour prévenir les incidents avant qu'ils ne se produisent et favorisons une culture de sensibilisation à la sécurité parmi toutes les parties prenantes. Nous veillons à ce que nos protocoles de sécurité respectent ou dépassent les exigences légales et sectorielles, et nous révisons et améliorons régulièrement nos systèmes pour suivre le rythme des risques et technologies émergents.",
    // proactiveRisk:
    //   "• Implement proactive risk management to prevent incidents before they happen.",
    // safetyCulture:
    //   "• Foster a culture of safety awareness among all stakeholders.",
    // protocolsCompliance:
    //   "• Ensure our safety protocols meet or exceed both legal and industry requirements.",
    // reviewImprove:
    //   "• Regularly review and improve our systems to keep pace with emerging risks and technologies.",

    // Why Choose Us
    whyChooseTitle: "Pourquoi Choisir NordSafe EHS",
    empowerWorkforce: "Responsabilisez Votre Personnel",
    empowerDesc:
      "Favorisez une culture où chaque employé contribue activement à la sécurité et à la conformité, en simplifiant les exigences ISO 45001.",
    boostEfficiency: "Boostez l'Efficacité Opérationnelle",
    boostDesc:
      "Éliminez la paperasserie et le temps perdu en remplaçant les processus manuels par des flux de travail automatisés et des données de sécurité centralisées.",
    enhanceRisk: "Améliorez la Conscience du Risque",
    enhanceDesc:
      "Identifiez les dangers potentiels tôt grâce à des évaluations proactives, des signalements transparents et une communication claire des risques sur le lieu de travail.",
    stayCompliant: "Restez Conformes en Toute Confiance",
    stayDesc:
      "Maintenez des registres prêts pour l'inspection tout en alignant votre organisation sur les normes évolutives et les obligations réglementaires en matière de sécurité.",

    // FAQ
    faqTitle: "Questions Fréquemment Posées",
    faqDescription:
      "Obtenez des réponses aux questions les plus courantes sur NordSafe EHS",
    faq1Question: "Comment accéder à NordSafe EHS et démarrer rapidement ?",
    faq1Answer:
      "Nous fournissons des étapes d'intégration claires et un support continu pour assurer une transition fluide et confiante vers la plateforme. Notre équipe vous guidera tout au long du processus de configuration et fournira une formation pour que votre équipe soit opérationnelle rapidement.",
    faq2Question:
      "NordSafe EHS est-il compatible avec tous les appareils et navigateurs ?",
    faq2Answer:
      "Oui ! La conception responsive de NordSafe garantit un accès transparent, que vous soyez sur un ordinateur de bureau, une tablette ou un smartphone. Notre plateforme fonctionne sur tous les navigateurs et systèmes d'exploitation modernes.",
    faq3Question:
      "Comment NordSafe EHS peut-il aider mon organisation à rester prête pour les audits ?",
    faq3Answer:
      "NordSafe EHS organise toute la documentation de sécurité, les dossiers de formation et les rapports d'incidents dans un système centralisé et consultable. Cela rend les inspections simples et sans stress, garantissant que vous disposez toujours de la documentation nécessaire à la conformité.",
    faq4Question:
      "Tous les employés peuvent-ils signaler des problèmes de sécurité ?",
    faq4Answer:
      "Absolument. NordSafe EHS permet à chaque employé de contribuer à la sécurité au travail en signalant les dangers et les incidents en quelques clics. Notre interface conviviale facilite la soumission de rapports et la participation à la culture de sécurité pour tous.",
    faq5Question:
      "Quelles normes de sécurité NordSafe EHS suit-il pour protéger mes données ?",
    faq5Answer:
      "Nous mettons en œuvre un chiffrement robuste et des politiques de gouvernance des données strictes (conformes au RGPD) pour protéger vos informations à chaque étape. Vos données sont stockées en toute sécurité et l'accès est strictement contrôlé par des permissions basées sur les rôles.",

    // Footer
    footerDescription:
      "Nous dotons les organisations de solutions EHS innovantes pour prévenir les incidents, assurer la conformité et protéger l'essentiel.",
    allRightsReserved: "Tous droits réservés.",
    cookieSettings: "Paramètres des cookies",

    // Core System Capabilities
    coreCapabilitiesTitle: "Capacités principales du système",
    capability1: "Gestion des incidents et des écarts",
    capability2: "Évaluation des risques et moteur matriciel",
    capability3: "Gestion SDS et accès contrôlé",
    capability4: "Surveillance du site et journaux numériques",
    capability5: "Enquête et analyse des causes profondes",
    capability6: "Analytique et informations prédictives sur les risques",

    // Pilot Access
    pilotAccessTitle: "Accès pilote structuré",
    pilotAccessDescription: "Les organisations sélectionnées reçoivent un accès opérationnel de 30 jours pour évaluer NordSafe EHS dans leur environnement réel.",
    pilotAccessDuring: "Pendant cette période :",
    pilotAccessFeature1: "Activation complète des fonctionnalités",
    pilotAccessFeature2: "Intégration guidée",
    pilotAccessFeature3: "Examen des performances du système",
    pilotAccessFeature4: "Proposition de déploiement personnalisée",
    applyForAccess: "Demander l'accès",
    requestDemo: "Demander une démo",
    quickLinks: "Liens rapides",
    support: "Support",
    documentation: "Instructions système",
    helpCenter: "Centre d'aide",
    contactSupport: "Contacter le support",
    privacyPolicy: "Politique de confidentialité",
    buildingSafer: "Où l'innovation rencontre la ",
    buildingSafer_2: "durabilité",

    // Privacy Policy Page
    privacyPolicyTitle: "NordSafe EHS – Politique de confidentialité",
    privacyPolicySubtitle: "Protection de vos informations personnelles",
    privacyTab: "Politique de confidentialité",
    cookieTab: "Politique relative aux cookies",
    eulaTab: "CLUF",
    termsTab: "Conditions générales",

    // Privacy Policy Content
    privacyIntroduction: "Introduction",
    privacyIntroText:
      "Cette Politique de confidentialité décrit comment NordSafe EHS (« NordSafe », « nous », « notre » ou « nos ») collecte, utilise, stocke et protège les données personnelles fournies par les utilisateurs (« vous ») dans le cadre de nos services et de notre site web.",
    purposeDataCollection: "Objectif de la collecte des données",
    purposeDataText:
      "Nous collectons et traitons vos données personnelles pour :",
    purposeList1: "Fournir l'accès à nos services et plateforme numérique.",
    purposeList2: "Gérer les comptes utilisateurs et les abonnements.",
    purposeList3:
      "Assurer la sécurité et la conformité aux obligations légales.",
    purposeList4: "Améliorer nos services, fonctionnalités et communication.",
    legalBasis: "Base légale",
    legalBasisText: "Le traitement de vos données est fondé sur :",
    legalList1: "Votre consentement explicite lorsque requis.",
    legalList2: "La nécessité contractuelle pour fournir nos services.",
    legalList3:
      "Les obligations légales en vertu des lois applicables (ex. RGPD).",
    legalList4:
      "Les intérêts légitimes d'amélioration et de sécurisation de nos systèmes.",
    dataWeCollect: "Données que nous collectons",
    dataWeCollectText: "Les données que nous pouvons collecter incluent :",
    dataList1: "Informations de contact (nom, e-mail, numéro de téléphone)",
    dataList2: "Identifiants de connexion et journaux d'utilisation",
    dataList3: "Informations de paiement et de facturation",
    dataList4: "Historique des communications avec le support",
    dataList5:
      "Données techniques telles que l'adresse IP, le type de navigateur et les cookies",
    useOfData: "Utilisation des données",
    useOfDataText: "Vos données sont utilisées pour :",
    useList1: "Création de compte et fourniture des services",
    useList2: "Traitement des paiements",
    useList3: "Sécurité du système et optimisation des performances",
    useList4: "Support client et communication",
    useList5: "Conformité aux exigences réglementaires",
    aiDisclaimer: "Utilisation de l'Intelligence Artificielle (IA)",
    aiDisclaimerText:
      "Dans le cadre de nos services, nous pouvons utiliser des outils d'intelligence artificielle (IA), y compris ChatGPT, pour fournir des insights et des rapports de sécurité. Le contenu généré par l'IA est uniquement à titre de support et ne remplace pas le jugement de professionnels qualifiés. Toutes les sorties doivent être examinées et validées par un professionnel avant utilisation.",
    dataRetention: "Conservation des données",
    dataRetentionText:
      "Nous conservons les données personnelles aussi longtemps que nécessaire pour remplir les objectifs décrits ci-dessus ou conformément aux exigences légales. Si votre compte est résilié, nous conserverons vos données jusqu'à 3 mois, après quoi elles seront définitivement supprimées, sauf exigence légale contraire.",
    withdrawalRights:
      "Veuillez noter que pour les abonnements numériques, les consommateurs bénéficient normalement d'un droit de rétractation légal de 14 jours en vertu de la loi norvégienne sur le droit de rétractation (Angrerettloven). Si vous choisissez un accès immédiat à nos services et renoncez expressément à ce droit, les frais d'abonnement ne sont pas remboursables une fois l'accès accordé.",
    dataSharing: "Partage des données",
    dataSharingText:
      "Nous ne vendons pas vos données personnelles. Cependant, nous pouvons partager vos informations avec :",
    sharingList1:
      "Des prestataires de services tiers de confiance (ex. processeurs de paiement, services d'hébergement)",
    sharingList2: "Les autorités légales, si requis par la loi",
    sharingList3:
      "Des partenaires uniquement avec votre consentement explicite",
    sharingNote:
      "Tous les tiers sont tenus de maintenir la confidentialité et de se conformer aux normes de protection des données.",
    yourRights: "Vos droits",
    yourRightsText: "Vous avez le droit de :",
    rightsList1: "Accéder à vos données",
    rightsList2: "Demander leur correction ou suppression",
    rightsList3: "Retirer votre consentement à tout moment",
    rightsList4:
      "Déposer une plainte auprès de l'autorité locale de protection des données",
    rightsContact:
      "Pour toute demande, veuillez contacter : ahmad.alhaffar@nordsafe-ehs.com",
    dataSecurity: "Sécurité des données",
    dataSecurityText:
      "Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour sécuriser vos données personnelles, y compris le chiffrement, le contrôle d'accès et la surveillance.",
    crossBorderTransfers: "Transferts transfrontaliers",
    crossBorderText:
      "Nous ne transférons pas de données personnelles en dehors de l'EEE à moins que des mesures de protection adéquates ne soient en place et conformément aux réglementations RGPD.",
    policyUpdates: "Mises à jour de la politique",
    policyUpdatesText:
      "Cette politique peut être mise à jour de temps à autre. La dernière version sera toujours disponible sur notre site web avec la date d'entrée en vigueur mise à jour.",
    consumerRights:
      "Avis relatif aux droits des consommateurs : Rien dans cette Politique de confidentialité ne prime ou ne limite vos droits légaux des consommateurs en vertu du droit norvégien ou européen.",
    contactInformation: "Coordonnées",
    contactText:
      "Pour toute question concernant cette Politique de confidentialité, veuillez contacter :",
    companyName: "NordSafe EHS",
    companyAddress: "Sagbråtan, 2740 Roa, Norvège",
    companyEmail: "support@nordsafe-ehs.com",
    companyPhone: "(+47) 477 39 298",
    // Cookie Policy Content
    cookieIntroduction: "Introduction",
    cookieIntroText:
      "Cette Politique relative aux cookies explique comment NordSafe EHS (« nous », « notre ») utilise les cookies et technologies similaires pour vous reconnaître lorsque vous visitez notre site web à l'adresse https://nordsafe-ehs.com.",
    whatAreCookies: "Que sont les cookies ?",
    whatAreCookiesText:
      "Les cookies sont de petits fichiers texte placés sur votre appareil pour aider le site à fonctionner efficacement et personnaliser votre expérience. Ils peuvent également être utilisés à des fins d'analyse et de publicité.",
    typesOfCookies: "Types de cookies que nous utilisons",
    essentialCookies:
      "Cookies essentiels : Nécessaires au bon fonctionnement du site.",
    functionalCookies:
      "Cookies fonctionnels : Permettent la personnalisation et les préférences.",
    analyticsCookies:
      "Cookies d'analyse : Nous aident à comprendre l'utilisation du site.",
    marketingCookies:
      "Cookies marketing : Diffusent des publicités pertinentes.",
    cookieLegalBasis: "Base légale",
    cookieLegalText:
      "Les cookies essentiels sont utilisés sur la base de notre intérêt légitime à fournir un site web fonctionnel. Tous les autres cookies (fonctionnels, analytiques, marketing) ne sont utilisés qu'avec votre consentement explicite, conformément au RGPD et à la directive ePrivacy.",
    controlCookies: "Comment contrôler les cookies",
    controlCookiesText:
      "Vous pouvez gérer vos préférences via notre Gestionnaire de Consentement aux Cookies, en choisissant d'accepter ou de refuser des catégories de cookies. Vous pouvez également ajuster les paramètres de votre navigateur pour bloquer ou supprimer les cookies.",
    cookieNote:
      "Veuillez noter : bloquer certains cookies peut limiter les fonctionnalités du site web.",
    thirdPartyCookies: "Cookies tiers",
    thirdPartyCookiesText:
      "Certains services tiers (comme les fournisseurs d'analyse) peuvent placer des cookies lorsque vous interagissez avec notre site. Ces parties peuvent collecter des données sur votre activité sur plusieurs sites web.",
    cookieDataCollected: "Données collectées",
    cookieDataText:
      "Les cookies peuvent collecter : adresse IP, type d'appareil, version du navigateur, pages visitées et actions effectuées, URLs de référence. Nous n'utilisons pas les cookies pour vous identifier directement.",
    cookieRetention: "Conservation",
    cookieRetentionText:
      "Les cookies peuvent être basés sur la session (supprimés à la fermeture du navigateur) ou persistants (stockés jusqu'à expiration ou suppression manuelle).",
    cookieUpdates: "Mises à jour",
    cookieUpdatesText:
      "Nous pouvons mettre à jour cette Politique relative aux cookies de temps à autre. Consultez cette page régulièrement pour connaître les modifications.",

    // EULA Content
    eulaAgreement: "ACCORD AUX CONDITIONS",
    eulaAgreementText:
      "Cet Accord de Licence Utilisateur Final (« Accord ») est un contrat légal entre vous (« Utilisateur », « vous ») et NordSafe EHS (« Société », « nous », « notre », « nos ») concernant l'utilisation de la plateforme logicielle NordSafe EHS et des services associés (collectivement, l'« Application »).",
    eulaAgreementText2:
      "En accédant, téléchargeant, installant ou utilisant l'Application, vous acceptez d'être lié par les termes du présent Accord. Si vous n'acceptez pas ces conditions, n'installez pas et n'utilisez pas l'Application.",
    eulaLicense: "OCTROI DE LICENCE",
    eulaLicenseText:
      "Nous vous accordons une licence limitée, non exclusive, non transférable et révocable pour accéder et utiliser l'Application uniquement pour votre usage commercial interne ou personnel, conformément au présent Accord.",
    eulaSubscription: "ABONNEMENT, PAIEMENTS ET RENOUVELLEMENT",
    eulaSubscriptionText:
      "L'Application est fournie sur une base d'abonnement, avec des plans de facturation mensuels ou annuels.",
    eulaSubscriptionList1: "Tous les abonnements sont facturés à l'avance.",
    eulaSubscriptionList2:
      "Les abonnements sont automatiquement renouvelés sauf annulation avant le prochain cycle de facturation.",
    eulaSubscriptionList3:
      "Vous êtes responsable de la gestion de votre abonnement via les paramètres de votre compte.",
    eulaRefunds: "REMBOURSEMENTS ET CONSERVATION DES DONNÉES",
    eulaRefundsText:
      "En achetant un abonnement NordSafe EHS, vous acceptez les conditions suivantes :",
    monthlySubscriptions: "Abonnements mensuels :",
    monthlyText:
      "Tous les paiements pour les abonnements mensuels sont non remboursables, même en cas d'annulation avant la fin de la période de facturation.",
    annualSubscriptions: "Abonnements annuels :",
    annualText:
      "Une fois le paiement effectué pour un plan annuel, l'abonnement ne peut être annulé ou remboursé. Vous vous engagez pour la durée complète de 12 mois.",
    withdrawalRightsEula: "Droit de rétractation et renonciation :",
    withdrawalEulaText:
      "Conformément à la loi norvégienne sur le droit de rétractation (Angrerettloven), les consommateurs disposent normalement d'un droit de rétractation de 14 jours pour les services en ligne. En choisissant un accès immédiat à nos Services, vous consentez expressément à renoncer à ce droit de rétractation. Les frais d'abonnement ne sont donc pas remboursables une fois l'accès accordé.",
    dataRetentionEula: "Conservation des données après annulation :",
    dataRetentionEulaText:
      "Si votre abonnement est annulé ou expire, NordSafe EHS conservera les données de votre compte pendant 3 mois. Après cette période, vos données seront définitivement supprimées, sauf réactivation de l'abonnement.",
    eulaRestrictions: "RESTRICTIONS",
    eulaRestrictionsText: "Vous acceptez de ne pas :",
    restrictionsList1:
      "Décompiler, procéder à la rétro-ingénierie ou modifier l'Application.",
    restrictionsList2:
      "Utiliser l'Application à des fins illégales ou non autorisées.",
    restrictionsList3: "Partager votre compte ou licence avec un tiers.",
    restrictionsList4:
      "Copier ou reproduire l'Application, sauf autorisation expresse.",
    intellectualProperty: "PROPRIÉTÉ INTELLECTUELLE",
    intellectualPropertyText:
      "Tous les droits, titres et intérêts sur l'Application, y compris son contenu, son code, sa conception et ses marques, restent la propriété de NordSafe EHS ou de ses concédants. Cet Accord ne vous accorde aucun droit de propriété intellectuelle.",
    eulaTermination: "RÉSILIATION",
    eulaTerminationText:
      "Nous pouvons suspendre ou résilier votre accès à l'Application à tout moment, avec ou sans préavis, en cas de violation du présent Accord. Après résiliation, vous devez cesser d'utiliser l'Application et supprimer toutes les copies de vos appareils.",
    disclaimerWarranties: "EXCLUSION DE GARANTIES",
    disclaimerWarrantiesText:
      "L'Application est fournie « telle quelle » et « telle que disponible ». Nous n'offrons aucune garantie concernant sa fiabilité, sa disponibilité ou son adéquation à vos besoins. Utilisation à vos propres risques.",
    aiDisclaimerEula: "Avertissement concernant l'IA",
    aiDisclaimerEulaText:
      "Certaines fonctionnalités de l'Application peuvent s'appuyer sur des outils d'intelligence artificielle (IA), y compris ChatGPT, pour générer des insights ou recommandations. Ces sorties sont fournies à titre informatif uniquement et doivent être vérifiées par des professionnels qualifiés. NordSafe EHS n'accepte aucune responsabilité pour les décisions prises uniquement sur la base de contenu généré par l'IA.",
    limitationLiability: "LIMITATION DE RESPONSABILITÉ",
    limitationLiabilityText:
      "Dans la mesure maximale autorisée par la loi, NordSafe EHS ne saurait être tenu responsable de tout dommage indirect, accessoire, spécial ou consécutif, y compris la perte de données, même si nous avions été informés de cette possibilité.",
    governingLaw: "LOI APPLICABLE ET JURIDICTION",
    governingLawText:
      "Le présent Accord est régi par et interprété conformément aux lois de la Norvège. Tout litige sera résolu devant les tribunaux d'Oslo.",
    consumerRightsEula:
      "Avis relatif aux droits des consommateurs : Rien dans cet Accord ne prime ou ne limite vos droits légaux des consommateurs en vertu du droit norvégien ou européen applicable.",
    // Terms and Conditions Content
    termsAgreement: "ACCORD AVEC NOS CONDITIONS LÉGALES",
    termsAgreementText:
      "Nous sommes NordSafe EHS (« Société », « nous », « notre »). Nous exploitons les Services, ainsi que tout autre produit et service connexe qui se réfère ou renvoie à ces conditions légales (« Conditions Légales ») (collectivement, les « Services »).",
    termsContactText:
      "Vous pouvez nous contacter par téléphone au (+47) 477 39 298, par e-mail à support@nordsafe-ehs.com, ou par courrier à Sagbråtan, 2740 Roa, Norvège.",
    termsBindingText:
      "Ces Conditions Légales constituent un accord légalement contraignant conclu entre vous, que ce soit à titre personnel ou au nom d'une entité (« vous »), et NordSafe EHS, concernant votre accès et votre utilisation des Services. Vous convenez qu'en accédant aux Services, vous avez lu, compris et accepté d'être lié par l'ensemble de ces Conditions Légales. SI VOUS N'ACCEPTEZ PAS TOUTES CES CONDITIONS LÉGALES, IL VOUS EST EXPRESSÉMENT INTERDIT D'UTILISER LES SERVICES ET VOUS DEVEZ CESSER IMMÉDIATEMENT TOUTE UTILISATION.",
    termsChangesText:
      "Nous nous réservons le droit, à notre seule discrétion, d'apporter des modifications à ces Conditions Légales à tout moment et pour quelque raison que ce soit. Nous vous informerons de toute modification en mettant à jour la date de « Dernière mise à jour » de ces Conditions Légales, et vous renoncez à tout droit de recevoir un avis spécifique pour chaque changement. Il est de votre responsabilité de consulter périodiquement ces Conditions Légales pour rester informé des mises à jour.",
    ourServices: "NOS SERVICES",
    ourServicesText:
      "Les informations fournies lors de l'utilisation des Services ne sont pas destinées à être distribuées ou utilisées par toute personne ou entité dans toute juridiction ou pays où une telle distribution ou utilisation serait contraire à la loi ou à la réglementation ou qui nous soumettrait à toute obligation d'enregistrement dans cette juridiction ou ce pays.",
    intellectualPropertyRights: "DROITS DE PROPRIÉTÉ INTELLECTUELLE",
    intellectualPropertyRightsText:
      "Nous sommes le propriétaire ou le licencié de tous les droits de propriété intellectuelle sur nos Services, y compris tout le code source, les bases de données, les fonctionnalités, les logiciels, les conceptions du site web, l'audio, la vidéo, le texte, les photographies et les graphiques dans les Services (collectivement, le « Contenu »), ainsi que les marques commerciales, les marques de service et les logos qu'ils contiennent (les « Marques »).",
    userRepresentations: "DÉCLARATIONS DE L'UTILISATEUR",
    userRepresentationsText:
      "En utilisant les Services, vous déclarez et garantissez que vous avez la capacité légale et vous acceptez de respecter ces Conditions Légales.",
    prohibitedActivities: "ACTIVITÉS INTERDITES",
    prohibitedActivitiesText:
      "Vous ne pouvez pas accéder ou utiliser les Services à d'autres fins que celles pour lesquelles nous mettons les Services à disposition. Les Services ne peuvent pas être utilisés dans le cadre d'activités commerciales, sauf celles spécifiquement approuvées par nous.",
    servicesManagement: "GESTION DES SERVICES",
    servicesManagementText:
      "Nous nous réservons le droit, mais pas l'obligation, de : (1) surveiller les Services pour détecter les violations de ces Conditions Légales ; (2) prendre des mesures légales appropriées contre toute personne qui, à notre seule discrétion, viole la loi ou ces Conditions Légales ; (3) retirer des Services ou désactiver tous les fichiers et contenus dont la taille est excessive ou qui, de quelque manière que ce soit, surchargent nos systèmes.",

    // Contact
    contactUs: "Contactez-nous",
    contactDescription:
      "Prêt à transformer la sécurité de votre lieu de travail ? Contactez notre équipe pour en savoir plus sur la façon dont NordSafe EHS peut aider votre organisation.",
    getStartedToday: "Commencez dès aujourd'hui",
    yourName: "Votre nom",
    yourEmail: "Votre e-mail",
    subject: "Objet",
    yourMessage: "Votre message",
    optional: "facultatif",
    enterFullName: "Saisissez votre nom complet",
    enterEmailAddress: "Saisissez votre adresse e-mail",
    whatCanWeHelp: "Comment pouvons-nous vous aider ?",
    tellUsMore: "Parlez-nous de vos besoins en gestion de la sécurité...",
    sendMessage: "Envoyer le message",
    messageSent: "Message envoyé !",
    messageDescription: "Nous vous répondrons dans les plus brefs délais.",

    // Pricing
    packagesPlans: "Forfaits & Plans",
    choosePlan:
      "Choisissez le plan parfait pour les besoins de gestion de la sécurité de votre organisation",
    mostPopular: "Le plus populaire",
    pricingGetStarted: "Se connecter au système",
    month: "/mois",

    // Plan Names
    starterPlan: "Débutant",
    professionalPlan: "Professionnel",
    enterprisePlan: "Entreprise",

    // Plan Descriptions
    starterDesc:
      "Commencez avec une sécurité structurée en permettant à votre équipe de signaler des incidents et de promouvoir la sensibilisation.",
    professionalDesc:
      "Améliorez votre gestion de la sécurité avec des outils personnalisables, un accès SDS étendu et une couverture multi-sites.",
    enterpriseDesc:
      "Expérimentez une performance EHS à grande échelle avec l'automatisation, des insights prédictifs et un contrôle de niveau entreprise.",

    // Additional translations needed
    includesEverything: "Comprend tout ce qui est dans NordShield, plus :",
    includesGuardian: "Comprend tout ce qui est dans NordGuardian, plus :",
    idealSmall:
      "Idéal pour : Petites équipes ou opérations sur site unique cherchant des fondamentaux EHS simples et efficaces.",
    idealGrowing:
      "Idéal pour : Entreprises en croissance ayant besoin d'une intégration plus poussée de la sécurité et d'outils d'équipe flexibles.",
    idealEnterprise:
      "Idéal pour : Entreprises et industries à haut risque nécessitant des outils avancés, l'automatisation et un support de premier ordre.",
    nordshieldBasic: "Protection de base NordShield",
    nordguardianAdvanced: "Protection avancée NordGuardian",
    nordtitanMaximum: "Couverture maximale NordTitan",
    nordshieldBasicDesc:
      "Commencez avec une sécurité structurée, en donnant aux équipes les moyens de signaler des incidents et d'améliorer la sensibilisation durable.",
    nordguardianAdvancedDesc:
      "Améliorez la gestion de la sécurité avec des outils personnalisables, des ressources SDS étendues et des options de couverture multi-sites",
    nordtitanMaximumDesc:
      "Atteignez une performance EHS à grande échelle avec des solutions d'automatisation, d'insights prédictifs et de contrôle de niveau entreprise",
    limitedTime: "Offre à durée limitée ! Obtenez une réduction énorme de ",
    off: "% pour les prochains ",
    miss: " jours ! Ne laissez pas passer cette opportunité !",

    // Plan Features
    digitalIncidentReporting: "Signalement numérique des incidents & écarts",
    basicSafetyChecklists:
      "Listes de contrôle de sécurité de base pour un usage quotidien",
    sdsSearchViewOnly:
      "Recherche SDS uniquement (visualisation seule, pas de téléchargement de fichiers)",
    pdfExportEmail: "Export de rapports PDF & notifications par e-mail",
    singleSiteBasicUser:
      "Accès single-site avec gestion d'utilisateurs basique",
    userLimit5Admin1:
      "Limite d'utilisateurs : Jusqu'à 5 utilisateurs (dont 1 Admin)",

    customizableRiskAssessments:
      "Évaluations des risques personnalisables avec matrice des risques",
    sdsDownloads10Plus:
      "Jusqu'à 10 téléchargements de fichiers SDS (plus la fonctionnalité de recherche complète)",
    siteMonitoringTasks:
      "Outils de surveillance de site et attributions de tâches",
    elearning21Modules: "Accès à tous les 20 modules d'e-learning EHS",
    roleBasedPermissions: "Permissions utilisateur basées sur les rôles",
    multiSiteAnalytics: "Support multi-sites & analyses",
    emailLiveChatSupport: "Support par e-mail et chat en direct",
    userLimit10Admin2:
      "Limite d'utilisateurs : Jusqu'à 10 utilisateurs (dont 2 Admins)",

    incidentInvestigationTools:
      "Outils d'enquête sur les incidents avec analyse des causes profondes",
    aiPoweredInsights:
      "Insights de sécurité alimentés par l'IA et tendances prédictives des risques",
    siteMonitoringTaskAssignments:
      "Outils de surveillance de site et attributions de tâches",
    prioritySupportAccess: "Support prioritaire",
    sdsDownloads20Plus:
      "Jusqu'à 20 téléchargements de fichiers SDS (plus la fonctionnalité de recherche complète)",
    userLimit25Admin5:
      "Limite d'utilisateurs : Jusqu'à 25 utilisateurs (dont 5 Admins)",
    // Blog & Resources
    resourcesTitle: "Ressources & Insights",
    resourcesDescription:
      "Restez informé avec les dernières bonnes pratiques EHS, insights du secteur et Instructions Système pour vous aider à maintenir un lieu de travail sûr et conforme.",
    latestInsights: "Derniers Insights",
    downloadableResources: "Instructions Système",
    readMore: "Lire la suite",
    downloadNow: "Télécharger maintenant",

    // App Download Section
    downloadApp: "Téléchargez notre application",
    downloadAppDescription:
      "Obtenez l'application mobile NordSafe EHS pour un accès instantané aux ressources de sécurité, supports de formation et outils de conformité où que vous travailliez.",
    mobileAppTitle: "Application mobile NordSafe EHS",
    mobileFeature1:
      "Enregistrez les entrées sur site rapidement et en toute sécurité en scannant un code QR",
    mobileFeature2: "Signalement d'incidents en temps réel",
    mobileFeature3:
      "Recherchez et accédez instantanément au catalogue de substances SDS via le scan de code QR",
    getItOn: "Disponible sur",
    availableAllPlatforms: "Disponible sur toutes les plateformes majeures",

    // Blog posts
    blogPost1Title:
      "Systèmes de gestion de la sécurité essentiels pour les lieux de travail modernes",
    blogPost1Excerpt:
      "Apprenez comment mettre en œuvre des systèmes de gestion de la sécurité complets qui réduisent les incidents et améliorent la culture du lieu de travail.",
    blogPost2Title:
      "Bonnes pratiques d'évaluation des risques : un guide complet",
    blogPost2Excerpt:
      "Découvrez des méthodologies éprouvées pour réaliser des évaluations de risques approfondies et développer des stratégies d'atténuation efficaces.",
    blogPost3Title:
      "Formation à la sécurité des employés : bâtir une culture de sensibilisation",
    blogPost3Excerpt:
      "Explorez des approches innovantes de formation à la sécurité qui engagent les employés et créent un changement comportemental durable.",

    // Blogs page
    blogsPageTitle: "Centre de connaissances EHS",
    blogsPageDescription:
      "Restez informé avec les derniers insights, bonnes pratiques et tendances du secteur en gestion Environnementale, Santé et Sécurité.",
    searchArticles: "Rechercher des articles...",
    allCategories: "Toutes les catégories",
    noArticlesFound: "Aucun article trouvé",
    tryAdjusting:
      "Essayez d'ajuster vos termes de recherche ou la catégorie sélectionnée.",
    loadMoreArticles: "Charger plus d'articles",
    minRead: "min de lecture",
    by: "par",

    // Resource categories
    safetyManagement: "Gestion de la sécurité",
    training: "Formation",
    ehsChecklist: "Liste de contrôle de conformité EHS",
    ehsChecklistDesc:
      "Liste de contrôle complète couvrant toutes les exigences essentielles de conformité EHS pour votre secteur.",
    sdsSearchGuide:
      "Recherche SDS en différentes langues & Catalogue de substances",
    sdsSearchGuideDesc:
      "Guide étape par étape pour rechercher des Fiches de Données de Sécurité en plusieurs langues et enregistrer correctement les substances dans votre catalogue pour un accès facile et un suivi de conformité.",
    incidentReportGuide: "Guide de rapport d'incident",
    incidentReportGuideDesc:
      "Guide étape par étape pour une documentation et des procédures d'enquête d'incident appropriées.",
    downloadablePdf: "PDF téléchargeable",
    template: "Modèle",
    guide: "Guide",

    // Get Started / Consultation
    getStartedTitle: "Prêt à transformer votre programme EHS ?",
    getStartedDescription:
      "Planifiez une consultation gratuite avec nos experts EHS pour discuter de vos besoins spécifiques et découvrir comment nous pouvons vous aider à construire un lieu de travail plus sûr et plus conforme.",
    bookConsultation: "Réservez votre consultation en direct",
    fullName: "Nom complet",
    company: "Société",
    enterCompany: "Saisissez le nom de votre société",
    phone: "Numéro de téléphone",
    enterPhone: "Saisissez votre numéro de téléphone",
    serviceType: "Type de service",
    selectService: "Sélectionnez le service qui vous intéresse",
    urgency: "Niveau de priorité",
    selectUrgency: "Sélectionnez le niveau de priorité",
    additionalInfo: "Informations supplémentaires",
    describeChallenges: "Parlez-nous de vos défis et objectifs EHS actuels",
    requestConsultation: "Demander une consultation gratuite",

    // Service types
    riskAssessment: "Inspections de sécurité sur site & Enquêtes sur incidents",
    safetyTraining: "Gestion des SDS",
    safetyTrainingDesc:
      "Élaboration et maintenance de Fiches de Données de Sécurité (FDS) à jour pour assurer la conformité réglementaire. Nous garantissons un accès facile aux informations de sécurité critiques pour une réponse rapide et éclairée en cas d'urgence.",
    siteEntrancePreTask: "Entrée sur site & Sécurité pré-travail",
    siteEntrancePreTaskDesc:
      "Contrôles de sécurité pré-entrée et protocoles de sécurité spécifiques aux tâches pour garantir un accès sûr au site et une préparation au travail",
    lowPriority: "Priorité faible",
    mediumPriority: "Priorité moyenne",
    highPriority: "Priorité haute",
    urgent: "Urgent",

    // Contact & Success
    ourServicesContact: "Nos Services de Garantie de Sécurité",
    quickContact: "Contact rapide",
    responseTime24h: "Délai de réponse 24h",
    responseTimeBusinessHours: "0800 - 1600 lun - ven",
    requestSubmitted: "Demande soumise avec succès !",
    requestSubmittedDesc:
      "Merci de votre intérêt pour nos services EHS. Notre équipe examinera votre demande et vous contactera dans les 24 heures pour planifier votre consultation gratuite.",
    submitAnother: "Soumettre une autre demande",
    backToHome: "Retour à l'accueil",
    formError: "Erreur de formulaire",
    fillRequiredFields: "Veuillez remplir tous les champs obligatoires",
    consultationRequested: "Consultation demandée",
    consultationRequestedDesc:
      "Votre demande de consultation a été soumise avec succès. Nous vous contacterons bientôt !",

    // Payment Methods
    paymentMethodsTitle: "Moyens de paiement",
    paymentMethodsDesc:
      "Nous proposons diverses options de paiement sécurisées et pratiques pour rendre votre expérience d'abonnement fluide et fiable. Vous pouvez finaliser votre abonnement en utilisant :",
    paymentSecurityNote:
      "Toutes les transactions sont chiffrées et traitées par des prestataires de paiement de confiance, garantissant que vos données personnelles et financières restent protégées à tout moment.",

    email: "E-Mail",
    // Copyrights & Trademarks
    copyrightsTrademarks: "Droits d'auteur & Marques",
    copyrightNotice: "© 2025 NordSafe EHS. Tous droits réservés.",
    contentProtection:
      "Tous les textes, design et contenu de ce site web sont la propriété de NordSafe EHS.",
    trademarkNotice:
      "Les logos et marques sont la propriété de leurs détenteurs respectifs.",

    ourPartners: "Nos partenaires",

    // ai policy content
    aiPolicyTab: "Politique d'utilisation de l'IA",
    aiPolicyIntroduction: "Politique d'utilisation de l'IA",
    aiPolicyIntroText:
      "Cette section décrit les conditions régissant l'utilisation des fonctionnalités d'Intelligence Artificielle (IA) intégrées à la plateforme NordSafe EHS. En activant et utilisant ces fonctionnalités, vous confirmez que vous comprenez et acceptez les limitations et conditions décrites ci-dessous.",
    aiOverview: "Aperçu des fonctionnalités IA",
    aiOverviewText:
      "NordSafe EHS fournit des outils basés sur l'IA conçus pour aider les utilisateurs à améliorer la gestion de la sécurité, les performances environnementales et les rapports de conformité. Ces outils peuvent générer des suggestions, résumés ou insights automatisés en utilisant des technologies d'intelligence artificielle, y compris ChatGPT.",
    aiPurposeLimitations: "Objectif et limitations",
    aiPurposeText:
      "Le contenu généré par l'IA est destiné uniquement à des fins de soutien et d'information. Il ne remplace pas le jugement professionnel, l'expertise certifiée ou la consultation réglementaire.",
    aiLimitationsText:
      "Les utilisateurs doivent vérifier indépendamment toutes les sorties générées par l'IA avant de les appliquer dans des rapports, décisions ou actions. NordSafe EHS ne garantit pas l'exactitude, l'exhaustivité ou la pertinence des informations générées par l'IA.",
    aiDisclaimerLiability: "Exclusion de responsabilité",
    aiDisclaimerLiabilityText1:
      "La fonctionnalité IA est fournie « telle quelle » et « telle que disponible ».",
    aiDisclaimerLiabilityText2:
      "NordSafe EHS et ses affiliés ne donnent aucune garantie ni représentation concernant la fiabilité, les performances ou la conformité des sorties générées par l'IA.",
    aiDisclaimerLiabilityText3:
      "NordSafe EHS ne saurait être tenue responsable d'aucune erreur, omission, dommage ou conséquence résultant de l'utilisation ou de la confiance accordée au contenu généré par l'IA. Toutes les actions et décisions prises sur la base des sorties IA relèvent entièrement de la responsabilité de l'utilisateur.",
    aiDataProcessing: "Traitement des données et confidentialité",
    aiDataProcessingText1:
      "L'utilisation des fonctionnalités IA peut impliquer l'envoi de texte limité fourni par l'utilisateur à des fournisseurs d'IA tiers, tels que ChatGPT d'OpenAI, uniquement dans le but de générer des réponses ou insights automatisés.",
    aiDataProcessingText2:
      "Lors de l'utilisation de ces fonctionnalités, l'utilisateur reste le responsable du traitement pour toute information qu'il choisit de saisir, et NordSafe traite ces informations uniquement pour faciliter la fonctionnalité IA.",
    aiDataProcessingText3:
      "NordSafe EHS ne garantit ni n'assure que le traitement des données effectué par des fournisseurs d'IA externes respecte toutes les lois de protection des données applicables, car ces fournisseurs opèrent sous leurs propres politiques de confidentialité, sécurité et traitement des données indépendantes, qui échappent au contrôle de NordSafe.",
    aiDataProcessingText4:
      "NordSafe ne stocke, ne réutilise ni ne partage intentionnellement de données personnelles dans le but d'entraîner des modèles d'IA externes.",
    aiDataProcessingText5:
      "Il est conseillé aux utilisateurs de ne pas saisir d'informations confidentielles, sensibles ou propriétaires lors de l'utilisation des fonctionnalités IA.",
    aiUserResponsibility: "Responsabilité de l'utilisateur",
    aiUserResponsibilityText:
      "En activant et utilisant la fonctionnalité IA, les utilisateurs acceptent de l'utiliser de manière éthique, responsable et à leur propre discrétion. Les utilisateurs restent entièrement responsables de la vérification, l'interprétation et l'application de toute information générée par l'IA. NordSafe EHS n'est pas responsable de l'utilisation abusive, de la mauvaise interprétation ou de la confiance accordée aux sorties IA.",
    aiPolicyUpdates: "Mises à jour de cette politique",
    aiPolicyUpdatesText:
      "NordSafe EHS se réserve le droit de modifier ou mettre à jour cette Politique d'utilisation de l'IA à tout moment pour refléter les changements technologiques, légaux ou opérationnels. La dernière version sera toujours disponible sous l'onglet « Politique d'utilisation de l'IA » sur notre site web.",
    aiContactText:
      "Pour toute question concernant cette fonctionnalité IA ou son utilisation responsable, veuillez nous contacter !",
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = React.useState("en");
  const [currency, setCurrency] = React.useState("EUR");

  // Auto-detect language and currency based on IP
  React.useEffect(() => {
    const detectLocationSettings = async () => {
      try {
        console.log("Detecting location settings...");
        const response = await fetch("https://ipapi.co/json/", {
          signal: AbortSignal.timeout(3000) // 3 second timeout
        });
        
        if (!response.ok) {
          throw new Error('Location API failed');
        }
        
        const data = await response.json();
        console.log("Location data:", data);

        const countryCode = data.country_code;

        // Map country codes to languages and currencies
        const countrySettings: {
          [key: string]: { lang: string; curr: string };
        } = {
          // English-speaking countries
          GB: { lang: "en", curr: "EUR" }, // United Kingdom
          US: { lang: "en", curr: "EUR" }, // United States
          CA: { lang: "en", curr: "EUR" }, // Canada
          AU: { lang: "en", curr: "EUR" }, // Australia
          NZ: { lang: "en", curr: "EUR" }, // New Zealand
          IE: { lang: "en", curr: "EUR" }, // Ireland

          // Nordic countries
          NO: { lang: "no", curr: "NOK" }, // Norway
          SE: { lang: "sv", curr: "SEK" }, // Sweden
          DK: { lang: "da", curr: "DKK" }, // Denmark
          FI: { lang: "fi", curr: "EUR" }, // Finland
          IS: { lang: "en", curr: "EUR" }, // Iceland

          // European Union countries
          DE: { lang: "de", curr: "EUR" }, // Germany
          IT: { lang: "it", curr: "EUR" }, // Italy
          ES: { lang: "es", curr: "EUR" }, // Spain
          FR: { lang: "fr", curr: "EUR" }, // France
          NL: { lang: "en", curr: "EUR" }, // Netherlands
          BE: { lang: "en", curr: "EUR" }, // Belgium
          AT: { lang: "de", curr: "EUR" }, // Austria
          PT: { lang: "en", curr: "EUR" }, // Portugal
          GR: { lang: "en", curr: "EUR" }, // Greece
          CY: { lang: "en", curr: "EUR" }, // Cyprus
          MT: { lang: "en", curr: "EUR" }, // Malta
          LU: { lang: "en", curr: "EUR" }, // Luxembourg
          SI: { lang: "en", curr: "EUR" }, // Slovenia
          SK: { lang: "en", curr: "EUR" }, // Slovakia
          EE: { lang: "en", curr: "EUR" }, // Estonia
          LT: { lang: "en", curr: "EUR" }, // Lithuania
          LV: { lang: "en", curr: "EUR" }, // Latvia
          HR: { lang: "en", curr: "EUR" }, // Croatia

          // Eastern Europe
          PL: { lang: "en", curr: "EUR" }, // Poland
          CZ: { lang: "en", curr: "EUR" }, // Czech Republic
          HU: { lang: "en", curr: "EUR" }, // Hungary
          RO: { lang: "en", curr: "EUR" }, // Romania
          BG: { lang: "en", curr: "EUR" }, // Bulgaria

          // Middle East
          AE: { lang: "en", curr: "AED" }, // UAE
          SA: { lang: "en", curr: "USD" }, // Saudi Arabia
          KW: { lang: "en", curr: "USD" }, // Kuwait
          QA: { lang: "en", curr: "USD" }, // Qatar
          BH: { lang: "en", curr: "USD" }, // Bahrain
          OM: { lang: "en", curr: "USD" }, // Oman
          JO: { lang: "en", curr: "USD" }, // Jordan
          LB: { lang: "en", curr: "USD" }, // Lebanon
          EG: { lang: "en", curr: "USD" }, // Egypt

          // Other major markets
          CH: { lang: "en", curr: "USD" }, // Switzerland
          IN: { lang: "en", curr: "USD" }, // India
          SG: { lang: "en", curr: "USD" }, // Singapore
          HK: { lang: "en", curr: "USD" }, // Hong Kong
          MY: { lang: "en", curr: "USD" }, // Malaysia
          TH: { lang: "en", curr: "USD" }, // Thailand
          ID: { lang: "en", curr: "USD" }, // Indonesia
          PH: { lang: "en", curr: "USD" }, // Philippines
          VN: { lang: "en", curr: "USD" }, // Vietnam
          KR: { lang: "en", curr: "USD" }, // South Korea
          JP: { lang: "en", curr: "USD" }, // Japan
          BR: { lang: "en", curr: "USD" }, // Brazil
          MX: { lang: "en", curr: "USD" }, // Mexico
          AR: { lang: "en", curr: "USD" }, // Argentina
          CL: { lang: "en", curr: "USD" }, // Chile
          CO: { lang: "en", curr: "USD" }, // Colombia
          ZA: { lang: "en", curr: "USD" }, // South Africa
          SY: { lang: "en", curr: "USD" }, // Syria
        };

        const settings = countrySettings[countryCode] || {
          lang: "en",
          curr: "EUR",
        };

        console.log("Setting language to:", settings.lang);
        console.log("Setting currency to:", settings.curr);

        setLanguage(settings.lang);
        setCurrency(settings.curr);
      } catch (error) {
        console.error("Failed to detect location, using defaults:", error);
        setLanguage("en");
        setCurrency("EUR");
      }
    };

    detectLocationSettings();
  }, []);

  const t = (
    key: string,
    params?: { [key: string]: string | number }
  ): string => {
    let translation =
      translations[language]?.[key] || translations.en[key] || key;

    if (params) {
      for (const [paramKey, paramValue] of Object.entries(params)) {
        translation = translation.replace(
          new RegExp(`{{${paramKey}}}`, "g"),
          String(paramValue)
        );
      }
    }

    return translation;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        currency,
        setCurrency,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = React.useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
