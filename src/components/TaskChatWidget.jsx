"use client";

import { useState, useRef, useEffect, useContext } from "react";

import { DataContext } from "@/context/Context";
import { createTodo, askTask, genTask } from "@/utils/utils";

export default function TaskChatWidget() {
  const { loadData } = useContext(DataContext);

  const [open, setOpen] = useState(false);  
  const [mode, setMode] = useState("ask");

  const [input, setInput] = useState("");  
  const [messages, setMessages] = useState([]);

  const [tasks, setTasks] = useState([]);
  const [selectedTasks, setSelectedTasks] = useState([]);  
  
  const [loading, setLoading] = useState(false);

  const [creatingTasks, setCreatingTasks] = useState(false);

  const messagesEndRef = useRef(null);
  const lastUserPromptRef = useRef("");

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, tasks, loading]);

  const toggleOpen = () => {
    setOpen(!open);
  };

  const toggleMode = (newMode) => {
    if (mode == newMode) return;

    setMode(newMode);
    setTasks([]);
    setSelectedTasks([]);
    setMessages([]);

    lastUserPromptRef.current = "";
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { sender: "user", text: input };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    const currentInput = input;

    setInput("");

    if (mode == "ai") {
      lastUserPromptRef.current = currentInput;
    }

    try {
      let responseData;

      if (mode == "ai") {
        const tasks = await genTask(currentInput);
        responseData = { tasks };
      } else {
        const output = await askTask(messages, currentInput);
        responseData = { output };
      }

      if (mode == "ai" && Array.isArray(responseData.tasks) && responseData.tasks.length > 0) {
        setTasks(responseData.tasks.slice(0, 5));
        setSelectedTasks([]);
      } else if (responseData.output) {
        const botMsg = { sender: "bot", text: responseData.output };
        setMessages((prev) => [...prev, botMsg]);
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskSelect = (task) => {
    setSelectedTasks((prev) =>
      prev.includes(task) ? prev.filter((t) => t != task) : [...prev, task]
    );
  };

  const confirmTasks = async () => {
    if (selectedTasks.length == 0) return;

    setCreatingTasks(true);

    try {
      await Promise.all(selectedTasks.map((task) => createTodo(task) && loadData()));

      const botMsg = {
        sender: "bot",
        text: `✅ Success! Created ${selectedTasks.length} task${
          selectedTasks.length != 1 ? "s" : ""
        } from your list.`,
      };

      setMessages((prev) => [...prev, botMsg]);

      setTasks([]);
      setSelectedTasks([]);

      lastUserPromptRef.current = "";
    } finally {
      setCreatingTasks(false);
    }
  };

  const welcomeMessage = mode == "ask" ? "💬 Ask me questions about your tasks or planning. I can help answer queries about your to-do list." : "📝 Generate a list of to-do items from a single description (e.g., 'Plan my birthday party').";

  return (
    <>
    <button onClick={toggleOpen} className={`${open ? "bg-red-600 hover:bg-red-700" : "bg-indigo-600 hover:bg-indigo-700"} fixed bottom-5 right-5 p-3.5 rounded-full text-white border-none cursor-pointer z-1000 text-2xl transition-all duration-300 shadow-xl flex items-center justify-center w-14 h-14`}>{open ? "✕" : "💬"}</button>
      {open && (
        <div className="fixed bottom-25 right-5 w-[350px] max-h-[600px] bg-gray-200 shadow-2xl rounded-xl flex flex-col z-1000 animate-slideUp">
          <div className="flex p-2 border-b border-gray-200 gap-2">
            <button onClick={() => toggleMode("ask")} className={`${mode == "ask" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"} flex-1 p-2 rounded-lg border-none cursor-pointer text-sm font-medium transition-all duration-200`}>💬 ASK</button>
            <button onClick={() => toggleMode("ai")} className={`${mode == "ai" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"} flex-1 p-2 rounded-lg border-none cursor-pointer text-sm font-medium transition-all duration-200`}>✨ AI GEN</button>
          </div>
          <div className="flex-1 p-2 my-2 overflow-y-auto bg-gray-50 flex flex-col">
            {messages.length === 0 && tasks.length === 0 ? (
              <div className="text-center text-gray-400 text-sm pt-5 pb-2 leading-snug">
                {welcomeMessage}
              </div>
            ) : (
              <>
                {messages.map((msg, i) => (
                  <div key={i} className={`mb-2 ${ msg.sender == "user" ? "text-right" : "text-left"}`} >
                    <span className={`${msg.sender == "user" ? "bg-indigo-600 text-white rounded-br-none" : "bg-gray-200 text-gray-800 rounded-tl-none"} inline-block p-2 rounded-xl text-sm max-w-[80%] wrap-break-word`}>{msg.text}</span>
                  </div>
                ))}
                {loading && (
                  <div className="text-left mb-2">
                    <span className="inline-block p-2 rounded-xl bg-gray-200 text-gray-800 text-sm max-w-[80%] rounded-tl-none items-center">
                      <div className="loading-spinner mr-2"></div>
                      <span>Thinking...</span>
                    </span>
                  </div>
                )}
                {mode == "ai" && tasks.length > 0 && (
                  <div className="mt-3 p-3 bg-white rounded-lg border border-gray-200">
                    <div className="text-sm font-semibold text-gray-800 mb-2 flex items-center">✨ AI Suggestions: Select tasks to create</div>
                    {tasks.map((task, idx) => {
                      const isSelected = selectedTasks.includes(task);
                      return (
                        <div key={idx} onClick={() => toggleTaskSelect(task)} className={`${isSelected ? "bg-indigo-50 text-indigo-700 border-2 border-indigo-600" : "bg-gray-100 text-gray-800 border border-gray-200 hover:bg-gray-200"} p-2.5 mb-2 rounded-lg cursor-pointer text-sm transition-all duration-200 select-none flex items-center gap-2`}>
                          <span className={`${isSelected ? "text-indigo-600" : "text-gray-500"} mr-1 text-base`}>{isSelected ? "✔" : "○"}</span>
                          {task}
                        </div>
                      );
                    })}
                    {selectedTasks.length > 0 && (
                      <button onClick={confirmTasks} disabled={creatingTasks} className={`${creatingTasks ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"} mt-2 p-2.5 rounded-lg text-white border-none cursor-pointer w-full text-sm font-semibold transition-all duration-200`}>
                        {creatingTasks ? "Creating..." : `Create ${selectedTasks.length} task ${selectedTasks.length != 1 ? "s" : ""}`}
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="flex p-3 border-t border-gray-200 gap-2">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder={mode == "ask" ? "Ask me a question..." : "What you want to do?"} disabled={loading} className={`${loading ? "bg-gray-50 cursor-not-allowed" : "bg-white focus:border-indigo-500"} *:flex-1 p-2.5 rounded-lg border border-gray-300 flex-1 outline-none text-sm transition-all duration-200`} />
            <button onClick={sendMessage} disabled={loading || !input.trim()} className={`${loading || !input.trim() ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"} p-2.5 rounded-lg text-white border-none cursor-pointer text-sm font-semibold transition-all duration-200`}>{loading ? "Thinking..." : "Send"}</button></div>
        </div>
      )}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .animate-slideUp {
          animation: slideUp 0.3s ease;
        }

        .loading-spinner {
          border: 3px solid #f3f3f3; 
          border-top: 3px solid #4f46e5; 
          border-radius: 50%;
          width: 14px;
          height: 14px;
          animation: spin 1s linear infinite;
          display: inline-block;
        }`}</style>
    </>
  );
}
