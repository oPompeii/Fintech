-- AlterTable
ALTER TABLE "users" ADD COLUMN     "aiConsentAt" TIMESTAMP(3),
ADD COLUMN     "termsAcceptedAt" TIMESTAMP(3),
ADD COLUMN     "termsVersion" TEXT;

