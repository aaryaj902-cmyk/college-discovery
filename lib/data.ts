export const MOCK_COLLEGES = [
  {
    id: "1", name: "Indian Institute of Technology Bombay", location: "Mumbai", state: "Maharashtra",
    type: "Government", fees: 250000, rating: 4.8, established: 1958, affiliation: "Autonomous (IIT)",
    website: "https://www.iitb.ac.in", imageUrl: null,
    courses: [
      { id: "c1", name: "B.Tech Computer Science", duration: "4 Years", fees: 250000, seats: 120, collegeId: "1" },
      { id: "c2", name: "B.Tech Electrical", duration: "4 Years", fees: 250000, seats: 80, collegeId: "1" },
      { id: "c3", name: "M.Tech AI & ML", duration: "2 Years", fees: 150000, seats: 40, collegeId: "1" },
    ],
    placements: [{ id: "p1", year: 2024, avgPackage: 2500000, highestPackage: 12000000, placementRate: 98, topRecruiters: ["Google","Microsoft","Amazon","Flipkart","Goldman Sachs"], collegeId: "1" }],
    reviews: [
      { id: "r1", author: "Rahul S.", rating: 5, comment: "World-class faculty and amazing research opportunities.", createdAt: new Date(), collegeId: "1" },
      { id: "r2", author: "Priya M.", rating: 4.5, comment: "Excellent campus life and great placement support.", createdAt: new Date(), collegeId: "1" },
    ],
  },
  {
    id: "2", name: "BITS Pilani", location: "Pilani", state: "Rajasthan",
    type: "Private", fees: 520000, rating: 4.6, established: 1964, affiliation: "Deemed University",
    website: "https://www.bits-pilani.ac.in", imageUrl: null,
    courses: [
      { id: "c4", name: "B.E. Computer Science", duration: "4 Years", fees: 520000, seats: 160, collegeId: "2" },
      { id: "c5", name: "B.E. Electronics", duration: "4 Years", fees: 520000, seats: 120, collegeId: "2" },
      { id: "c6", name: "M.Sc. Mathematics", duration: "5 Years", fees: 480000, seats: 60, collegeId: "2" },
    ],
    placements: [{ id: "p2", year: 2024, avgPackage: 1800000, highestPackage: 9500000, placementRate: 95, topRecruiters: ["Microsoft","Uber","Qualcomm","Samsung","Cisco"], collegeId: "2" }],
    reviews: [
      { id: "r3", author: "Amit K.", rating: 4.5, comment: "Great dual-degree program and internship culture.", createdAt: new Date(), collegeId: "2" },
      { id: "r4", author: "Sneha R.", rating: 5, comment: "Best college for self-motivated learners.", createdAt: new Date(), collegeId: "2" },
    ],
  },
  {
    id: "3", name: "Prestige Institute of Engineering, Management & Research", location: "Indore", state: "Madhya Pradesh",
    type: "Private", fees: 95000, rating: 4.1, established: 2003, affiliation: "RGPV",
    website: "https://www.piemr.edu.in", imageUrl: null,
    courses: [
      { id: "c7", name: "B.Tech AI & Data Science", duration: "4 Years", fees: 95000, seats: 60, collegeId: "3" },
      { id: "c8", name: "B.Tech Computer Science", duration: "4 Years", fees: 95000, seats: 120, collegeId: "3" },
      { id: "c9", name: "MBA", duration: "2 Years", fees: 120000, seats: 60, collegeId: "3" },
    ],
    placements: [{ id: "p3", year: 2024, avgPackage: 450000, highestPackage: 1200000, placementRate: 78, topRecruiters: ["Infosys","TCS","Wipro","Capgemini","HCL"], collegeId: "3" }],
    reviews: [
      { id: "r5", author: "Rohan V.", rating: 4, comment: "Good faculty and improving placement records.", createdAt: new Date(), collegeId: "3" },
      { id: "r6", author: "Anjali S.", rating: 4.2, comment: "Great environment and supportive staff.", createdAt: new Date(), collegeId: "3" },
    ],
  },
  {
    id: "4", name: "Delhi Technological University", location: "New Delhi", state: "Delhi",
    type: "Government", fees: 180000, rating: 4.4, established: 1941, affiliation: "State University",
    website: "https://dtu.ac.in", imageUrl: null,
    courses: [
      { id: "c10", name: "B.Tech Software Engineering", duration: "4 Years", fees: 180000, seats: 90, collegeId: "4" },
      { id: "c11", name: "B.Tech Information Technology", duration: "4 Years", fees: 180000, seats: 90, collegeId: "4" },
      { id: "c12", name: "M.Tech Computer Engineering", duration: "2 Years", fees: 120000, seats: 30, collegeId: "4" },
    ],
    placements: [{ id: "p4", year: 2024, avgPackage: 1200000, highestPackage: 5500000, placementRate: 90, topRecruiters: ["Amazon","Deloitte","Accenture","Paytm","InMobi"], collegeId: "4" }],
    reviews: [
      { id: "r7", author: "Vikram T.", rating: 4.5, comment: "Very strong alumni network and good lab facilities.", createdAt: new Date(), collegeId: "4" },
      { id: "r8", author: "Meera J.", rating: 4.3, comment: "Excellent tech fests and coding culture.", createdAt: new Date(), collegeId: "4" },
    ],
  },
  {
    id: "5", name: "Vellore Institute of Technology", location: "Vellore", state: "Tamil Nadu",
    type: "Private", fees: 198000, rating: 4.3, established: 1984, affiliation: "Deemed University",
    website: "https://vit.ac.in", imageUrl: null,
    courses: [
      { id: "c13", name: "B.Tech CSE", duration: "4 Years", fees: 198000, seats: 600, collegeId: "5" },
      { id: "c14", name: "B.Tech AI & ML", duration: "4 Years", fees: 210000, seats: 120, collegeId: "5" },
      { id: "c15", name: "B.Tech Biotech", duration: "4 Years", fees: 185000, seats: 90, collegeId: "5" },
    ],
    placements: [{ id: "p5", year: 2024, avgPackage: 850000, highestPackage: 4200000, placementRate: 88, topRecruiters: ["TCS","Cognizant","Wipro","Zoho","Oracle"], collegeId: "5" }],
    reviews: [
      { id: "r9", author: "Karthik P.", rating: 4.2, comment: "Massive campus and great international collaborations.", createdAt: new Date(), collegeId: "5" },
      { id: "r10", author: "Divya N.", rating: 4.4, comment: "The flexible course selection system is excellent.", createdAt: new Date(), collegeId: "5" },
    ],
  },
  {
    id: "6", name: "NIT Trichy", location: "Tiruchirappalli", state: "Tamil Nadu",
    type: "Government", fees: 140000, rating: 4.5, established: 1964, affiliation: "Autonomous (NIT)",
    website: "https://www.nitt.edu", imageUrl: null,
    courses: [
      { id: "c16", name: "B.Tech CSE", duration: "4 Years", fees: 140000, seats: 120, collegeId: "6" },
      { id: "c17", name: "B.Tech Mechanical", duration: "4 Years", fees: 140000, seats: 120, collegeId: "6" },
      { id: "c18", name: "M.Tech Data Science", duration: "2 Years", fees: 100000, seats: 20, collegeId: "6" },
    ],
    placements: [{ id: "p6", year: 2024, avgPackage: 1400000, highestPackage: 6000000, placementRate: 93, topRecruiters: ["Google","Samsung","L&T","Bosch","ISRO"], collegeId: "6" }],
    reviews: [
      { id: "r11", author: "Siddharth B.", rating: 4.6, comment: "Superb infrastructure and discipline-driven culture.", createdAt: new Date(), collegeId: "6" },
      { id: "r12", author: "Lavanya K.", rating: 4.4, comment: "Strong research output and very active clubs.", createdAt: new Date(), collegeId: "6" },
    ],
  },
  {
    id: "7", name: "Manipal Institute of Technology", location: "Manipal", state: "Karnataka",
    type: "Private", fees: 320000, rating: 4.2, established: 1957, affiliation: "MAHE",
    website: "https://manipal.edu/mit", imageUrl: null,
    courses: [
      { id: "c19", name: "B.Tech CSE", duration: "4 Years", fees: 320000, seats: 300, collegeId: "7" },
      { id: "c20", name: "B.Tech Mechatronics", duration: "4 Years", fees: 310000, seats: 60, collegeId: "7" },
    ],
    placements: [{ id: "p7", year: 2024, avgPackage: 900000, highestPackage: 3800000, placementRate: 85, topRecruiters: ["Infosys","Mindtree","Accenture","Capgemini","SAP"], collegeId: "7" }],
    reviews: [
      { id: "r13", author: "Akash M.", rating: 4.1, comment: "Great campus life and excellent international exposure.", createdAt: new Date(), collegeId: "7" },
    ],
  },
  {
    id: "8", name: "SRM Institute of Science and Technology", location: "Chennai", state: "Tamil Nadu",
    type: "Private", fees: 270000, rating: 4.0, established: 1985, affiliation: "Deemed University",
    website: "https://www.srmist.edu.in", imageUrl: null,
    courses: [
      { id: "c21", name: "B.Tech CSE", duration: "4 Years", fees: 270000, seats: 500, collegeId: "8" },
      { id: "c22", name: "B.Tech AI & DS", duration: "4 Years", fees: 280000, seats: 120, collegeId: "8" },
      { id: "c23", name: "MBA", duration: "2 Years", fees: 350000, seats: 120, collegeId: "8" },
    ],
    placements: [{ id: "p8", year: 2024, avgPackage: 700000, highestPackage: 3200000, placementRate: 82, topRecruiters: ["Wipro","IBM","Deloitte","EY","KPMG"], collegeId: "8" }],
    reviews: [
      { id: "r14", author: "Rachel D.", rating: 4.0, comment: "Very discipline-focused with strong industry ties.", createdAt: new Date(), collegeId: "8" },
    ],
  },
];
