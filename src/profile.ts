export const person = {
  name: 'Sahan Randika Kalutarage',
  author: 'Sahan Kalutarage',
  signature: 'Sahan Randika',
  role: 'Computer Science PhD Student & Software Engineer',
  city: 'San Antonio, Texas',
  email: 'sahan.randika.kalutarage@gmail.com',
  site: 'https://shnrndk.github.io/',
  cv: './cv.pdf',
  advisor: 'Professor Xiaoyin Wang',
  advisorUrl: 'https://www.cs.utsa.edu/~xwang/',
  internship: { season: 'Summer 2027', until: '2027-06-01' },
  intro:
    'My doctoral research at UT San Antonio focuses on automated software testing for augmented reality (AR) applications. Before my PhD, I was a Senior Software Engineer at WSO2, where I built and maintained software for managing enterprise APIs.',
}
export const links = {
  GitHub: 'https://github.com/shnrndk',
  LinkedIn: 'https://www.linkedin.com/in/sahan-randika/',
  'Google Scholar':
    'https://scholar.google.com/citations?user=SQXTo9gAAAAJ&hl=en',
  Medium: 'https://shnrndk.medium.com/',
  Email: 'mailto:' + person.email,
}

export const interests = [
  ['Software engineering', 'experience'],
  ['Automated software testing', 'ar'],
  ['Large language models', 'llms'],
  ['Augmented reality', 'ar'],
]

export const jobs = [
  {
    id: 'utsa',
    org: 'The University of Texas at San Antonio',
    city: 'San Antonio, TX',
    logo: 'utsa.jpg',
    roles: [['Graduate Research and Teaching Assistant', 'Aug 2024 – Present']],
    points: [
      'I split my appointment evenly between research (50%) and teaching (50%) under Professor Xiaoyin Wang.',
      'My research focuses on software reliability in augmented reality applications and the role of large language models in software testing.',
      'In Software Testing and Quality, I help undergraduate and graduate students automate tests, review their code and give feedback on assignments.',
    ],
  },
  {
    id: 'wso2',
    org: 'WSO2',
    city: 'Colombo, Sri Lanka',
    logo: 'wso2.png',
    roles: [
      ['Senior Software Engineer', 'Feb 2024 – Aug 2024'],
      ['Software Engineer', 'May 2022 – Jan 2024'],
    ],
    points: [
      'I worked on API Manager, APICTL, Micro Integrator and Streaming Integrator. I added resource-level logging so developers could investigate a single endpoint without turning on logs for an entire API.',
      'I replaced XML with JSON for configuring custom API lifecycle states, expanded support for spaces in API names and added a way to change an API’s provider.',
      'I delivered over 80 patches, resolved database deadlocks and concurrency bugs, addressed security vulnerabilities and ported FIPS support to API Manager 4.2.',
      'I became an open-source committer and contributed to releases 4.2 and 4.3. I led a small team during release work, reviewed designs and pull requests, mentored new engineers and ran automated and manual tests.',
    ],
    tools:
      'Java, Python, JavaScript, React, REST APIs, Apache Synapse, Apache Solr, OSGi, Maven, Jenkins, Docker, JUnit, Mockito, Cypress, JMeter, MySQL, PostgreSQL, Git, Swagger, OpenAPI',
  },
  {
    id: 'gsoc',
    org: 'Google Summer of Code',
    city: 'Remote',
    logo: 'gsoc.jpg',
    roles: [['Open-source contributor · DNSTool', 'May – Aug 2021']],
    points: [
      'I built a web interface for monitoring domains, IP addresses and DNS records. Users could upload lists, manage scans and schedule future checks.',
    ],
    tools: 'React, Redux, Firebase, Material UI',
    url: 'https://summerofcode.withgoogle.com/archive/2021/projects/4711571913179136/',
  },
  {
    id: 'squarecle',
    org: 'Squarecle Technologies',
    city: 'Colombo, Sri Lanka · Remote',
    logo: 'squarecle.jpg',
    roles: [['Part-time Full Stack Developer', 'Nov 2020 – Apr 2021']],
    points: [
      'I built features for Brighterbee, an online learning platform, using React, Node.js, Express.js and MySQL.',
    ],
  },
  {
    id: 'score',
    org: 'SCoRe LAB',
    city: 'Colombo, Sri Lanka · Remote',
    logo: 'score.jpg',
    roles: [['Software Engineer Intern', 'Oct 2020 – Apr 2021']],
    points: [
      'I worked on Bug Zero, a vulnerability reporting platform, and Safe In, a contact-tracing app. I developed web and desktop features, worked with containerized microservices and wrote automated unit tests.',
    ],
    tools: 'React, Node.js, MongoDB, Docker, Electron.js, Mocha, Chai',
  },
]
export const research = [
  {
    id: 'ar',
    label: 'Doctoral research',
    title: 'Automated testing of augmented reality applications',
    question: 'How do we define correct behavior when the physical environment is part of the input?',
    text: 'An AR app can show two different views of the same scene and be correct in both. For example, a virtual object on a table should look different from another angle while staying in the same place on the table. My research focuses on the challenge of testing this kind of spatial consistency.',
  },
  {
    id: 'llms',
    label: 'Research interest',
    title: 'Large language models for software testing',
    question: 'What does a passing test actually tell us?',
    text: 'A generated unit test can run successfully without checking the behavior a developer intended. I’m interested in how developers and students evaluate the quality of AI-generated tests and recognize gaps in what they check.',
  },
  {
    id: 'ipv4',
    label: 'Undergraduate research',
    title: 'Internet measurement and IPv4 classification',
    question: 'What can the services on a host tell us about its IP address?',
    text: 'We combined Internet-wide measurements from millions of addresses with network ownership (ASN) and WHOIS records. We trained models using about 130,000 addresses published by cloud providers to identify cloud, hosting, CDN, VPN and proxy services.',
    more: 'I used Python, pandas, scikit-learn, TensorFlow, Dask, Google Cloud Platform, Terraform and Ansible.',
  },
]
export const papers = [
  {
    id: 'raid',
    short: 'RAID 2026',
    title:
      'To WASM or Not to WASM: Evaluation of Browser Fingerprinting Defenses Under WASM Based Obfuscation',
    authors: [
      'A H M Nazmus Sakib',
      'Mahsin Bin Akram',
      'Joseph Spracklen',
      person.author,
      'Raveen Wijewickrama',
      'Igor Bilogrevic',
      'Murtuza Jadliwala',
    ],
    venue:
      '29th International Symposium on Research in Attacks, Intrusions and Defenses',
    details: 'Springer Nature · November 1, 2026 · pp. 281–312',
    summary:
      'This collaborative study evaluated how well browser fingerprinting defenses work when WebAssembly obscures fingerprinting code.',
    doi: '10.1007/978-3-032-42929-2_11',
    extra: ['Preprint', 'https://arxiv.org/abs/2508.21219'],
  },
  {
    id: 'icter',
    short: 'ICTer 2022',
    title:
      'Categorizing the IPv4 Address Space Based on Services Running on IPs',
    authors: [person.author, 'Kasun De Zoyza'],
    venue:
      '22nd International Conference on Advances in ICT for Emerging Regions',
    details: 'IEEE · 2022 · pp. 86–91',
    summary:
      'We used machine learning to classify IPv4 addresses based on the services running on each host. ICTer selected this work as one of the conference’s excellent papers.',
    doi: '10.1109/ICTer58063.2022.10024092',
    extra: [
      'Colombo symposium abstract',
      'https://cmb.ac.lk/ars-2022#proceedings',
    ],
  },
]
export const degrees = [
  {
    school: jobs[0].org,
    logo: jobs[0].logo,
    degree: 'PhD in Computer Science',
    dates: 'Aug 2024 – Present',
    record: 'Expected May 2029 · GPA 3.98',
    note: 'I study software engineering, automated testing, AI, large language models and augmented reality.',
  },
  {
    school: 'University of Colombo School of Computing',
    logo: 'ucsc.jpg',
    degree: 'BSc (Honours) in Computer Science',
    dates: '2018 – 2022 · Sri Lanka',
    record: 'Second Class Upper Division · GPA 3.64/4.00',
    note: 'Classification of IP Addresses in IPv4 Address Space Based on Running Services on Hosts',
  },
]
export const highlights = [
  ['2+', 'Years in software engineering', 'wso2'],
  [String(papers.length), 'Peer-reviewed full papers', 'publication'],
  ['GSoC 2021', 'Open-source contributor', 'gsoc'],
  ['PhD', 'Computer Science at UT San Antonio', 'education'],
]
export const achievements = [
  ['2024', 'Promoted to Senior Software Engineer at WSO2', 'wso2'],
  ['WSO2', 'Open-source committer', 'wso2'],
  ['2022', 'Excellent paper recognition at ICTer', 'icter'],
  ['2021', 'Google Summer of Code contributor', 'gsoc'],
  ['2020', 'Digital Media Manager, UCSC ISACA Student Group', 'education'],
]
export const skills = {
  'Programming languages': [
    'Java',
    'Python',
    'JavaScript',
    'C',
    'C++',
    'SQL',
    'Shell Scripting',
  ],
  'Software engineering': [
    'Software Engineering',
    'REST APIs',
    'API Management',
    'Microservices',
    'Backend Engineering',
    'Distributed Systems',
    'Software Design',
    'Git',
    'OpenAPI',
  ],
  'Software testing': [
    'Automated Software Testing',
    'Unit Testing',
    'Integration Testing',
    'Performance Testing',
    'Software Reliability',
    'JUnit',
    'Mockito',
    'Cypress',
    'JMeter',
    'Appium',
  ],
  'Artificial intelligence and research': [
    'Large Language Models',
    'Generative AI',
    'Machine Learning',
    'Scikit-learn',
    'TensorFlow',
    'PyTorch',
    'Pandas',
    'NumPy',
    'OpenCV',
  ],
  'Mobile and augmented reality': [
    'Mobile Application Development',
    'Android Development',
    'ARCore',
    'Augmented Reality',
    'Android Debug Bridge (ADB)',
  ],
  Frameworks: [
    'React',
    'Node.js',
    'Spring Boot',
    'Express.js',
    'Flask',
    'Angular',
  ],
  'Cloud and DevOps': [
    'Docker',
    'Jenkins',
    'Maven',
    'CI/CD',
    'AWS',
    'Google Cloud Platform',
    'Terraform',
    'Ansible',
  ],
  Databases: ['MySQL', 'PostgreSQL', 'MongoDB', 'Microsoft SQL Server', 'H2'],
}
