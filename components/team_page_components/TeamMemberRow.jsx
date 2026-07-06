"use client";

import { ClientAppContext } from "@context/ClientAppContext";
import { useContext } from "react";

const stripHtml = (html) =>
  html
    ?.replace(/<[^>]*>/g, " ")
    ?.replace(/&nbsp;/g, " ")
    ?.replace(/\s+/g, " ")
    ?.trim() ?? "";

const TeamMemberRow = ({ member, imageLeft }) => {
  const { setEmpModal } = useContext(ClientAppContext);
  const previewDesc = stripHtml(member.desc);

  const openModal = () => {
    document.getElementById("employee-detail-modal")?.showModal();
    setEmpModal({
      name: member.name,
      img_url: member.img,
      role: member.role,
      desc: member.desc,
    });
  };

  const photo = (
    <div
      className={`relative aspect-square w-full shrink-0 overflow-hidden bg-[#dde5d1] ${
        imageLeft
          ? "rounded-l-2xl lg:rounded-r-none"
          : "rounded-r-2xl lg:rounded-l-none"
      }`}
    >
      <img
        src={member.img}
        alt={member.name}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    </div>
  );

  const info = (
    <div
      className={`relative flex h-full min-h-0 w-full flex-col bg-[#dde5d1] px-3 py-3 phone:min-h-[240px] phone:rounded-2xl sm:px-4 sm:py-4 ${
        imageLeft
          ? "rounded-r-2xl lg:rounded-l-none"
          : "rounded-l-2xl lg:rounded-r-none"
      }`}
    >
      <span
        className={`absolute top-1/2 z-[1] hidden h-0 w-0 -translate-y-1/2 border-y-[8px] border-y-transparent lg:block ${
          imageLeft
            ? "-left-2 border-r-[8px] border-r-[#dde5d1]"
            : "-right-2 border-l-[8px] border-l-[#dde5d1]"
        }`}
        aria-hidden
      />
      <h3 className="line-clamp-2 text-sm font-bold leading-snug capitalize text-[#0f3d2e] sm:text-base">
        {member.name}
      </h3>
      <p className="mt-1 line-clamp-2 text-xs font-semibold capitalize leading-snug text-[#0f3d2e] sm:text-sm">
        {member.role}
      </p>
      <p className="mt-2 min-h-0 flex-1 text-xs leading-5 text-slate-600 line-clamp-[6] sm:text-sm sm:leading-6 sm:line-clamp-5">
        {previewDesc}
      </p>
    </div>
  );

  return (
    <button type="button" onClick={openModal} className="h-full w-full text-left">
      <div className="grid h-full w-full grid-cols-1 items-stretch gap-3 phone:grid-cols-1 lg:grid-cols-2 lg:gap-0">
        {imageLeft ? (
          <>
            {photo}
            {info}
          </>
        ) : (
          <>
            <div className="h-full lg:order-2">{photo}</div>
            <div className="h-full lg:order-1">{info}</div>
          </>
        )}
      </div>
    </button>
  );
};

export default TeamMemberRow;
