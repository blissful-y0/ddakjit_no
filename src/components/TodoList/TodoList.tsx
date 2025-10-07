import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { Todo } from "../../types";
import * as S from "./TodoList.styles";

interface TodoListProps {
  todos: Todo[];
  onUpdate: () => void;
}

export const TodoList = ({ todos, onUpdate }: TodoListProps) => {
  const [newTodoContent, setNewTodoContent] = useState<string>("");

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoContent.trim()) return;

    try {
      await invoke("add_todo", { content: newTodoContent });
      setNewTodoContent("");
      onUpdate();
    } catch (error) {
      console.error("Failed to add todo:", error);
    }
  };

  const handleToggleTodo = async (id: number, completed: boolean) => {
    try {
      await invoke("update_todo", { id, completed: !completed });
      onUpdate();
    } catch (error) {
      console.error("Failed to update todo:", error);
    }
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      await invoke("delete_todo", { id });
      onUpdate();
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  return (
    <S.Container>
      <S.Title>TODO</S.Title>
      <S.Content>
        <S.Form onSubmit={handleAddTodo}>
          <S.Input
            type="text"
            placeholder="Add new task..."
            value={newTodoContent}
            onChange={(e) => setNewTodoContent(e.target.value)}
          />
          <S.Button type="submit">Add</S.Button>
        </S.Form>
        <S.List>
          {todos.length === 0 ? (
            <S.EmptyMessage>No tasks yet</S.EmptyMessage>
          ) : (
            todos.map((todo) => (
              <S.Item key={todo.id} completed={todo.completed}>
                <S.Checkbox
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id, todo.completed)}
                />
                <S.Text completed={todo.completed}>{todo.content}</S.Text>
                <S.DeleteButton onClick={() => handleDeleteTodo(todo.id)}>
                  Delete
                </S.DeleteButton>
              </S.Item>
            ))
          )}
        </S.List>
      </S.Content>
    </S.Container>
  );
};
