-- CreateTable
CREATE TABLE "devices" (
    "id" TEXT NOT NULL,
    "position" SERIAL NOT NULL,
    "subscriberId" TEXT NOT NULL,

    CONSTRAINT "devices_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "devices_subscriberId_position_idx" ON "devices"("subscriberId", "position");

-- AddForeignKey
ALTER TABLE "devices" ADD CONSTRAINT "devices_subscriberId_fkey" FOREIGN KEY ("subscriberId") REFERENCES "subscribers"("id") ON DELETE CASCADE ON UPDATE CASCADE;
