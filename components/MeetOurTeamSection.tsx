"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageContainer from "@/components/PageContainer";
import { buttonVariants } from "@/components/ui/button";
import { meetOurTeamMembers } from "@/data/meetOurTeam";
import { cn } from "@/lib/utils";

type MeetOurTeamSectionProps = {
  id?: string;
};

export default function MeetOurTeamSection({ id }: MeetOurTeamSectionProps) {
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  return (
    <section id={id} className="scroll-mt-8 overflow-x-hidden bg-white py-6 sm:py-8">
      <PageContainer>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <h2 className="font-heading text-[36px] leading-none text-black sm:text-[42px] lg:text-[50px]">
              Meet our
            </h2>
            <Image
              src="/images/meetourlogo.png"
              alt=""
              width={80}
              height={80}
              className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16 lg:h-20 lg:w-20"
              aria-hidden
            />
          </div>

          <Link
            href="/about#meet-us"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-[51px] w-fit self-start px-6 text-base font-medium text-black/60 hover:text-black sm:self-auto",
            )}
          >
            Know More
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 justify-items-center gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-3">
          {meetOurTeamMembers.map((member) => {
            const isSelected = selectedMemberId === member.id;

            return (
              <button
                key={member.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={member.imageAlt}
                onClick={() => setSelectedMemberId(isSelected ? null : member.id)}
                className="w-full max-w-[170px] cursor-pointer border-0 bg-transparent p-0 max-sm:[&:last-child:nth-child(odd)]:col-span-2 sm:max-w-[200px] lg:max-w-[220px]"
              >
                <Image
                  src={isSelected ? member.imageClicked : member.imageNotClicked}
                  alt={member.imageAlt}
                  width={member.imageWidth}
                  height={member.imageHeight}
                  className="h-auto w-full"
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                />
              </button>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
