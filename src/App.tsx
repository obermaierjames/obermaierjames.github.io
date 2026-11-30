import MarginaliaPortfolioTemplate from "@/components/ui/marginalia-portfolio-template"
const img = (path: string) => import.meta.env.BASE_URL + path

const theme = {
  paper: "#F3EAE0", // light bg
  night: "#4B3A36", // dark bg
  ink: "#463A34",   // text on light bg
  pen: "#b16b6b",   // all drawn lines
  nightText: "#F1E6DC", // text on dark bg
}

// git add .
// git commit -m "Describe what changed"
// git push

export default function App() {
  return (
    <MarginaliaPortfolioTemplate

      sections={["cover", "hello", "education", "projects", "cases", "facts", "recs", "thanks"]}

      name="James Obermaier"
      role="Acoustic Engineer"
      title="Portfolio"
      location="State College, PA"
      docLabel="Professional/Creative Portfolio"
      colors={theme}
      
      greeting="Hello!"
      bio="I'm a graduate student in acoustics at Penn State, specializing in [engineering acoustics and noise control]. My interest lies in understanding how sound shapes the human experience and using that to make the things people interact with every day *sound and feel better*. I am currently conducting research under Dr. Daniel Russell on the acoustic properties of handheld sports equipment."
      portrait="Headshot.jpg"
      traits={["creative", "detail-oriented", "sociable", "passionate", "fast learner", "motivated"]}

      educationIntro = "I'm in the final semester of my master's degree, closing out my final classes and thesis. Looking to begin working full time in the fall (Late August/Early September 2027)."
      education={[
        { title: "M.S. Acoustics", place: "Penn State", period: "2024 – 2027", note: "GPA 3.86" },
        { title: "B.S. Interdisciplinary - Focus in Acoustic Engineering", place: "Worcester Polytechnic Institute", period: "2020 – 2024", note: "GPA 3.83 · High Distinction" },
      ]}
      cvNote = "check out my resume"
      cvUrl="/Obermaier Resume.pdf"
      languages={[
        { name: "MATLAB", level: "Signal Processing/Analysis" },
        { name: "Crystal Instruments EDM Modal", level: "Experimental Modal Analysis" },
        { name: "COMSOL Multiphysics", level: "Acoustic Simulation" },
        { name: "Ableton Live", level: "Music Production" },
      ]}

      projectsNote = "Looking for more skills? Check out some of the projects I've worked on!"

            projects={[
        {
          name: "Vibroacoustic Response of Ping Pong Paddles",
          kind: "Experimental modal analysis",
          year: "2026–27",
          summary: "What modal patterns are present in a ping pong paddle? How might they affect the impact sound? The performance? How do different materials affect these properties? These are some of the questions that sparked this research project, which I am conducting as part of my master's thesis.",
          challenge: "Set a foundation of knowledge for the modal properties of ping pong paddles, and determine how the modal response of a paddle affects the sound and performance.",
          images: [img("Results.jpg"), img("Ping Pong Testing.jpeg"), img("Paddle-COR.jpg")],
          tag: "Master's Thesis",
          stats: [
            { value: 260, suffix: "+", label: "impact points per paddle"},
            { value: 20, suffix: "+", label: "paddles tested" },
          ],
          href: img("projects/bat-modal-analysis.html"),
        },
        {
          name: "Custom Impedance Tube",
          kind: "Absorption/Reflection/Transmission Measurements",
          year: "2024",
          summary: "As a summer-long internship project at SharkNinja, I designed and built a custom impedance tube to measure the acoustic properties of generic foams and other materials. This involved designing the tube, sourcing and printing/machining parts, and validating the design with measurements.",
          challenge: "Design and build a relatively inexpensive impedance tube to measure the acoustic properties of materials.",
          images: [img("Impedance Tube CAD 1.jpg"), img("Impedance Tube.jpg"), img("Impedance Tube CAD 2.jpg")],
          tag: "Internship Project",
          href: img("projects/custom-impedance-tube.html"),
        },
      ]}

      facts={[
    { doodle: "guitar", text: "I play guitar and produce music on Ableton; Check out my band 'Mont View' " },
    { doodle: "camera", text: "In recent years, I've been documenting my adventures through photography" },
    { doodle: "plane", text: "I love traveling; I've been to Peru, Croatia, South Africa, Thailand, and more!" },
    { doodle: "headphones", text: "Being a musician and an acoustic engineer, I obviously have a huge appreciation for quality audio" },
    { doodle: "mountain", text: "I love doing anything and everything outdoors; Hiking, snowboarding, climbing, etc." },
    { doodle: "music", text: "Completely obsessed with live music, it's a dream of mine to open a live music venue :)" },
    ]}
    factsNote = "Doesn't fit on my professional resume"

    email = "obermaierjames@gmail.com"

    letter = 
    {"I love learning new things, especially when I can find a project I'm passionate about to apply it to. I work best when I'm hands-on and in a place where I can try and fail!\n\n My research has really revealed my love for experimentation. When I encounter a new question, I love brainstorming experiments that could answer it and figuring out what is possible, what is simplest, and what will give me the best answer.\n\n The beauty of this process to me is each time I get new results, I almost always come out with more questions than when I started!"}

    links = {[
    { label: "Linkedin", href: "https://www.linkedin.com/in/james-obermaier/" },
    { label: "Github", href: "https://github.com/obermaierjames" },
    { label: "My Band", href: "https://open.spotify.com/artist/1p8HTdAhTAc434G1l4kk43?si=GG3Qh005Se-MafE_aGdcEQ" },
    ]}

    recommendations={[
    { quote: "\"James is a quick learner that can tackle complex ideas and apply them to engineering challenges. Even though he was with Noise Control Engineering for a short time, he was able to pick up on concepts relating to marine acoustics and assist with model creation, model analysis, and field work. We are sorry to see him go.\"", name: "2025 | Jesse Spence", role: "President, Noise Control Engineering LLC" },
    { quote: "\"James reported to me as a Noise & Vibrations Engineer Intern shortly after he completed his undergraduate degree focused in Acoustic Engineering. His passion for the subject of acoustics was immediately evident as I would find him combing through various acoustic texts I had given him at every chance he could. I was able to quickly get him up to speed for acoustic measurements and analysis. His self-sufficiency encouraged me to trust him as the acoustic lead for a new Home Environment product, a role that he grew into immediately while also balancing an internship project of designing and validating an impedance tube for acoustic material characterizations. James has a knack for grasping technical acoustic concepts and rapidly applying them to his work. His technical acumen, coupled with his excellent interpersonal and communication skills, lead me to highly recommend James for any acoustic or engineering team. I hope that I have the pleasure of working with him again!\"", name: "2024 | Max Lacoma", role: "Acoustic Systems Engineer, Bose" },
    ]}
   />
  )
}