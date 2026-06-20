/*
  Warnings:

  - You are about to drop the column `reviewed` on the `Comments` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "CommentStatus" AS ENUM ('APPROVED', 'PENDING');

-- AlterTable
ALTER TABLE "Comments" DROP COLUMN "reviewed",
ADD COLUMN     "status" "CommentStatus" NOT NULL DEFAULT 'PENDING';
