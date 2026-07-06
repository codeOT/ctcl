"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import NoDataMessage from "@components/admin_components/NoDataMessage";
import TeamCardSkeleton from "@components/skeletons/TeamCardSkeleton";
import TeamMemberRow from "./TeamMemberRow";

const MemberGrid = ({ members, title }) => {
  if (!members) {
    return (
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <TeamCardSkeleton cards={4} />
      </div>
    );
  }

  if (!members.length) {
    return <NoDataMessage message={`No ${title} yet`} />;
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-x-6 gap-y-8 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-10">
      {members.map((member, index) => {
        const row = Math.floor(index / 2);
        const col = index % 2;
        const imageLeft = row % 2 === 0 ? col === 0 : col === 1;

        return (
          <TeamMemberRow
            key={member._id || member.name}
            member={member}
            imageLeft={imageLeft}
          />
        );
      })}
    </div>
  );
};

const TeamSection = ({ title, dept, collapsible = false }) => {
  const [members, setMembers] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchMembers = async () => {
      setMembers(null);
      try {
        const res = await axios.post("/api/employees/list", { dept });
        setMembers(res.data.data ?? []);
      } catch {
        toast.error("Error connecting to server");
        setMembers([]);
      }
    };

    fetchMembers();
  }, [dept]);

  if (collapsible) {
    return (
      <section className="w-full">
        <div className="overflow-hidden bg-white">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex w-full items-center justify-between px-0 py-0 text-left transition"
            aria-expanded={isOpen}
          >
            <div className="flex w-full items-center justify-between border-b border-[#0f3d2e]/20 pb-3 pt-1">
              <h2 className="page-header-title text-[#0f3d2e]">{title}</h2>
              <i
                className={`fi fi-rr-angle-small-down shrink-0 text-xl text-[#0f3d2e] transition duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </div>
          </button>

          {isOpen && (
            <div className="pt-8">
              <MemberGrid members={members} title={title} />
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="w-full">
      <div className="mb-10 border-b border-[#0f3d2e]/20 pb-3">
        <h2 className="page-header-title inline-block text-[#0f3d2e]">
          {title}
        </h2>
      </div>

      <MemberGrid members={members} title={title} />
    </section>
  );
};

export default TeamSection;
