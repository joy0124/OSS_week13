import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API = "https://6916d613a7a34288a27e90bb.mockapi.io/student";

function UpdatePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const search = new URLSearchParams(location.search);
  const id = search.get("id");
  const isUpdate = !!id;

  const [form, setForm] = useState({
    name: "",
    age: "",
    major: "",
    email: "",
  });
  const [changeCount, setChangeCount] = useState(0);
  const [message, setMessage] = useState("");

  const nameRef = useRef(null);
  const ageRef = useRef(null);
  const majorRef = useRef(null);
  const emailRef = useRef(null);

  useEffect(() => {
    if (isUpdate) {
      loadStudent();
    }
    // eslint-disable-next-line
  }, [id]);

  async function loadStudent() {
    try {
      setMessage("기존 데이터를 불러오는 중입니다...");
      const res = await fetch(`${API}/${id}`);
      if (!res.ok) throw new Error("조회 실패");
      const data = await res.json();
      setForm({
        name: data.name ?? "",
        age: data.age ?? "",
        major: data.major ?? "",
        email: data.email ?? "",
      });
      setMessage("데이터 로드 완료");
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleChange(e) {
    const { name, value } = e.target;
    const newForm = { ...form, [name]: value };

    setForm(newForm);
    setChangeCount((c) => c + 1);

    if (isUpdate) {
      try {
        setMessage("변경 내용을 저장 중입니다...");
        const res = await fetch(`${API}/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...newForm,
            age: Number(newForm.age),
          }),
        });
        if (!res.ok) throw new Error("자동 저장 실패");
        setMessage("자동 저장 완료");
      } catch (err) {
        setMessage(err.message);
      }
    }
  }

  async function handleCreateSubmit(e) {
    e.preventDefault();

    if (!form.name.trim()) {
      setMessage("이름을 입력하세요.");
      nameRef.current && nameRef.current.focus();
      return;
    }
    if (!form.age || Number(form.age) < 1) {
      setMessage("나이는 1 이상의 숫자여야 합니다.");
      ageRef.current && ageRef.current.focus();
      return;
    }
    if (!form.major.trim()) {
      setMessage("전공을 입력하세요.");
      majorRef.current && majorRef.current.focus();
      return;
    }
    if (!form.email.includes("@")) {
      setMessage("올바른 이메일 형식을 입력하세요.");
      emailRef.current && emailRef.current.focus();
      return;
    }

    try {
      setMessage("새 학생을 등록 중입니다...");
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
        }),
      });
      if (!res.ok) throw new Error("생성 실패");
      setMessage("학생 생성 완료");
      navigate("/list");
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-2">
        {isUpdate ? `학생 정보 수정 (id: ${id})` : "새 학생 등록"}
      </h2>
      <div className="small text-muted mb-2">{message}</div>
      {isUpdate && (
        <p className="small text-muted">
          입력값이 변경될 때마다 자동으로 서버에 저장되며, 현재까지{" "}
          <strong>{changeCount}</strong>번 수정되었습니다.
        </p>
      )}

      <form
        className="card p-3"
        onSubmit={isUpdate ? (e) => e.preventDefault() : handleCreateSubmit}
      >
        <div className="mb-3">
          <label className="form-label">이름</label>
          <input
            ref={nameRef}
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="name"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">나이</label>
          <input
            ref={ageRef}
            className="form-control"
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="age"
            min="1"
            step="1"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">전공</label>
          <input
            ref={majorRef}
            className="form-control"
            name="major"
            value={form.major}
            onChange={handleChange}
            placeholder="major"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">이메일</label>
          <input
            ref={emailRef}
            className="form-control"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="email"
          />
        </div>

        {!isUpdate && (
          <button type="submit" className="btn btn-primary">
            학생 등록
          </button>
        )}
      </form>

      <div className="mt-3">
        <button className="btn btn-secondary" onClick={() => navigate("/list")}>
          목록으로
        </button>
      </div>
    </div>
  );
}

export default UpdatePage;
