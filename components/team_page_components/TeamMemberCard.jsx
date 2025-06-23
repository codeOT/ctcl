"use client";

import { ClientAppContext } from "@context/ClientAppContext";
import { useContext } from "react";

const TeamMemberCard = ({ img, name, job_title, desc }) => {
  const { setEmpModal } = useContext(ClientAppContext);

  return (
    <div
      onClick={() => {
        document.getElementById("employee-detail-modal").showModal();
        setEmpModal({ name, img_url: img, role: job_title, desc });
      }}
      className="  rounded-lg border w-full h-full bg-transparent cursor-pointer">
      <div>
        <img
          className="aspect-[5/4] w-[100%] rounded-t-lg object-cover object-top"
          src={img}
          alt={name}
        />
        <div className="flex flex-col gap-2 mt-5 px-3 pb-3">
          <div className="flex flex-col">
            <h2 className=" text-gray-700 text-xl font-medium capitalize">
              {name}
            </h2>
            <p className="text-primary text-lg font-light line-clamp-1 capitalize">
              {job_title}
            </p>
          </div>
          <p className="text-gray-500 text-jusify font-light line-clamp-6 leading-snug">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
};
export default TeamMemberCard;
