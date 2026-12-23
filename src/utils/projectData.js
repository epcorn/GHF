import {
  Apple,
  BookType,
  BottleWine,
  Cross,
  DoorStairwell,
  FlaskConical,
  Gem,
  HeartPlus,
  HeartPulse,
  House,
  HousePlus,
  LayoutPanelTop,
  Microscope,
  Ribbon,
  ShieldCheck,
  SquareActivity,
  Trophy,
  TvMinimalPlay,
  UserGroup,
  UserRoundGroup,
  ZodiacLibra,
} from "lucide-react";

import child from "../assets/images/projects/child.jpeg";
import healthcare from "../assets/images/projects/healthcare.jpeg";
import oldAge from "../assets/images/projects/old_age.jpeg";
import meditation from "../assets/images/projects/meditation.jpeg";
import templeReligious from "../assets/images/projects/temple.jpeg";
import medicalResearch from "../assets/images/projects/research.jpeg";

const projectData = {
  quickProjects: [
    {
      id: 1,
      title: "Child Education",
      img: "/src/images/projects/child.jpeg",
      name: "child",
    },
    {
      id: 2,
      title: "Medical Aid & Healthcare Support",
      img: "/src/images/projects/healthcare.jpeg",
      name: "healthcare",
    },
    {
      id: 3,
      title: "Old Age Home",
      img: "/src/images/projects/old_age.jpeg",
      name: "oldAge",
    },
    {
      id: 4,
      title: "Multi-Religious Wellness & Meditation Centre",
      img: "/src/images/projects/meditation.jpeg",
      name: "meditation",
    },
    {
      id: 5,
      title: "Temple & Religious Infrastructure Development",
      img: "/src/images/projects/temple.jpeg",
      name: "templeReligious",
    },
    {
      id: 6,
      title: "Development Medical Research & Diagnostic Centre",
      img: "/src/images/projects/research.jpeg",
      name: "medicalResearch",
    },
  ],
  projects: {
    child: {
      id: 1,
      title: "Child Education",
      img: child,
      subheading: "Building Brighter Futures Through Education",
      content:
        "At Giving Hope Foundation, we believe that every child deserves the opportunity to receive quality education and build a better future, regardless of their social or economic background. Education is not just about gaining knowledge; it is about developing confidence, discovering potential, and creating opportunities for a better life. Through our Child Education initiative, we aim to support underprivileged children by improving access to learning resources, educational guidance, mentorship, and essential academic support. Our vision is to create an environment where every child can learn, grow, dream, and achieve their full potential, becoming a confident individual who contributes positively to society.",
      objectives: [
        "Provide educational opportunities to children from economically weaker communities.",
        "Support access to books, stationery, uniforms, and essential learning materials.",
        "Encourage school enrolment and reduce educational barriers.",
        "Promote mentorship, skill development, and personal growth.",
        "Create awareness about the importance of education among families.",
      ],
      keysInitiatives: [
        {
          icon: FlaskConical,
          key: "Educational Support",
          point:
            "Providing essential school supplies, books, uniforms, and other educational resources.",
        },
        {
          icon: BookType,
          key: "Learning & Mentorship",
          point:
            "Encouraging children through additional learning support, mentoring, and guidance.",
        },
        {
          icon: TvMinimalPlay,
          key: "Digital Education",
          point:
            "Promoting access to digital learning tools and modern educational resources.",
        },
        {
          icon: Ribbon,
          key: "Community Awareness",
          point:
            "Motivating parents and communities to prioritize children's education.",
        },
      ],
      impacts: [
        "Increased access to quality education.",
        "Improved learning opportunities and academic development.",
        "Greater confidence and self-reliance among children.",
        "Better opportunities for future employment and growth.",
      ],
      belief:
        "Every educated child represents a stronger community and a brighter tomorrow.",
    },
    healthcare: {
      id: 2,
      title: "Medical Aid & Healthcare Support",
      img: healthcare,
      subheading: "Making Healthcare Accessible to Everyone",
      content:
        "Healthcare is a basic necessity and an essential part of human well-being. However, many individuals and families face financial and social challenges in accessing proper medical treatment, nursing assistance, and essential healthcare facilities. Giving Hope Foundation aims to bridge this gap through its Medical Aid initiative by supporting people in need with medical assistance, nursing care, patient support, healthcare awareness, and access to essential medical services. We strive to extend a helping hand to vulnerable individuals, particularly those who cannot afford necessary treatment, ensuring that financial limitations do not become a barrier to receiving care, compassion, and medical attention.",
      objectives: [
        "Assist economically weaker families with essential medical expenses.",
        "Support access to qualified nursing and patient-care services.",
        "Facilitate medical consultations and healthcare guidance.",
        "Organize health awareness programmes and medical camps.",
        "Help vulnerable individuals receive timely medical attention.",
      ],
      keysInitiatives: [
        {
          icon: FlaskConical,
          key: "Medical Financial Assistance",
          point:
            "Helping deserving individuals with essential treatment and medical expenses.",
        },
        {
          icon: HeartPulse,
          key: "Nursing & Patient Care",
          point:
            "Facilitating nursing assistance, patient monitoring, and care support.",
        },
        {
          icon: SquareActivity,
          key: "Healthcare Awareness",
          point:
            "Promoting awareness about hygiene, preventive healthcare, and healthy lifestyles.",
        },
        {
          icon: HousePlus,
          key: "Medical Camps",
          point:
            "Supporting health check-ups, basic screenings, and community healthcare initiatives. ",
        },
      ],
      impacts: [
        "Improved access to essential healthcare.",
        "Reduced financial pressure on disadvantaged families.",
        "Better patient care and medical awareness.",
        "Healthier and more informed communities.",
      ],
      belief:
        "Healthcare should be accessible to everyone, not limited by financial circumstances.",
    },
    oldAge: {
      id: 3,
      title: "Old Age Home",
      img: oldAge,
      subheading: "A Place of Care, Comfort, Respect & Dignity",
      content:
        "Growing older should never mean living without care, companionship, or security. Every senior citizen deserves a peaceful and dignified life surrounded by kindness, understanding, and support. Through our Old Age Home initiative, Giving Hope Foundation envisions creating a safe and welcoming environment where elderly individuals can experience comfort, respect, and a sense of belonging. Our aim is to provide essential accommodation, nutritious meals, healthcare assistance, emotional support, and opportunities for social interaction. Beyond meeting their everyday needs, we aspire to bring happiness into their lives by creating a caring community where every elderly person feels valued, respected, and never alone.",
      objectives: [
        "Provide safe and comfortable accommodation for elderly individuals.",
        "Ensure access to nutritious food and essential healthcare.",
        "Promote emotional well-being and companionship.",
        "Encourage active and meaningful lifestyles.",
        "Create a respectful and supportive living environment.",
      ],
      keysInitiatives: [
        {
          icon: House,
          key: "Residential Care",
          point: "Providing a clean, safe, and comfortable living environment.",
        },
        {
          icon: Cross,
          key: "Healthcare & Nursing",
          point:
            "Facilitating regular health check-ups, medical assistance, and nursing support.",
        },
        {
          icon: Apple,
          key: "Nutrition & Daily Care",
          point:
            "Ensuring nutritious meals and assistance with everyday activities.",
        },
        {
          icon: Trophy,
          key: "Recreation & Companionship",
          point:
            "Organizing group activities, celebrations, meditation, and social gatherings.",
        },
      ],
      impacts: [
        "Improved quality of life for senior citizens.",
        "Better physical and emotional well-being.",
        "Reduced loneliness and social isolation.",
        "A safe environment built around dignity and respect.",
      ],
      belief:
        "Healthcare should be accessible to everyone, not limited by financial circumstances.",
    },
    meditation: {
      id: 4,
      title: "Multi-Religious Wellness & Meditation Centre",
      img: meditation,
      subheading: "Promoting Inner Peace, Spiritual Growth & Harmony",
      content:
        "True well-being comes from maintaining harmony between the mind, body, and spirit. In today's fast-moving world, individuals often experience stress, emotional challenges, and a loss of inner balance. Giving Hope Foundation envisions establishing a multi-religious wellness and meditation centre that welcomes people from all faiths, cultures, and backgrounds. The centre will provide opportunities for meditation, spiritual learning, mindfulness, self-reflection, and emotional healing in a peaceful and inclusive environment. By encouraging respect for different religious traditions and promoting universal values of compassion, humanity, and unity, we aim to create a space where individuals can discover inner strength, develop a positive outlook, and experience lasting peace and spiritual growth.",
      objectives: [
        "Promote peace, harmony, and respect among different religions and communities.",
        "Provide a peaceful environment for meditation and spiritual learning.",
        "Encourage emotional wellness and stress management.",
        "Support holistic personal development and inner healing.",
        "Create opportunities for interfaith dialogue and community interaction.",
      ],
      keysInitiatives: [
        {
          icon: FlaskConical,
          key: "Meditation & Mindfulness",
          point:
            "Organizing meditation sessions and mindfulness programmes to encourage mental peace and emotional balance.",
        },
        {
          icon: DoorStairwell,
          key: "Spiritual Learning",
          point:
            "Providing opportunities to explore spiritual teachings, values, and wisdom from different traditions.",
        },
        {
          icon: ZodiacLibra,
          key: "Interfaith Harmony",
          point:
            "Encouraging mutual understanding, respect, and peaceful interaction among people of different religious backgrounds.",
        },
        {
          icon: Gem,
          key: "Wellness Programmes",
          point:
            "Conducting activities focused on relaxation, self-awareness, positive thinking, and emotional well-being.",
        },
        {
          icon: UserGroup,
          key: "Community Gatherings",
          point:
            "Creating opportunities for individuals and families to connect, share experiences, and build meaningful relationships.",
        },
      ],
      impacts: [
        "Greater awareness of mental and spiritual well-being.",
        "Stronger understanding and respect among different communities.",
        "Improved emotional balance and inner peace.",
        "A supportive environment for personal and spiritual growth.",
      ],
      belief: "Different paths, one purpose – peace, compassion, and humanity.",
    },
    templeReligious: {
      id: 5,
      title: "Temple & Religious Infrastructure Development",
      img: templeReligious,
      subheading: "Preserving Faith, Culture & Spiritual Heritage",
      content:
        "Places of worship hold deep cultural, spiritual, and social significance, bringing people together through faith, traditions, and shared values. They provide spaces for prayer, reflection, community gatherings, and the preservation of religious heritage. Giving Hope Foundation aims to contribute towards the development, renovation, installation, and improvement of temples and religious infrastructure, helping communities maintain and strengthen their spiritual connections. Through this initiative, we envision supporting the creation of well-maintained and welcoming religious spaces, preserving traditional values, encouraging cultural activities, and providing better facilities for devotees and visitors. Our purpose is to protect spiritual heritage while creating meaningful spaces that inspire faith, unity, peace, and community participation.",
      objectives: [
        "Support the construction and development of religious places.",
        "Assist in the renovation and maintenance of existing temples and spiritual spaces.",
        "Promote the preservation of traditional architecture and cultural heritage.",
        "Improve facilities for devotees and community members.",
        "Encourage religious values, cultural awareness, and community participation.",
      ],
      keysInitiatives: [
        {
          icon: FlaskConical,
          key: "Temple Development",
          point:
            "Supporting the development and improvement of temples and other religious spaces.",
        },
        {
          icon: LayoutPanelTop,
          key: "Religious Installations",
          point:
            "Facilitating the installation and development of religious structures, idols, prayer facilities, and associated infrastructure.",
        },
        {
          icon: BottleWine,
          key: "Renovation & Restoration",
          point:
            "Supporting the restoration and maintenance of existing religious places.",
        },
        {
          icon: UserRoundGroup,
          key: "Community Facilities",
          point:
            "Improving essential facilities such as drinking water, sanitation, seating, accessibility, and visitor areas.",
        },
        {
          icon: UserRoundGroup,
          key: "Cultural & Spiritual Activities",
          point:
            "Encouraging religious celebrations, cultural programmes, and community gatherings.",
        },
      ],
      impacts: [
        "Preservation of religious and cultural heritage.",
        "Improved infrastructure and facilities for devotees.",
        "Stronger community participation and relationships.",
        "Greater opportunities for spiritual and cultural activities.",
      ],
      belief:
        "Preserving our spiritual heritage helps strengthen our values, culture, and connection with future generations",
    },
    medicalResearch: {
      id: 6,
      title: "Development Medical Research & Diagnostic Centre",
      img: medicalResearch,
      subheading:
        "Advancing Healthcare Through Research, Innovation & Early Diagnosis",
      content:
        "Quality healthcare begins with accurate diagnosis, timely medical attention, and continuous advancement in medical research. Many communities continue to face challenges in accessing reliable diagnostic facilities, affordable testing, and modern healthcare services. Recognizing this need, Giving Hope Foundation envisions developing a dedicated Medical Research and Diagnostic Centre focused on improving healthcare accessibility and supporting scientific advancement. The proposed centre aims to promote early disease detection, essential diagnostic investigations, medical research, preventive healthcare, and awareness programmes through appropriate technology and professional expertise. By creating opportunities for reliable testing, research collaboration, and accessible medical support, we aspire to contribute towards healthier communities and a future where quality healthcare is within everyone's reach.",
      objectives: [
        "Develop accessible and reliable diagnostic facilities.",
        "Promote early detection and prevention of diseases.",
        "Encourage medical and healthcare research.",
        "Support affordable diagnostic services for underserved communities.",
        "Improve healthcare awareness through scientific knowledge.",
      ],
      keysInitiatives: [
        {
          icon: FlaskConical,
          key: "Diagnostic Services",
          point:
            "Developing facilities for essential medical tests, laboratory investigations, and health screenings.",
        },
        {
          icon: Microscope,
          key: "Medical Research",
          point:
            "Encouraging research initiatives focused on disease prevention, diagnosis, and healthcare improvement.",
        },
        {
          icon: ShieldCheck,
          key: "Early Detection Programmes",
          point:
            "Organizing screening initiatives to identify potential health concerns at an early stage.",
        },
        {
          icon: HeartPulse,
          key: "Healthcare Technology",
          point:
            "Promoting the use of modern diagnostic equipment and appropriate medical technologies.",
        },
        {
          icon: HeartPlus,
          key: "Community Healthcare",
          point:
            "Supporting affordable testing and medical guidance for individuals from economically weaker communities.",
        },
      ],
      impacts: [
        "Improved access to diagnostic services.",
        "Greater awareness of preventive healthcare.",
        "Better opportunities for early disease detection.",
        "Increased contribution towards medical research.",
        "Improved healthcare support for underserved communities.",
      ],
      belief:
        "Better research, accurate diagnosis, and early intervention can create healthier communities and save lives.",
    },
  },
};

export default projectData;
