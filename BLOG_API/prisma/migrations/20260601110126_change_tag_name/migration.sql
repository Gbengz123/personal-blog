/*
  Warnings:

  - You are about to drop the column `Tags` on the `Post` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Post" DROP COLUMN "Tags",
ADD COLUMN     "tags" TEXT[];
