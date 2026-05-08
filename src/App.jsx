import React, { useState, useEffect } from 'react';
import './index.css';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  // localStorage에서 데이터 로드
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error('localStorage 로드 오류:', error);
      }
    }
  }, []);

  // 데이터를 localStorage에 저장
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // 할 일 추가
  const addTask = () => {
    if (input.trim()) {
      const newTask = {
        id: Date.now(),
        text: input,
        completed: false,
      };
      setTasks([...tasks, newTask]);
      setInput('');
    }
  };

  // 할 일 완료 상태 토글
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // 할 일 삭제
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Enter 키로 추가
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-4">
      {/* 메인 컨테이너 */}
      <div className="w-full max-w-2xl">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-zinc-100 mb-2">My Tasks</h1>
          <div className="h-1 w-16 bg-gradient-to-r from-zinc-400 to-transparent rounded"></div>
        </div>

        {/* 입력 영역 */}
        <div className="mb-6 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..."
            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition-all duration-200"
          />
          <button
            onClick={addTask}
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-6 py-3 rounded-xl font-medium transition-all duration-200 active:scale-95 border border-zinc-700 hover:border-zinc-600"
          >
            Add
          </button>
        </div>

        {/* 목록 영역 */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden shadow-lg">
          {tasks.length === 0 ? (
            // 빈 상태 메시지
            <div className="p-8 flex items-center justify-center">
              <p className="text-zinc-500 text-lg">No tasks for today.</p>
            </div>
          ) : (
            // 할 일 목록
            <div className="divide-y divide-zinc-800">
              {tasks.map((task, index) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-4 hover:bg-zinc-800 transition-colors duration-200 group"
                >
                  {/* 체크박스 */}
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                      task.completed
                        ? 'bg-zinc-700 border-zinc-600'
                        : 'border-zinc-600 hover:border-zinc-500'
                    }`}
                  >
                    {task.completed && (
                      // 체크 마크 (SVG)
                      <svg
                        className="w-4 h-4 text-zinc-100"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </button>

                  {/* 텍스트 */}
                  <span
                    className={`flex-1 text-base transition-all duration-200 ${
                      task.completed
                        ? 'line-through text-zinc-500 opacity-60'
                        : 'text-zinc-100'
                    }`}
                  >
                    {task.text}
                  </span>

                  {/* 삭제 버튼 */}
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="flex-shrink-0 w-8 h-8 rounded-lg bg-zinc-800 hover:bg-red-950 text-zinc-400 hover:text-red-400 flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100 border border-zinc-700 hover:border-red-900"
                  >
                    {/* X 아이콘 (SVG) */}
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 작업 통계 */}
        {tasks.length > 0 && (
          <div className="mt-6 text-center text-sm text-zinc-500">
            <span>{tasks.filter(t => !t.completed).length}</span>
            <span> / </span>
            <span>{tasks.length}</span>
            <span> tasks remaining</span>
          </div>
        )}
      </div>
    </div>
  );
}
