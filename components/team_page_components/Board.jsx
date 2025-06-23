"use client";
import { useEffect, useState } from "react";
import TeamMemberCard from "./TeamMemberCard.jsx";
import axios from "axios";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import NoDataMessage from "@components/admin_components/NoDataMessage.jsx";
import TeamCardSkeleton from "@components/skeletons/TeamCardSkeleton.jsx";

const Board = () => {
  const [boardMembers, setBoardMembers] = useState(null);

  const fetchBoardMembers = async () => {
    setBoardMembers(null);
    try {
      const res = await axios.post("/api/employees/list", {
        dept: "board",
      });
      setBoardMembers(res.data.data);
    } catch (error) {
      toast.error("Error connecting to server");
    }
  };

  useEffect(() => {
    fetchBoardMembers();
  }, []);
  return (
    <section className="">
      {!boardMembers ? (
        <div className="flex flex-col mx-auto  items-center w-full gap-10">
          <div className="max-w-[380px] w-full [@media(max-width:652px)]:max-w-full">
            <TeamCardSkeleton cards={1} />
          </div>
          <div className="grid grid-cols-auto-fill-280 [@media(min-width:997px)]:flex w-full items-center justify-center gap-7">
            <TeamCardSkeleton cards={2} className="max-w-[380px]" />
          </div>
        </div>
      ) : !boardMembers.length ? (
        <NoDataMessage message={"No Board of Directors yet"} />
      ) : (
        <div className="flex flex-col mx-auto  items-center w-fit gap-10">
          <div className="max-w-[380px] w-full [@media(max-width:652px)]:max-w-full">
            <TeamMemberCard
              img={boardMembers[0].img}
              name={boardMembers[0].name}
              job_title={boardMembers[0].role}
              desc={boardMembers[0].desc}
            />
          </div>
          <div className="grid grid-cols-auto-fill-280 [@media(min-width:997px)]:flex w-fit items-center justify-center gap-7">
            {boardMembers.map((member, index) => {
              if (index === 0) return null;
              return (
                <div
                  key={index}
                  className=" [@media(min-width:997px)]:max-w-[380px] w-full">
                  <TeamMemberCard
                    img={member.img}
                    name={member.name}
                    job_title={member.role}
                    desc={member.desc}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

export default Board;
