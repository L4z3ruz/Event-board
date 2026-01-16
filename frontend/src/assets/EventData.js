// src/data/events.js

// Pre-selected Pexels images
const pexelImages = [
  "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=400&h=250",
  "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=400&h=250",
  "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400&h=250",
  "https://images.pexels.com/photos/1181678/pexels-photo-1181678.jpeg?auto=compress&cs=tinysrgb&w=400&h=250",
  "https://images.pexels.com/photos/1181679/pexels-photo-1181679.jpeg?auto=compress&cs=tinysrgb&w=400&h=250",
  "https://images.pexels.com/photos/1181680/pexels-photo-1181680.jpeg?auto=compress&cs=tinysrgb&w=400&h=250",
  "https://images.pexels.com/photos/1181681/pexels-photo-1181681.jpeg?auto=compress&cs=tinysrgb&w=400&h=250",
  "https://images.pexels.com/photos/1181682/pexels-photo-1181682.jpeg?auto=compress&cs=tinysrgb&w=400&h=250",
  "https://images.pexels.com/photos/1181683/pexels-photo-1181683.jpeg?auto=compress&cs=tinysrgb&w=400&h=250",
  "https://images.pexels.com/photos/1181684/pexels-photo-1181684.jpeg?auto=compress&cs=tinysrgb&w=400&h=250",
];

// Helper to pick a random image
function getRandomImage() {
  const index = Math.floor(Math.random() * pexelImages.length);
  return pexelImages[index];
}

// Full 20 events
export const events = [
  { id: 1, title: "Hackathon", date: "Feb 20, 2026", location: "UIT Campus", description: "A fun coding hackathon for all students.", image: getRandomImage() },
  { id: 2, title: "Tech Talk: AI Trends", date: "Mar 10, 2026", location: "Auditorium", description: "Learn about the latest in AI and ML.", image: getRandomImage() },
  { id: 3, title: "Startup Meetup", date: "Apr 5, 2026", location: "Cafe Lounge", description: "Networking with local startups.", image: getRandomImage() },
  { id: 4, title: "Design Workshop", date: "Feb 28, 2026", location: "Design Lab", description: "Hands-on UI/UX design workshop.", image: getRandomImage() },
  { id: 5, title: "Web Dev Bootcamp", date: "Mar 15, 2026", location: "Room 101", description: "Learn full-stack web development in one day.", image: getRandomImage() },
  { id: 6, title: "AI Ethics Panel", date: "Mar 20, 2026", location: "Auditorium", description: "Discussion on ethics in AI.", image: getRandomImage() },
  { id: 7, title: "Startup Pitch Night", date: "Apr 10, 2026", location: "Cafe Lounge", description: "Watch local startups pitch their ideas.", image: getRandomImage() },
  { id: 8, title: "Cybersecurity Seminar", date: "Apr 18, 2026", location: "Room 205", description: "Learn how to protect digital assets.", image: getRandomImage() },
  { id: 9, title: "Mobile App Jam", date: "Apr 22, 2026", location: "UIT Campus", description: "Build a mobile app in a day.", image: getRandomImage() },
  { id: 10, title: "Cloud Computing Talk", date: "May 1, 2026", location: "Auditorium", description: "Overview of cloud services.", image: getRandomImage() },
  { id: 11, title: "Design Thinking Workshop", date: "May 5, 2026", location: "Design Lab", description: "Solve problems creatively using design thinking.", image: getRandomImage() },
  { id: 12, title: "ReactJS Meetup", date: "May 12, 2026", location: "Room 101", description: "Discuss latest trends in ReactJS.", image: getRandomImage() },
  { id: 13, title: "VR/AR Demo Day", date: "May 20, 2026", location: "Tech Hall", description: "Experience VR and AR projects.", image: getRandomImage() },
  { id: 14, title: "Entrepreneurship Workshop", date: "May 25, 2026", location: "Cafe Lounge", description: "Learn how to start your own business.", image: getRandomImage() },
  { id: 15, title: "Python Bootcamp", date: "Jun 1, 2026", location: "Room 202", description: "Learn Python from scratch.", image: getRandomImage() },
  { id: 16, title: "Blockchain Seminar", date: "Jun 8, 2026", location: "Auditorium", description: "Introduction to blockchain technology.", image: getRandomImage() },
  { id: 17, title: "Data Science Meetup", date: "Jun 15, 2026", location: "Room 303", description: "Discuss projects in data science and ML.", image: getRandomImage() },
  { id: 18, title: "Game Development Jam", date: "Jun 22, 2026", location: "UIT Campus", description: "Build a small game in a day.", image: getRandomImage() },
  { id: 19, title: "UI/UX Portfolio Review", date: "Jun 28, 2026", location: "Design Lab", description: "Get feedback on your portfolio.", image: getRandomImage() },
  { id: 20, title: "Tech Career Fair", date: "Jul 5, 2026", location: "Auditorium", description: "Meet local tech companies and recruiters.", image: getRandomImage() },
];
