/* CBC Compass — curriculum data (checked November 2026)
   Sourced from KICD curriculum designs and the Ministry of Education senior
   school circular on subject implementation.
   Used by assets/js/subjects.js and assets/js/finder.js. */

window.CBC_DATA = {
  updated: "November 2026",

  coreSubjects: [
    "English",
    "Kiswahili or Kenyan Sign Language (KSL)",
    "Core Mathematics (STEM) or Essential Mathematics (other pathways)",
    "Community Service Learning (CSL)"
  ],

  pathways: [
    {
      id: "stem",
      name: "STEM",
      full: "Science, Technology, Engineering and Mathematics",
      tagline: "Build, test, fix, invent.",
      summary:
        "For learners who like digging into how things work — the human body, machines, code, soil, circuits. STEM is the largest pathway and the usual route into medicine, engineering, technology and the applied sciences. Learners here take Core Mathematics.",
      maths: "Core Mathematics",
      suits: [
        "You enjoy experiments, numbers and figuring out why something failed",
        "You are comfortable with mathematics and long problem sets",
        "You like making or repairing things with your hands",
        "You are aiming at medicine, engineering, computing or research"
      ],
      tracks: [
        {
          name: "Pure Sciences",
          note: "The classic laboratory route — the combination behind medicine, engineering, pharmacy, veterinary science and research.",
          subjects: ["Mathematics", "Physics", "Chemistry", "Biology"]
        },
        {
          name: "Applied Sciences",
          note: "Science applied to real settings: farms, kitchens, clinics, computers and laboratories.",
          subjects: ["General Science", "Computer Studies", "Home Science", "Agriculture"]
        },
        {
          name: "Technical Studies",
          note: "Hands-on trades and technology. Learners here can earn dual certification — the KCBE at Grade 12 plus an artisan-equivalent certificate from a recognised industrial training institution.",
          subjects: [
            "Aviation",
            "Building Construction",
            "Electricity",
            "Metalwork",
            "Power Mechanics",
            "Woodwork",
            "Media Technology",
            "Marine and Fisheries Technology"
          ]
        }
      ],
      complementary: ["Geography", "Business Studies", "Computer Studies"],
      careers: [
        "Doctor or clinical officer",
        "Civil, electrical or mechanical engineer",
        "Software developer",
        "Pharmacist",
        "Pilot or aircraft technician",
        "Agricultural officer",
        "Quantity surveyor",
        "Laboratory technologist"
      ]
    },
    {
      id: "social",
      name: "Social Sciences",
      full: "Social Sciences",
      tagline: "People, language, systems, business.",
      summary:
        "For learners who are drawn to people, words, society and enterprise. Social Sciences covers languages and literature, the humanities, religious education and business studies — the ground under law, teaching, journalism, accounting and public service. Learners here take Essential Mathematics.",
      maths: "Essential Mathematics",
      suits: [
        "You read widely and write well",
        "You are curious about people, history, law and how society works",
        "You enjoy debate, argument and languages",
        "You are aiming at law, teaching, media, business or public service"
      ],
      tracks: [
        {
          name: "Languages and Literature",
          note: "Local and international languages, literature and sign language — for communicators, translators, writers and teachers.",
          subjects: [
            "Literature in English",
            "Indigenous Languages",
            "Fasihi ya Kiswahili",
            "Sign Language",
            "Arabic",
            "French",
            "German",
            "Mandarin Chinese"
          ]
        },
        {
          name: "Humanities and Business Studies",
          note: "Society, faith, place and money — the foundation for law, economics, commerce, tourism and public administration.",
          subjects: [
            "History and Citizenship",
            "Geography",
            "Business Studies",
            "Christian Religious Education",
            "Islamic Religious Education",
            "Hindu Religious Education"
          ]
        }
      ],
      complementary: ["Mathematics", "Computer Studies", "General Science"],
      careers: [
        "Lawyer or magistrate",
        "Teacher or lecturer",
        "Journalist or broadcaster",
        "Accountant or auditor",
        "Diplomat or civil servant",
        "Entrepreneur",
        "Counsellor or social worker",
        "Tourism and hospitality manager"
      ]
    },
    {
      id: "arts",
      name: "Arts and Sports Science",
      full: "Arts and Sports Science",
      tagline: "Perform, create, compete.",
      summary:
        "For learners whose strength is creative or physical — music, film, visual art, performance and sport. The smallest of the three pathways, and the one most likely to need subjects borrowed from another pathway to build a full timetable. Learners here take Essential Mathematics.",
      maths: "Essential Mathematics",
      suits: [
        "You perform, draw, design, sing or play an instrument",
        "You train or compete in sport and want to go further with it",
        "You learn best by making and doing rather than reading",
        "You are aiming at creative industries, media, sport or arts education"
      ],
      tracks: [
        {
          name: "Arts",
          note: "Studio, stage and screen — for performers, designers, film makers and art teachers.",
          subjects: ["Music and Dance", "Fine Arts", "Theatre and Film"]
        },
        {
          name: "Sports Science",
          note: "Athletics plus the science behind it — coaching, sports medicine, fitness and sports management. This track offers fewer subjects than the others, so check what your school pairs it with.",
          subjects: ["Sports and Recreation"]
        }
      ],
      complementary: [
        "Any Social Sciences subject",
        "Computer Studies",
        "General Science",
        "Mathematics",
        "Business Studies",
        "Media Technology"
      ],
      careers: [
        "Musician or performer",
        "Film maker or editor",
        "Graphic or fashion designer",
        "Professional athlete",
        "Coach or sports scientist",
        "Music or art teacher",
        "Sports administrator",
        "Media producer"
      ]
    }
  ]
};
