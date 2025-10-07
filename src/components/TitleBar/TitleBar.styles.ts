import styled from "@emotion/styled";

export const Container = styled.div`
  height: 40px;
  background: #000000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  user-select: none;
`;

export const DragRegion = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }
`;

export const AppIcon = styled.div`
  font-size: 18px;
`;

export const AppName = styled.div`
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.02em;
`;

export const WindowControls = styled.div`
  display: flex;
  gap: 4px;
`;

export const ControlButton = styled.button<{ variant?: "close" }>`
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #b3b3b3;
  border-radius: 50%;
  transition: all 0.2s ease;

  &:hover {
    background: ${(props) => (props.variant === "close" ? "#282828" : "#282828")};
    color: ${(props) => (props.variant === "close" ? "#ff4444" : "#ffffff")};
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }
`;
