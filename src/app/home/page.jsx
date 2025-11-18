"use client";

import { useState, useContext } from "react";

import { DataContext } from "@/context/Context";

import Navbar from "@/components/Navbar";
import Todos from "@/components/Todos";

import TaskChatWidget from "@/components/TaskChatWidget";

import { fixTask, createTodo } from "@/utils/utils";

export default function Home() {
  const { loadData } = useContext(DataContext);

  const [task, setTask] = useState("");

  const [fixingTaskLoading, setFixingTaskLoading] = useState(false);

  const handleCreatingTodo = () => {
    if (!task.trim()) return;
    createTodo(task);
    loadData();
    setTask("");
  };

  const handleFixingTask = async () => {
    setFixingTaskLoading(true);
    const fixedTask = await fixTask(task);
    setTask(fixedTask);
    setFixingTaskLoading(false);
  };

  return (
    <>
      <header className="flex flex-col mb-8">
        <Navbar />
      </header>
      <main>
        <section className="px-5">
          <div className="flex gap-3.5 items-center relative">
            <input type="text" value={task} onChange={(event) => setTask(event.target.value)} placeholder="Enter Your Task" className="w-full px-6 py-3 rounded-full border border-gray-300 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm text-lg pr-24" />
            {fixingTaskLoading ? (
              <div className="absolute right-22 top-1/2 transform -translate-y-1/2 flex items-center justify-center">
                <div className="w-6 h-6 border-3 border-dashed border-sky-500 rounded-full animate-spin"></div>
              </div>
            ) : (
              <button disabled={!task.trim()} onClick={handleFixingTask} className={`${
                task.trim() ? "cursor-pointer" : "hidden"
              } absolute right-22 top-1/2 transform -translate-y-1/2 flex items-center justify-center text-sky-500 hover:text-sky-600 transition-opacity duration-300 ease-in-out`}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" fill="none">
                  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
                </svg>
              </button>
            )}
            <button disabled={!task.trim()} onClick={handleCreatingTodo} className={`${task.trim() ? "cursor-pointer bg-sky-500 hover:bg-sky-600 transition-colors duration-200" : "cursor-not-allowed bg-gray-400"} px-3 py-3 rounded-full text-white`}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </section>
        <hr className="mt-8 border-gray-300" />
        <section className="py-4 px-4 sm:py-6 sm:px-6 lg:py-8 lg:px-8">
          <h2 className="text-2xl font-bold mb-4">Your Tasks:</h2>
          <Todos />
        </section>
      </main>
      <TaskChatWidget />
    </>
  );
}
