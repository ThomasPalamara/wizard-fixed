export interface SectionConfig {
  title: string
  gradient: string
  placeholder: string
  icon?: string
}

export interface SectionConfigs {
  mission: SectionConfig
  about: SectionConfig
  problem: SectionConfig
  impact: SectionConfig
  programs: SectionConfig
  funding: SectionConfig
  contact: SectionConfig
}

// Default nonprofit configuration
const nonprofitConfig: SectionConfigs = {
  mission: {
    title: "Our Mission",
    gradient: "from-blue-500 to-purple-600",
    placeholder: "Enter your organization's mission statement...",
  },
  about: {
    title: "About Us",
    gradient: "from-green-500 to-blue-500",
    placeholder: "Describe your organization's history, scope, and operations...",
  },
  problem: {
    title: "The Problem",
    gradient: "from-red-500 to-orange-500",
    placeholder: "Describe the problem your organization addresses with statistics...",
  },
  impact: {
    title: "Our Impact",
    gradient: "from-purple-500 to-pink-500",
    placeholder: "Enter impact metric or testimonial...",
  },
  programs: {
    title: "Our Programs",
    gradient: "from-indigo-500 to-purple-500",
    placeholder: "Program name: brief description",
  },
  funding: {
    title: "Funding Opportunities",
    gradient: "from-yellow-500 to-orange-500",
    placeholder: "Opportunity name",
  },
  contact: {
    title: "Contact Information",
    gradient: "from-teal-500 to-blue-500",
    placeholder: "Contact details",
  },
}

// Social enterprise configuration
const socialEnterpriseConfig: SectionConfigs = {
  mission: {
    title: "Our Purpose",
    gradient: "from-blue-500 to-purple-600",
    placeholder: "Define your social enterprise's purpose and vision...",
  },
  about: {
    title: "Our Story",
    gradient: "from-green-500 to-blue-500",
    placeholder: "Share your journey and what drives your social enterprise...",
  },
  problem: {
    title: "The Challenge",
    gradient: "from-red-500 to-orange-500",
    placeholder: "Describe the social or environmental challenge you're addressing...",
  },
  impact: {
    title: "Our Results",
    gradient: "from-purple-500 to-pink-500",
    placeholder: "Quantify your social and business impact...",
  },
  programs: {
    title: "Our Solutions",
    gradient: "from-indigo-500 to-purple-500",
    placeholder: "Solution name: how it creates impact",
  },
  funding: {
    title: "Investment Opportunities",
    gradient: "from-yellow-500 to-orange-500",
    placeholder: "Investment opportunity",
  },
  contact: {
    title: "Get In Touch",
    gradient: "from-teal-500 to-blue-500",
    placeholder: "Contact information",
  },
}

// Corporate foundation configuration
const corporateConfig: SectionConfigs = {
  mission: {
    title: "Our Commitment",
    gradient: "from-blue-500 to-purple-600",
    placeholder: "Outline your corporate social responsibility commitment...",
  },
  about: {
    title: "Who We Are",
    gradient: "from-green-500 to-blue-500",
    placeholder: "Describe your company's background and values...",
  },
  problem: {
    title: "The Opportunity",
    gradient: "from-red-500 to-orange-500",
    placeholder: "Identify the social opportunity your company is addressing...",
  },
  impact: {
    title: "Our Contribution",
    gradient: "from-purple-500 to-pink-500",
    placeholder: "Highlight your corporate social impact achievements...",
  },
  programs: {
    title: "Our Initiatives",
    gradient: "from-indigo-500 to-purple-500",
    placeholder: "Initiative name: corporate social impact description",
  },
  funding: {
    title: "Partnership Opportunities",
    gradient: "from-yellow-500 to-orange-500",
    placeholder: "Partnership opportunity",
  },
  contact: {
    title: "Connect With Us",
    gradient: "from-teal-500 to-blue-500",
    placeholder: "Partnership contact details",
  },
}

// Educational institution configuration
const educationConfig: SectionConfigs = {
  mission: {
    title: "Our Educational Mission",
    gradient: "from-blue-500 to-purple-600",
    placeholder: "Define your educational institution's mission and values...",
  },
  about: {
    title: "Our Institution",
    gradient: "from-green-500 to-blue-500",
    placeholder: "Share your institution's history, achievements, and community...",
  },
  problem: {
    title: "Educational Challenges",
    gradient: "from-red-500 to-orange-500",
    placeholder: "Describe the educational gaps or challenges you're addressing...",
  },
  impact: {
    title: "Student Success",
    gradient: "from-purple-500 to-pink-500",
    placeholder: "Showcase student achievements and educational outcomes...",
  },
  programs: {
    title: "Academic Programs",
    gradient: "from-indigo-500 to-purple-500",
    placeholder: "Program name: educational focus and outcomes",
  },
  funding: {
    title: "Support Opportunities",
    gradient: "from-yellow-500 to-orange-500",
    placeholder: "Support opportunity",
  },
  contact: {
    title: "Admissions & Contact",
    gradient: "from-teal-500 to-blue-500",
    placeholder: "Contact and admissions information",
  },
}

export function getSectionConfig(organizationType?: string, organizationName?: string): SectionConfigs {
  // Determine organization type from name or explicit type
  const orgType = organizationType?.toLowerCase() || ""
  const orgName = organizationName?.toLowerCase() || ""

  // Check for keywords in organization name to infer type
  if (
    orgName.includes("school") ||
    orgName.includes("university") ||
    orgName.includes("college") ||
    orgName.includes("academy") ||
    orgName.includes("education")
  ) {
    return educationConfig
  }

  if (orgName.includes("enterprise") || orgName.includes("social business") || orgType.includes("social enterprise")) {
    return socialEnterpriseConfig
  }

  if (
    orgName.includes("foundation") ||
    orgName.includes("corp") ||
    orgName.includes("company") ||
    orgType.includes("corporate")
  ) {
    return corporateConfig
  }

  // Check explicit organization types
  switch (orgType) {
    case "social enterprise":
    case "social business":
      return socialEnterpriseConfig
    case "corporate foundation":
    case "corporate":
    case "company":
      return corporateConfig
    case "school":
    case "university":
    case "college":
    case "educational institution":
    case "education":
      return educationConfig
    default:
      return nonprofitConfig
  }
}
