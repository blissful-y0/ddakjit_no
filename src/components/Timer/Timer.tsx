import { invoke } from "@tauri-apps/api/core";
import * as S from "./Timer.styles";

interface TimerProps {
  timerState: string;
  remainingTime: number;
  onStateChange: () => void;
}

export const Timer = ({ timerState, remainingTime, onStateChange }: TimerProps) => {
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartTimer = async () => {
    try {
      await invoke("start_timer");
      onStateChange();
    } catch (error) {
      console.error("Failed to start timer:", error);
    }
  };

  const handlePauseTimer = async () => {
    try {
      await invoke("pause_timer");
      onStateChange();
    } catch (error) {
      console.error("Failed to pause timer:", error);
    }
  };

  const handleResetTimer = async () => {
    try {
      await invoke("reset_timer");
      onStateChange();
    } catch (error) {
      console.error("Failed to reset timer:", error);
    }
  };

  return (
    <S.Container>
      <S.Clock>
        <S.Time>{formatTime(remainingTime)}</S.Time>
        <S.Status state={timerState}>
          {timerState === "Running" && "Running"}
          {timerState === "Paused" && "Paused"}
          {timerState === "Break" && "Break"}
          {timerState === "Stopped" && "Stopped"}
        </S.Status>
      </S.Clock>
      <S.Controls>
        <S.Button
          variant="primary"
          onClick={handleStartTimer}
          disabled={timerState === "Running" || timerState === "Break"}
        >
          Start
        </S.Button>
        <S.Button
          variant="secondary"
          onClick={handlePauseTimer}
          disabled={timerState !== "Running" && timerState !== "Break"}
        >
          Pause
        </S.Button>
        <S.Button variant="danger" onClick={handleResetTimer}>
          Reset
        </S.Button>
      </S.Controls>
    </S.Container>
  );
};
