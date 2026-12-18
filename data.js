// Your portfolio content. Update this file when your final details are ready.
// Use relative paths for local files (e.g. assets/cv.pdf) and https:// links for online projects.
window.PORTFOLIO = {
  cv: "", // e.g. "assets/cv.pdf"
  interests: [
    { title: "Artificial Intelligence", description: "Machine learning and intelligent systems.", icon: "brain-circuit" },
    { title: "Data Analysis", description: "Discovering meaningful insights from data.", icon: "chart-no-axes-combined" },
    { title: "Image Processing", description: "Analyzing and processing digital images.", icon: "scan-eye" },
    { title: "Web Technologies", description: "Creating responsive web applications.", icon: "code-2" }
  ],
  // Provisional skill list — confirm the final technologies before publishing.
  skills: [
    { title: "Programming", technologies: ["Python", "Java", "C++"], icon: "code-2", logos: "assets/programming-logos.webp" },
    { title: "Artificial Intelligence", technologies: ["Machine Learning"], icon: "brain-circuit", logos: "assets/ai-logos.webp" },
    { title: "Data Analysis", technologies: ["Pandas", "NumPy", "Matplotlib", "Seaborn"], icon: "chart-no-axes-combined", logos: "assets/data-logos.webp" },
    { title: "Image Processing", technologies: ["OpenCV"], icon: "image", logos: "assets/vision-logos.webp" },
    { title: "Web Technologies", technologies: ["HTML", "CSS", "JavaScript"], icon: "code-2", logos: "assets/web-logos.webp" },
    { title: "Databases", technologies: ["MySQL", "MongoDB"], icon: "database", logos: "assets/database-logos.webp" }
  ],
  // Real projects and clearly marked layout placeholders.
  projects: [
    {"title": "DineAI", "category": "AI & Machine Learning", "description": "Recipe and ingredient discovery shaped by budget and availability.", "details": "A budget-based meal recommendation system that helps users discover suitable recipes, check ingredient availability and prepare an ingredient cart using a budget in LKR.", "contribution": "Contributed to the development of a budget-based recipe recommendation system, focusing on recipe and ingredient data management, meal categorization, budget filtering, and user-friendly web interfaces. Collaborated with the team to integrate rule-based AI for personalized meal recommendations.", "technologies": ["PHP", "MySQL", "JavaScript", "Rule-based AI"], "icon": "brain-circuit", "image": "assets/dineai-cyan.webp", "imageAlt": "Concept artwork of a recipe recommendation smartphone interface with fresh ingredients and cyan holographic connections", "github": "", "demo": "", "placeholder": false},
    { title: "Data analysis project", category: "Data Analysis", description: "Dataset, analysis and findings will be added here.", technologies: ["Data Analysis"], icon: "chart-no-axes-combined", image: "", github: "", demo: "", placeholder: true },
    {"title": "LineLens", "category": "Image Processing", "description": "A camera-first interface for capturing and exploring palm images directly in a web browser.", "details": "LineLens is a mobile-friendly, browser-based image processing application designed to capture and explore palm images. It allows users to capture a palm image using their device's camera or upload an existing photograph, providing a usable palm image for further processing and analysis.", "technologies": ["Python", "OpenCV", "JavaScript", "Browser Camera API"], "icon": "scan-eye", "image": "assets/linelens-palm-mobile.webp", "imageAlt": "Concept illustration of a smartphone capturing an open palm, with cyan image-processing overlays", "github": "", "demo": "", "placeholder": false, "features": ["Browser-based camera capture", "Existing palm photograph upload", "Palm image processing", "User-friendly browser interface"]},
    { title: "Web development project", category: "Web Development", description: "Application features and screenshots will be added here.", technologies: ["Web Application"], icon: "code-2", image: "", github: "", demo: "", placeholder: true }
  ],
  // Add certificate images or PDFs in assets, set file and image, and remove placeholder.
  certificates: [
    { title: "Foundation Certificate", issuer: "Issuer to be added", image: "", file: "", placeholder: true },
    { title: "Diploma Certificate", issuer: "Issuer to be added", image: "", file: "", placeholder: true },
    { title: "Professional Certificate", issuer: "Issuer to be added", image: "", file: "", placeholder: true }
  ],
  contacts: [
    { name: "GitHub", description: "Explore my work", icon: "github", url: "https://github.com/gevirusamarasingha7" },
    { name: "LinkedIn", description: "Connect professionally", icon: "linkedin", url: "https://www.linkedin.com/in/geviru-samarasingha-a2603b425/" },
    { name: "Email", description: "Send me a message", icon: "mail", url: "" } // e.g. mailto:you@example.com
  ]
};
