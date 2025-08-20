import { useEffect, useState } from "react";
import { useTodos } from "../../contexts/todos/useTodos";

const TodoItem = ({ todo, editId, onStartEdit, onEndEdit }) => {
  // js 자리
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [editTitle, setEditTitle] = useState(todo.title);

  // 내가 수정중임을 체크함
  // const [isEdit, setIsEdit] = useState(false);
  const isEdit = todo.id === editId; // true 일 때 편집, false or null 일 때 편집아님

  // isEdit 이 true 이면 계속 업데이트
  // isEdit 이 true 이면 todo.title 을 계속 업데이트
  useEffect(() => {
    if (isEdit) {
      setEditTitle(todo.title);
    }
  }, [isEdit, todo.title]);

  const handleToggle = () => {
    // console.log(todo.id, "번의 completed 가 변경됨");
    toggleTodo(todo.id);
  };

  // 편집으로수정
  const handleEdit = () => {
    onStartEdit(todo.id);
  };

  // 삭제
  const handleDelete = () => {
    // console.log(todo.id, "번이 삭제됨");
    deleteTodo(todo.id);
    onEndEdit();
  };

  const handleEditKeyDown = e => {
    // 엔터키 저장
    if (e.key === "Enter") {
      handleEditSave();
    }
  };

  // 저장
  const handleEditSave = () => {
    if (editTitle.trim()) {
      // 실제로 todos 의 목록에 업데이트 진행 (글자가 입력이 되어야 진행)
      //   console.log(todo.id, "번이 업테이트됨", editTitle, "으로 변경 필요");
      editTodo(todo.id, editTitle);
      onEndEdit();
    }
  };

  // 취소
  const handleEditCancle = () => {
    // 취소했으므로 원본 데이터로 다시 복구
    setEditTitle(todo.title);
    onEndEdit();
  };

  // 스타일
  const liStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: todo.completed ? "gray" : "red",
  };
  const titleStyle = {
    textDecoration: todo.completed ? "line-through" : "none",
  };

  //jsx 자리
  return (
    <li style={liStyle}>
      {isEdit ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
            onKeyDown={handleEditKeyDown}
          />
          <button onClick={handleEditSave}>저장</button>
          <button onClick={handleEditCancle}>취소</button>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
          />
          <span style={titleStyle}>{todo.title}</span>
          <button onClick={handleEdit}>수정</button>
          <button onClick={handleDelete}>삭제</button>
        </>
      )}
    </li>
  );
};

export default TodoItem;
