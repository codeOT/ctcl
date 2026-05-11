"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import NoDataMessage from "../NoDataMessage";
import EmployeeCard from "./EmployeeCard";

const BoardofDirectors = ({ setEmployeesPage }) => {
  const [boardMembers, setBoardMembers] = useState(null);
  const [draggedMemberId, setDraggedMemberId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const fetchData = async () => {
    try {
      const response = await axios.post("/api/employees/list", { dept: "board" });
      setBoardMembers(response.data.data);
    } catch (error) {
      toast.error("Error connecting to server", {
        id: "error-connecting-to-server",
      });
      setBoardMembers([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const persistOrder = async (members) => {
    try {
      await axios.post("/api/employees/reorder", {
        dept: "board",
        orderedIds: members.map((member) => member._id),
      });
    } catch (error) {
      toast.error("Failed to save employee order");
      fetchData();
    }
  };

  const moveCard = (dropMemberId) => {
    if (!draggedMemberId || draggedMemberId === dropMemberId || !boardMembers) {
      return;
    }

    const fromIndex = boardMembers.findIndex(
      (member) => member._id === draggedMemberId
    );
    const toIndex = boardMembers.findIndex((member) => member._id === dropMemberId);

    if (fromIndex < 0 || toIndex < 0) return;

    const updated = [...boardMembers];
    const [dragged] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, dragged);
    setBoardMembers(updated);
    persistOrder(updated);
  };

  return (
    <div className="flex relative pt-3 pb-2 gap-2 w-full h-full overflow-y-hidden overflow-x-scroll">
      {boardMembers === null ? null : !boardMembers.length ? (
        <NoDataMessage message={"No Board of Directors yet"} />
      ) : (
        boardMembers.map((member) => (
          <div
            onClick={() => {
              if (isDragging) return;
              setEmployeesPage([
                "edit",
                {
                  _id: member._id,
                  name: member.name,
                  img: member.img,
                  role: member.role,
                  desc: member.desc,
                  dept: member.dept,
                },
              ]);
            }}
            key={member._id}
            draggable
            onDragStart={() => {
              setDraggedMemberId(member._id);
              setIsDragging(true);
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => moveCard(member._id)}
            onDragEnd={() => {
              setDraggedMemberId(null);
              setTimeout(() => setIsDragging(false), 0);
            }}
            className={`flex h-full flex-col aspect-square cursor-pointer ${
              draggedMemberId === member._id ? "opacity-60" : ""
            }`}
          >
            <EmployeeCard
              img={member.img}
              name={member.name}
              role={member.role}
            />
          </div>
        ))
      )}
    </div>
  );
};
export default BoardofDirectors;
