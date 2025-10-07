import { AppUsage } from "../../types";
import * as S from "./SessionSummaryModal.styles";

interface SessionSummaryModalProps {
  sessionSummary: AppUsage[];
  onClose: () => void;
}

export const SessionSummaryModal = ({
  sessionSummary,
  onClose,
}: SessionSummaryModalProps) => {
  return (
    <S.Overlay onClick={onClose}>
      <S.Content onClick={(e) => e.stopPropagation()}>
        <S.Title>Session Summary</S.Title>
        {sessionSummary.length === 0 ? (
          <S.EmptyMessage>No data recorded</S.EmptyMessage>
        ) : (
          <S.List>
            {sessionSummary.slice(0, 10).map((usage, index) => (
              <S.Item key={index}>
                <S.Rank>{index + 1}</S.Rank>
                <S.Info>
                  <S.Name>{usage.app_name}</S.Name>
                  <S.Time>
                    {Math.floor(usage.usage_seconds / 60)}m {usage.usage_seconds % 60}s
                  </S.Time>
                </S.Info>
              </S.Item>
            ))}
          </S.List>
        )}
        <S.ButtonContainer>
          <S.Button onClick={onClose}>Close</S.Button>
        </S.ButtonContainer>
      </S.Content>
    </S.Overlay>
  );
};
