/*
  Warnings:

  - You are about to drop the column `practical` on the `Score` table. All the data in the column will be lost.
  - You are about to drop the column `test` on the `Score` table. All the data in the column will be lost.
  - You are about to drop the column `theory` on the `Score` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Score" DROP COLUMN "practical",
DROP COLUMN "test",
DROP COLUMN "theory",
ADD COLUMN     "assessment" INTEGER,
ADD COLUMN     "attendance" INTEGER,
ADD COLUMN     "project" INTEGER;
