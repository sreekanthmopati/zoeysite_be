import { PrismaClient } from "../../prisma/orm";

const prisma = new PrismaClient();



export const getAllJobs = async () => {
  return prisma.job.findMany({
    orderBy: { createdAt: "desc" }
  });
};

export const getActiveJobs = async () => {
  return prisma.job.findMany({
    where: { status: "ACTIVE" },
    orderBy: { createdAt: "desc" }
  });
};

export const getJobById = async (id: number) => {
  return prisma.job.findUnique({
    where: { id }
  });
};

export const createJob = async (data: any) => {

  // 1️⃣ Create job with temporary jobId
  const createdJob = await prisma.job.create({
    data: {
      ...data,
      jobId: "TEMP"
    }
  });

  // 2️⃣ Add leading zeros (minimum 3 digits)
  const formattedJobId = String(createdJob.id).padStart(3, "0");

  // 3️⃣ Update same record
  const updatedJob = await prisma.job.update({
    where: { id: createdJob.id },
    data: { jobId: formattedJobId }
  });

  return updatedJob;
};


export const updateJob = async (id: number, data: any) => {
  return prisma.job.update({
    where: { id },
    data
  });
};

export const deleteJob = async (id: number) => {
  return prisma.job.delete({
    where: { id }
  });
};