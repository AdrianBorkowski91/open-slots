import { prisma } from "@/lib/data/db/connection";
import { EventStatus } from "@/lib/generated/prisma/enums";
import type { Prisma } from "@/lib/generated/prisma/client";

export const eventCardSelect = {
  id: true,
  title: true,
  thumbnailUrl: true,
  date: true,
  maxPlaces: true,
  shortDescription: true,
  organizer: {
    select: {
      name: true,
      avatarUrl: true,
    },
  },
  _count: {
    select: {
      registrations: {
        where: {
          isWaitlisted: false,
        },
      },
    },
  },
  category: true,
  city: true,
} satisfies Prisma.EventSelect;

export const findPublishedEvents = (userId: string) => {
  return prisma.event.findMany({
    where: {
      status: EventStatus.PUBLISHED,
      NOT: { organizerId: userId },
    },
    select: {
      ...eventCardSelect,
      registrations: {
        where: {
          userId,
        },
        select: {
          userId: true,
          isWaitlisted: true,
        },
      },
    },
  });
};

export type FindPublishedEventRepository = Awaited<
  ReturnType<typeof findPublishedEvents>
>[number];
