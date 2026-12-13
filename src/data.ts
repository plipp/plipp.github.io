// All content lives here. Edit text and numbers; the layout adapts.
export const facts = [
  { value: '30+ years', label: 'building software professionally, since 1995' },
  { value: '~400', label: 'colleagues use CorFlow, the process system I build at Cornelsen' },
  { value: '2025', label: 'joined the Cornelsen AI Guild to bring AI into daily development' },
]

export const eras = [
  { years: '1995 to 2004', tech: 'C/C++, Java, enterprise platforms', where: 'Siemens, iXOS, FAST' },
  { years: '2004 to 2014', tech: 'Java, Spring, REST APIs, web and mobile web', where: 'Biotronik, Immobilien Scout' },
  { years: '2014 to 2019', tech: 'Scala, Python, AWS, Docker, Kubernetes', where: 'E-POST, Zalando, neuland' },
  { years: '2019 to today', tech: 'Spring Boot, Kotlin, Vue 3, Terraform, AI-assisted development', where: 'idealo, Gropyus, Cornelsen' },
]

// TODO: add one measurable result per role (time saved, scale, adoption).
export const roles = [
  {
    company: 'Cornelsen Verlags GmbH', url: 'https://www.cornelsen.de/',
    title: 'Senior Software Engineer', period: '2021 to today',
    summary: 'CorFlow is Cornelsen\u2019s internal process management system. About 400 people use it, usually only every few months, so it has to be clear without training.',
    points: [
      'Build the Spring Boot 3 / Java backend with Flowable as the process engine',
      'Build the Vue 3 frontend',
      'Automate the cloud infrastructure setup with Terraform',
    ],
  },
  {
    company: 'idealo internet GmbH', url: 'https://www.idealo.de/',
    title: 'Senior Software Engineer', period: '2019 to 2020',
    summary: 'The price alert feature, plus the next-generation private cloud platform.',
    points: [
      'Built and ran the price alert microservices and their frontends (Java, React, Spring Boot)',
      'Automated setup and functional checks of Rancher with Terraform, RKE and Argo CD',
    ],
  },
  {
    company: 'Zalando SE', url: 'https://www.zalando.de/',
    title: 'Senior Software Engineer', period: '2015 to 2017',
    summary: 'Backend and data science on AWS.',
    points: [
      'Built and ran a workbench for fast development and deployment of prediction models (Python, Django, scikit-learn)',
      'Built and ran REST microservices (Scala, Play, Akka) delivering web analytics data',
    ],
  },
]

export const earlier = [
  { years: '2020 to 2021', company: 'GROPYUS', what: 'Kotlin microservices in Azure for a building operating system' },
  { years: '2018 to 2019', company: 'neuland', what: 'split a monolithic e-commerce architecture into services, built container and cloud infrastructure' },
  { years: '2014 to 2015', company: 'Deutsche Post E-POST', what: 'REST microservices and backends for the E-POST portal' },
  { years: '2007 to 2014', company: 'Immobilien Scout', what: 'mobile web site, REST API design for property search' },
  { years: '1995 to 2007', company: 'Siemens, iXOS, FAST, Biotronik', what: 'C/C++ and Java platforms, a document management framework, enterprise search services' },
]

// TODO: add numbers (teams reached, talks given, adoption) if you have them.
export const guild = {
  title: 'Cornelsen AI Guild',
  period: 'Since 2025',
  summary: 'I help development teams use AI in their daily work, and work on bringing it into every phase of product development.',
  points: [
    'Promote GitHub Copilot and Claude Code in the development teams',
    'Give lightning talks that share practical techniques',
    'Extend AI use across the whole lifecycle, from ideation to testing',
  ],
}

export const education = [
  { what: 'Dipl.-Ing. Electrical Engineering (Technical Computer Science)', where: 'RWTH Aachen', years: '1989 to 1994' },
  { what: 'Telecommunications Technician (apprenticeship)', where: 'Fernmeldeamt 4 D\u00fcsseldorf', years: '1986 to 1989' },
]

export const links = [
  { label: 'GitHub', href: 'https://github.com/plipp' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/patricia-lipp/' },
  { label: 'Xing', href: 'https://www.xing.com/profile/Patricia_Lipp2/' },
]
