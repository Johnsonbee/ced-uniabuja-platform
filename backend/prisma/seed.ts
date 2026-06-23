import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();

const courses = [
  ["Web Development", "Build websites and web applications using modern development tools.", "Digital Skills"],
  ["Video Editing", "Edit videos for education, social media, business, and events.", "Creative Media"],
  ["UI/UX Design", "Design usable digital product interfaces, layouts, and user journeys.", "Digital Skills"],
  ["Tie and Dye", "Create patterned textiles using tie-dye techniques and finishing methods.", "Fashion and Textile"],
  ["Software Design", "Plan software systems, features, workflows, and implementation structure.", "Digital Skills"],
  ["Shoe Making", "Design, cut, assemble, and finish footwear products.", "Fashion and Textile"],
  ["Resin Art", "Create decorative and functional pieces using resin art techniques.", "Creative Arts"],
  ["Project Management", "Plan, coordinate, monitor, and deliver projects effectively.", "Business Skills"],
  ["Manicure and Pedicure", "Provide nail care, grooming, and beauty treatment services.", "Beauty and Wellness"],
  ["Photography and Editing", "Capture, edit, and deliver professional photographs.", "Creative Media"],
  ["Makeup and Skincare", "Apply makeup and basic skincare techniques for beauty and events.", "Beauty and Wellness"],
  ["Cosmetology (Liquid Soap)", "Produce liquid soap and basic cosmetic products for small-scale business.", "Production Skills"],
  ["Knitting", "Create knitted garments and accessories using practical knitting methods.", "Fashion and Textile"],
  ["Hair Styling and Grooming", "Provide hair styling, treatment, grooming, and salon services.", "Beauty and Wellness"],
  ["Content Creation", "Create, plan, and publish content for digital platforms.", "Creative Media"],
  ["Computer Networking", "Set up, maintain, and troubleshoot basic computer networks.", "Technical Skills"],
  ["Bead Making", "Design and produce bead accessories and decorative beadwork.", "Creative Arts"],
  ["Baking and Pastry", "Prepare pastries, cakes, and baked products for commercial use.", "Hospitality"],
  ["Artificial Intelligence and Machine Learning", "Learn practical AI and machine learning concepts, tools, and workflows.", "Digital Skills"],
  ["Bag Making", "Produce handbags, school bags, and fashion accessories.", "Fashion and Textile"],
  ["Art Work", "Create visual art pieces using practical drawing, painting, and craft methods.", "Creative Arts"],
  ["Data Analytics", "Analyze data with spreadsheets, dashboards, and reporting tools.", "Digital Skills"],
  ["Fashion and Design", "Design, cut, sew, and finish garments for commercial use.", "Fashion and Textile"],
  ["Graphic Design", "Create visual designs, brand assets, posters, and digital graphics.", "Creative Media"],
  ["Basic Tech (Phones)", "Diagnose and repair common mobile phone hardware and software faults.", "Technical Skills"],
];

async function seedCourses() {
  for (const [name, description, category] of courses) {
    await prisma.course.upsert({
      where: { name },
      update: { description, category, isActive: true },
      create: { name, description, category },
    });
  }
}

async function seedAdmins() {
  for (let index = 1; index <= 3; index += 1) {
    const email = process.env[`ADMIN_${index}_EMAIL`];
    const password = process.env[`ADMIN_${index}_PASSWORD`];

    if (!email || !password) {
      continue;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.upsert({
      where: { email: email.toLowerCase() },
      update: { passwordHash, role: "ADMIN", isActive: true },
      create: {
        name: index === 1 ? "CED Administrator" : `CED Admin ${index}`,
        email: email.toLowerCase(),
        passwordHash,
        role: "ADMIN",
      },
    });
  }
}

async function main() {
  await seedCourses();
  await seedAdmins();
  console.log("Seed complete: courses and admin accounts are ready.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
