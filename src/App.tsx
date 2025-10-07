import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import styled from "@emotion/styled";
import { TitleBar } from "./components/TitleBar/TitleBar";
import { Timer } from "./components/Timer/Timer";
import { TodoList } from "./components/TodoList/TodoList";
import { SessionSummaryModal } from "./components/Modal/SessionSummaryModal";
import { Todo, TimerTick, AppUsage } from "./types";

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background: #121212;
  overflow: hidden;
`;

function App() {
  const [timerState, setTimerState] = useState<string>("Stopped");
  const [remainingTime, setRemainingTime] = useState<number>(0);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [sessionSummary, setSessionSummary] = useState<AppUsage[]>([]);

  useEffect(() => {
    loadTodos();

    const unlisten = listen<TimerTick>("timer-tick", (event) => {
      setTimerState(event.payload.state);
      setRemainingTime(event.payload.remaining_time);

      if (event.payload.state === "Stopped" && event.payload.remaining_time === 0) {
        loadSessionSummary();
      }
    });

    return () => {
      unlisten.then((fn) => fn());
    };
  }, []);

  const loadTodos = async () => {
    try {
      const result = await invoke<Todo[]>("get_todos");
      setTodos(result);
    } catch (error) {
      console.error("Failed to load todos:", error);
    }
  };

  const loadSessionSummary = async () => {
    try {
      const result = await invoke<AppUsage[]>("get_session_summary");
      setSessionSummary(result);
      setShowSummary(true);
    } catch (error) {
      console.error("Failed to load session summary:", error);
    }
  };

  const handleTimerStateChange = () => {
    // Timer state changed, could reload if needed
  };

  return (
    <AppContainer>
      <TitleBar />
      <Timer
        timerState={timerState}
        remainingTime={remainingTime}
        onStateChange={handleTimerStateChange}
      />
      <TodoList todos={todos} onUpdate={loadTodos} />

      {showSummary && (
        <SessionSummaryModal
          sessionSummary={sessionSummary}
          onClose={() => setShowSummary(false)}
        />
      )}
    </AppContainer>
  );
}

export default App;
