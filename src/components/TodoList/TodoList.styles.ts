import styled from "@emotion/styled";

export const Container = styled.div`
  width: 100%;
  background: #181818;
  border-radius: 8px;
  padding: 1.5rem 2rem;
  margin: 0 2rem 2rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  overflow-y: auto;
`;

export const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: #ffffff;
  margin: 0 0 0.5rem 0;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const Form = styled.form`
  display: flex;
  gap: 0.5rem;
`;

export const Input = styled.input`
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid #282828;
  border-radius: 4px;
  font-size: 0.875rem;
  background: #121212;
  color: #ffffff;
  transition: all 0.2s;

  &::placeholder {
    color: #6a6a6a;
  }

  &:hover {
    border-color: #3e3e3e;
  }

  &:focus {
    outline: none;
    border-color: #1db954;
    background: #1a1a1a;
  }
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
  letter-spacing: 0.05em;
  text-transform: uppercase;

  &:hover:not(:disabled) {
    transform: scale(1.04);
    background: #1ed760;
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

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 400px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 12px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #282828;
    border-radius: 6px;
    border: 3px solid #181818;

    &:hover {
      background: #3e3e3e;
    }
  }
`;

export const EmptyMessage = styled.p`
  text-align: center;
  color: #6a6a6a;
  font-size: 0.875rem;
  padding: 2rem 0;
`;

export const Item = styled.div<{ completed: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  background: ${(props) => (props.completed ? "#121212" : "#282828")};
  opacity: ${(props) => (props.completed ? 0.5 : 1)};
  transition: all 0.2s ease;

  &:hover {
    background: ${(props) => (props.completed ? "#1a1a1a" : "#3e3e3e")};
  }
`;

export const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #1db954;
`;

export const Text = styled.span<{ completed: boolean }>`
  flex: 1;
  font-size: 0.9375rem;
  color: ${(props) => (props.completed ? "#6a6a6a" : "#ffffff")};
  text-decoration: ${(props) => (props.completed ? "line-through" : "none")};
  font-weight: ${(props) => (props.completed ? "400" : "500")};
`;

export const DeleteButton = styled.button`
  padding: 0.375rem 0.75rem;
  background: transparent;
  color: #b3b3b3;
  border: none;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.05em;

  &:hover {
    color: #ffffff;
    background: #282828;
  }

  &:active {
    transform: scale(0.96);
  }
`;
