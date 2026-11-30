export const contactCopy = {
  title: "Start a project",
  intro: "Tell me what you need. I'll reply by email.",
  fields: {
    name: "Name",
    email: "Email",
    projectType: "What do you need?",
    message: "Tell me about your project",
  },
  placeholders: {
    name: "Your name",
    email: "name@company.com",
    message: "What are you building, and by when?",
  },
  projectTypeOptions: [
    "Website or web app",
    "AI ads and content",
    "Digital business card",
    "Instagram management",
    "Something else",
  ] as const,
  submit: "Send message",
  sending: "Sending...",
  success: "Message sent. Dax will reply by email.",
  errorNetwork:
    "Message not sent. Check your connection and try again, or email daxsoni516@gmail.com.",
  errorEmail: "Enter a valid email address.",
  errorEmpty: "Fill in this field to continue.",
  sideNote: "Based in Ahmedabad, India. Working with clients worldwide.",
};
