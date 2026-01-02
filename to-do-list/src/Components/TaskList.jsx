import React, { useState } from "react";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { CiSquareCheck } from "react-icons/ci";

const TaskList = ({ task, setTask, setActivity, setUpdate, setEditID }) => {
  const handleRemove = (index) => {
    const confirm = window.confirm("are you sure you want to delete it!");
    if (confirm) {
      const filterItem = task.filter((item) => index !== item.id);
      setTask(filterItem);
    }
  };

  const handleEdit = (index) => {
    const findItem = task.find((element) => {
      return index === element.id;
    });
    setActivity(findItem.title);
    setUpdate(false);
    setEditID(index);
  };

  const handleRemoveAll = () => {
    const confirm = window.confirm("are you sure you want to remove all tasks");
    if (confirm) {
        setTask([]);
    }
  };

  const handleComplete = (id) => {
    setTask(
      task.map((completeItem) => {
        if (completeItem.id === id) {
          return { ...completeItem, complete: !completeItem.complete };
        }
        return completeItem;
      })
    );
  };

  return (
    <div>
      <ul>
        {task.map((tList) => (
          <li
            className={`flex justify-between border-b-2 px-2 py-1 items-center ${
              tList.complete ? "line-through" : ""
            }`}
            key={tList.id}
          >
            <div className="flex gap-3">
              <span className="cursor-pointer">
                <CiSquareCheck
                  size={25}
                  onClick={() => handleComplete(tList.id)}
                />
              </span>
              <span>{tList.title}</span>
            </div>

            <div className="flex gap-3">
              <span
                className="cursor-pointer"
                onClick={() => handleEdit(tList.id)}
              >
                <FaEdit size={25} />
              </span>
              <span
                className="cursor-pointer"
                onClick={() => handleRemove(tList.id)}
              >
                <MdDelete size={25} />
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex justify-center mt-4">
        {task.length > 0 ? (
          <button
            className="text-center bg-red-600 text-white border-2 rounded-md px-3 py-2 cursor-pointer hover:bg-red-400"
            onClick={() => handleRemoveAll()}
          >
            Remove All
          </button>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default TaskList;
