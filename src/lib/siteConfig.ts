export const siteConfig = {
  name: 'Yusuke Miyashita',
  title: 'Yusuke Portfolio',
  description: 'Portfolio for Yusuke - AI Researcher and Engineer',
  subHeading: 'I explore AI through research in language, robotics, and simulation!!',
  bio: `I am an AI Researcher and Engineer passionate about innovation. I graduated from Monash University with a Bachelor's degree in Engineering and Economics and I have been exploring the applications of AI in different fields such as language, robots and simulation. I occasionally publish research papers and develop open-source applications.`,
  profileImage: '/images/yusuke.jpg',

  // Navigation
  navLinks: [
    { text: 'Home', href: '/' },
    { text: 'Publications', href: 'https://scholar.google.com.au/citations?user=mj9LnI8AAAAJ&hl=en', external: true },
  ],

  // Social links
  socialLinks: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/yusuke-miyashita-79a3771a5/', icon: 'linkedin' },
    { name: 'GitHub', href: 'https://github.com/Yusuke710', icon: 'github' },
    { name: 'Twitter', href: 'https://twitter.com/miyashita_03', icon: 'twitter' },
    { name: 'YouTube', href: 'https://www.youtube.com/@yusukemiyashita4879', icon: 'youtube' },
  ],

  // Publications
  publications: {
    conferences: [
      {
        title: 'Miyashita, Y., Gahtidis, D., La, C., Rabinowicz, J., & Leitner, J. (2023). ROSO: Improving Robotic Policy Inference via Synthetic Observations. In A. Tompkins, & S. Abpeikar (Eds.), Australasian Conference on Robotics and Automation, ACRA 2023.',
        link: 'https://ssl.linklings.net/conferences/acra/acra2023_proceedings/views/includes/files/pap145s2.pdf',
        award: 'Best Student Paper Nomination',
      },
    ],
    workshops: [
      {
        title: 'Mahathir Almashor, Yusuke Miyashita, Sam West, and Thi Van Dai Dong. 2024. Can Private LLM Agents Synthesize Household Energy Consumption Data? In Proceedings of the 15th ACM International Conference on Future and Sustainable Energy Systems (e-Energy \'24).',
        link: 'https://doi.org/10.1145/3632775.3661993',
      },
    ],
    invitedTalks: [
      {
        title: 'Yusuke Miyashita and Allister Lim, "Student Competitions: From Students to Future HPC Researchers" HPC-AI competition 2, SCA2024, Feb. 2024',
        link: 'https://sca24.sc-asia.org/speakers/',
        award: 'Merit Prize',
      },
    ],
  },

  // Footer
  footerText: 'Check out the GitHub project to build your own Portfolio!',
  repoUrl: 'https://github.com/Yusuke710/Contextofolio.github.io',
};
