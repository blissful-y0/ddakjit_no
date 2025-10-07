import { getCurrentWindow } from "@tauri-apps/api/window";
import * as S from "./TitleBar.styles";

export const TitleBar = () => {
  const appWindow = getCurrentWindow();

  const handleMinimize = async () => {
    await appWindow.minimize();
  };

  const handleMaximize = async () => {
    await appWindow.toggleMaximize();
  };

  const handleClose = async () => {
    await appWindow.close();
  };

  const handleDragStart = async () => {
    await appWindow.startDragging();
  };

  return (
    <S.Container onMouseDown={handleDragStart}>
      <S.DragRegion>
        <S.AppName>DDANJIT-NO</S.AppName>
      </S.DragRegion>
      <S.WindowControls onMouseDown={(e) => e.stopPropagation()}>
        <S.ControlButton onClick={handleMinimize} title="Minimize">
          ─
        </S.ControlButton>
        <S.ControlButton onClick={handleMaximize} title="Maximize">
          □
        </S.ControlButton>
        <S.ControlButton onClick={handleClose} variant="close" title="Close">
          ✕
        </S.ControlButton>
      </S.WindowControls>
    </S.Container>
  );
};
