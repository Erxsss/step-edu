-- CreateEnum
CREATE TYPE "weekdays" AS ENUM ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday');

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "email" TEXT,
    "displayName" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "daysTodo" (
    "id" TEXT NOT NULL,
    "userId" UUID NOT NULL,
    "weekday" "weekdays" NOT NULL,

    CONSTRAINT "daysTodo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dailyTodo" (
    "id" TEXT NOT NULL,
    "dayId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "isDone" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "dailyTodo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "daysTodo_userId_weekday_key" ON "daysTodo"("userId", "weekday");

-- AddForeignKey
ALTER TABLE "daysTodo" ADD CONSTRAINT "daysTodo_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dailyTodo" ADD CONSTRAINT "dailyTodo_dayId_fkey" FOREIGN KEY ("dayId") REFERENCES "daysTodo"("id") ON DELETE CASCADE ON UPDATE CASCADE;
