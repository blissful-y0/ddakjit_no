import styled from "@emotion/styled";

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const Content = styled.div`
  background: #181818;
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
`;

export const Title = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1.5rem;
  letter-spacing: -0.04em;
`;

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 1rem 0;
`;

export const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
  background: #282828;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background: #3e3e3e;
  }
`;

export const Rank = styled.div`
  width: 32px;
  height: 32px;
  background: #1db954;
  color: #000000;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.875rem;
`;

export const Info = styled.div`
  flex: 1;
`;

export const Name = styled.div`
  font-size: 0.9375rem;
  font-weight: 500;
  color: #ffffff;
`;

export const Time = styled.div`
  font-size: 0.8125rem;
  color: #b3b3b3;
  margin-top: 0.125rem;
`;

export const EmptyMessage = styled.p`
  text-align: center;
  color: #6a6a6a;
  padding: 2rem 0;
`;

export const Button = styled.button`
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 500px;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  color: #000000;
  background: #1db954;
  margin-top: 1rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;

  &:hover:not(:disabled) {
    transform: scale(1.04);
    background: #1ed760;
  }

  &:active:not(:disabled) {
    transform: scale(0.96);
  }
`;

export const ButtonContainer = styled.div`
  text-align: center;
  margin-top: 1rem;
`;
