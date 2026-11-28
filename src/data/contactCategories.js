
export const contactCategories = [
  {
    id: "work",
    label: "Work With Me",
    title: "Let's Work Together",
    description: "Have a project in mind? Share your requirements and let's discuss it.",
    fields: [
      { name: "projectType", label: "Project Type", type: "select", required: true, options: ["Website Development", "Web Application", "Frontend Development", "UI/UX Design", "Other"] },
      { name: "budget", label: "Estimated Budget", type: "select", required: true, options: ["Under $100", "$100 - $300", "$300 - $500", "$500 - $1000", "$1000+"] },
      { name: "deadline", label: "Expected Deadline", type: "select", required: true, options: ["ASAP", "1 - 2 Weeks", "1 Month", "2 - 3 Months", "Flexible"] },
      { name: "subject", label: "Project Subject", type: "text", required: true }
    ]
  },
  {
    id: "general",
    label: "General Query",
    title: "Ask Me Anything",
    description: "Have a question? Send me a message and I'll get back to you.",
    fields: [
      { name: "subject", label: "Subject", type: "text", required: true },
      { name: "queryType", label: "Query Type", type: "select", required: true, options: ["General Question", "Technical Question", "Website Feedback", "Other"] }
    ]
  },
  {
    id: "collaboration",
    label: "Collaboration",
    title: "Let's Collaborate",
    description: "Interested in working together on an idea, project or opportunity?",
    fields: [
      { name: "collaborationType", label: "Collaboration Type", type: "select", required: true, options: ["Project Partnership", "Team Project", "Content Collaboration", "Business Partnership", "Other"] },
      { name: "subject", label: "Collaboration Subject", type: "text", required: true }
    ]
  },
  {
    id: "other",
    label: "Other Inquiry",
    title: "Something Else?",
    description: "For anything that doesn't fit the other categories, contact me here.",
    fields: [
      { name: "subject", label: "Subject", type: "text", required: true },
      { name: "inquiryType", label: "Inquiry Type", type: "select", required: true, options: ["Feedback", "Suggestion", "Business Inquiry", "Other"] }
    ]
  }
];

export const commonFields = [
  { name: "name", label: "Full Name", type: "text", required: true },
  { name: "email", label: "Email Address", type: "email", required: true },
  { name: "phone", label: "Phone Number", type: "tel", required: true },
  { name: "message", label: "Tell Me More", type: "textarea", required: true }
];
