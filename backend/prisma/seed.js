const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const events = [
    {
      title: "Hackathon",
      description: "A fun coding hackathon for all students.",
      date: new Date("2026-02-20"),
      location: "UIT Campus",
      image: "https://picsum.photos/400/250?random=1",
    },
    {
      title: "Tech Talk: AI Trends",
      description: "Learn about the latest in AI and ML.",
      date: new Date("2026-03-10"),
      location: "Auditorium",
      image: "https://picsum.photos/400/250?random=2",
    },
    {
      title: "Startup Meetup",
      description: "Networking with local startups.",
      date: new Date("2026-04-05"),
      location: "Cafe Lounge",
      image: "https://picsum.photos/400/250?random=3",
    },
  ];

  for (const e of events) {
    await prisma.event.create({ data: e });
  }

  console.log("Seeded SQLite events!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
