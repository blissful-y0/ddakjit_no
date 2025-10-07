import styled from "@emotion/styled";

export const Container = styled.div`
  width: 100%;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  background: transparent;
`;

export const Clock = styled.div`
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: #181818;
  border: 4px solid #282828;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  position: relative;
  transition: all 0.3s ease;

  &:hover {
    border-color: #1db954;
    box-shadow: 0 8px 32px rgba(29, 185, 84, 0.3);
  }
`;

export const Time = styled.div`
  font-size: 4rem;
  font-weight: 700;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
`;

export const Status = styled.div<{ state: string }>`
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  background: ${(props) => {
    switch (props.state.toLowerCase()) {
      case "running":
        return "#1db954";
      case "paused":
        return "#ffa500";
      case "break":
        return "#1e90ff";
      default:
        return "#535353";
    }
  }};
  color: ${(props) => (props.state.toLowerCase() === "stopped" ? "#b3b3b3" : "#000000")};
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;

export const Controls = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: center;
`;

export const Button = styled.button<{ variant?: "primary" | "secondary" | "danger" }>`
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 500px;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  color: ${(props) => (props.variant === "danger" ? "#ffffff" : "#000000")};
  letter-spacing: 0.05em;
  text-transform: uppercase;

  background: ${(props) => {
    switch (props.variant) {
      case "secondary":
        return "#ffa500";
      case "danger":
        return "#282828";
      default:
        return "#1db954";
    }
  }};

  &:hover:not(:disabled) {
    transform: scale(1.04);
    background: ${(props) => {
      switch (props.variant) {
        case "secondary":
          return "#ffb733";
        case "danger":
          return "#3e3e3e";
        default:
          return "#1ed760";
      }
    }};
  }

  &:active:not(:disabled) {
    transform: scale(0.96);
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    background: #282828;
    color: #535353;
  }
`;
