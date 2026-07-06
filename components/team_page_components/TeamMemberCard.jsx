"use client";

import { ClientAppContext } from "@context/ClientAppContext";
import { useContext } from "react";

const TeamMemberCard = ({ img, name, job_title, desc }) => {
  const { setEmpModal } = useContext(ClientAppContext);
  const previewDesc = desc
    ?.replace(/<[^>]*>/g, " ")
    ?.replace(/&nbsp;/g, " ")
    ?.replace(/\s+/g, " ")
    ?.trim();

  return (
    <div
      onClick={() => {
        document.getElementById("employee-detail-modal").showModal();
        setEmpModal({ name, img_url: img, role: job_title, desc });
      }}
      className=" border rounded-md w-full h-full bg-white cursor-pointer"
    >
      <div>
        <img
          className="aspect-[5/4] w-[100%] rounded-t-md object-cover object-top "
          src={img}
          alt={name}
        />
        <div className="flex flex-col gap-2 p-3">
          <div className="flex flex-col">
            <h2 className="font-medium text-4xl text-gray-500 capitalize">{name}</h2>
            <p className="text-primary text-sm line-clamp-1 capitalize">
              {job_title}
            </p>
          </div>
          <p className="text-gray-500 text-[10px] text-justify font-light line-clamp-7 justify-center">
            {previewDesc}
          </p>
        </div>
      </div>
    </div>
  );
};
export default TeamMemberCard;
