/*
  Warnings:

  - You are about to drop the column `email` on the `Participant` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Participant` table. All the data in the column will be lost.
  - Added the required column `firstName` to the `Participant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `Participant` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "public"."Participant_email_key";

-- AlterTable
ALTER TABLE "public"."Participant" DROP COLUMN "email",
DROP COLUMN "name",
ADD COLUMN     "firstName" TEXT NOT NULL,
ADD COLUMN     "lastName" TEXT NOT NULL;
