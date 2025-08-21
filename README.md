# Tailwind

## 1. 환경 구성

- 안정화 버전으로 진행

```bash
npm i -D tailwindcss@3.4.10 postcss@8.4.38 autoprefixer@10.4.20
```

- 만약 prettier 가 셋팅되었다면 추가 설치 필요

```bash
npm i -D prettier@3.3.3 prettier-plugin-tailwindcss@0.6.8
```

## 2. 기본 환경 파일 자동 생성

```bash
npx tailwindcss init -p
```

## 3. 생성된 파일 살펴보기

- tailwind.config.js : Tailwind 옵션, 기능 등 설정

```js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#4f46e5",
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
        },
      },
      boxShadow: {
        card: "0 2px 10px rgba(0,0,0,0.08)",
      },
      borderRadius: {
        xl2: "1rem",
      },
    },
  },
  plugins: [],
};
```

- postcss.config.js : 웹 브라우저에서의 호환성 셋팅

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

## 4. index.css 설정

- Tailwind 사용하도록 설정
- /src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* 프로젝트 공통 유틸(선택) */
:root {
  --app-max-w: 720px;
}

html,
body,
#root {
  height: 100%;
}

.container-app {
  @apply mx-auto max-w-[var(--app-max-w)] px-4;
}
```

## 5. index.css 사용 확인

- main.jsx

```jsx
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css"; // Tailwind 사용시 반드시 설정 확인

createRoot(document.getElementById("root")).render(<App />);
```

## 6. 팁

- 만약 적용되지 않는 경우 VSCode 재실행
- 입력태그 포커스 활성 및 커서위치 조절

```jsx
// 태그 참조
const inputRef = useRef(null);
useEffect(() => {
  if (isEdit && inputRef.current) {
    inputRef.current.focus();
    // 커서를 글자 마지막으로 보내기
    const element = inputRef.current;
    const len = element.value.length;
    try {
      element.setSelectionRange(len, len);
    } catch (error) {
      console.log("에러에요");
    }
  }
}, [isEdit]);
```

## 7. 적용 예

- App.jsx

```jsx
import { useState } from "react";
import TodoList from "./components/todos/TodoList";
import TodoWrite from "./components/todos/TodoWrite";
import { TodoProvider } from "./contexts/todos/context";

function App() {
  // js 자리
  // 오로지 하나만 편집이 가능하도록 ID 를 저장해둠
  const [editId, setEditId] = useState(null);
  // 편집 시작
  const onStartEdit = id => {
    setEditId(id);
  };
  // 편집 종료
  const onEndEdit = () => {
    setEditId(null);
  };

  // jsx 자리
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100">
      {/* 헤더 */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-neutral-200 dark:bg-neutral-950/60 dark:border-neutral-800">
        <div className="container-app py-3 flex items-center justify-between ">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight">
            할 일 앱 서비스
          </h1>
          <div className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
            Tailwind UI
          </div>
        </div>
      </header>
      {/* 메인 */}
      <main className="container-app py-6">
        <TodoProvider>
          {/* 할일작성 */}
          <section className="mb-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-card transition dark:border-neutral-800 dark:bg-neutral-950">
            <h2 className="mb-3 text-base font-semibold">새 할 일 추가</h2>
            <TodoWrite onEndEdit={onEndEdit} />
          </section>
          {/* 할일목록 */}
          <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-card transition dark:border-neutral-800 dark:bg-neutral-950">
            <TodoList
              onEndEdit={onEndEdit}
              onStartEdit={onStartEdit}
              editId={editId}
            />
          </section>
        </TodoProvider>
      </main>
      {/* 하단 */}
      <footer className="mt-8 border-t border-neutral-200 py-6 text-center text-sm text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
        {/* HTML 특수기호 (Entity) : https://maggie-a.tistory.com/353 */}
        &copy; 2025 by <a href="mailto:dev.greact@gmail.com">dev.zzeon</a>
      </footer>
    </div>
  );
}

export default App;
```

- TodoList.jsx

```jsx
import { useTodos } from "../../contexts/todos/useTodos";
import TodoItem from "./TodoItem";

const TodoList = ({ onEndEdit, onStartEdit, editId }) => {
  // js 자리
  const { todos } = useTodos();

  // jsx 자리
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold">할일 목록</h2>
        <span className="text-xs text-neutral-500 dark:text-neutral-400">
          총 {todos.length}개
        </span>
      </div>
      <div className="w-full relative">
        <ul className="space-y-2">
          {todos.map(item => (
            <TodoItem
              key={item.id}
              todo={item}
              // 하나만 편집이 가능하도록 구성
              editId={editId}
              onStartEdit={onStartEdit}
              onEndEdit={onEndEdit}
            />
          ))}
          {todos.length === 0 && (
            <li className="rounded-xl border border-dashed border-neutral-300 p-6 text-center text-sm text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
              아직 등록된 할 일이 없습니다.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;
```

- TodoWrite.jsx

```jsx
import { useState } from "react";
import { useTodos } from "../../contexts/todos/useTodos";

const TodoWrite = ({ onEndEdit }) => {
  // jsx 자리
  const { addTodo } = useTodos();

  const [title, setTitle] = useState("");

  const handleKeyDown = e => {
    if (e.key === "Enter") {
      handleSave();
    }
  };

  const handleSave = () => {
    if (title.trim()) {
      //   console.log("새로운 할일 추가확인");
      const newTodo = {
        id: Date.now().toString(),
        title: title,
        completed: false,
      };
      addTodo(newTodo);
      setTitle("");
      onEndEdit();
    }
  };

  // js 자리
  return (
    <div className="flex flex-col gap-2 sm:flex-row items-center">
      <div className="relative flex-1 ">
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 outline-none transition placeholder:text-neutral-400 focus:border-brand-500 focus:ring-brand-200 dark:border-neutral-700 dark:bg-neutral-900 dark:focus:border-brand-400 dark:focus:ring-brand-900/40"
          aria-label="할 일 제목 입력"
        />
      </div>
      <button
        onClick={handleSave}
        className="rounded-xl bg-brand-600 py-2.5 px-4 text-sm font-semibold text-white shadow hover:bg-brand-700 active:scale-[1.1] focus:outline-none focus-visible:right-2 focus-visible:ring-brand-300 dark:hover:bg-brand-500"
      >
        등록
      </button>
    </div>
  );
};

export default TodoWrite;
```

- TodoItem.jsx

```jsx
import { useEffect, useRef, useState } from "react";
import { useTodos } from "../../contexts/todos/useTodos";

const TodoItem = ({ todo, editId, onStartEdit, onEndEdit }) => {
  // js 자리
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [editTitle, setEditTitle] = useState(todo.title);

  // 내가 수정중임을 체크함
  // const [isEdit, setIsEdit] = useState(false);
  const isEdit = todo.id === editId; // true 일 때 편집, false or null 일 때 편집아님

  // 태그 참조
  const inputRef = useRef(null);
  useEffect(() => {
    if (isEdit && inputRef.current) {
      inputRef.current.focus();
      // 커서를 글자 마지막으로 보내기
      const element = inputRef.current;
      const len = element.value.length;
      try {
        element.setSelectionRange(len, len);
      } catch (error) {
        console.log("에러에요");
      }
    }
  }, [isEdit]);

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
  const handleEditCancel = () => {
    // 취소했으므로 원본 데이터로 다시 복구
    setEditTitle(todo.title);
    onEndEdit();
  };

  // jsx 자리
  return (
    <li className="flex items-center gap-3 rounded-xl border px-3 py-2 transition border-neutral-200 bg-white shadow-sm hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900">
      {isEdit ? (
        <>
          <input
            ref={inputRef}
            type="text"
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
            onKeyDown={handleEditKeyDown}
            autoFocus
            className="flex-1 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-neutral-700 dark:bg-neutral-950"
            aria-label="할 일 제목 편집"
          />
          <div className="flex items-center gap-2">
            <button
              onClick={handleEditSave}
              className="rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
            >
              저장
            </button>
            <button
              onClick={handleEditCancel}
              className="rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              취소
            </button>
          </div>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            className="h-4 w-4 accent-brand-600"
            aria-label="완료 여부 토글"
          />
          <span
            className={[
              "flex-1 text-sm transition",
              todo.completed
                ? "line-through text-neutral-400"
                : "text-neutral-500 dark:text-neutral-100",
            ].join(" ")}
          >
            {todo.title}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleEdit}
              className="rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              수정
            </button>
            <button
              onClick={handleDelete}
              className="rounded-lg bg-gray-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
            >
              삭제
            </button>
          </div>
        </>
      )}
    </li>
  );
};

export default TodoItem;
```
