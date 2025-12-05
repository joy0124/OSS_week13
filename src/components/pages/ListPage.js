import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "https://6916d613a7a34288a27e90bb.mockapi.io/student"; // 네 URL

function ListPage() {
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    try {
      setLoading(true);
      setMessage("데이터를 불러오는 중입니다...");
      const res = await fetch(API);
      if (!res.ok) throw new Error("GET 실패");
      const data = await res.json();
      const asNum = (v) => (/^\d+$/.test(String(v)) ? Number(v) : Infinity);
      data.sort(
        (a, b) => asNum(a.id) - asNum(b.id) || String(a.id).localeCompare(String(b.id))
      );
      setStudents(data);
      setMessage(`총 ${data.length}건 로드 완료`);
    } catch (err) {
      setMessage("로드 실패: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm(`#${id} 학생을 삭제할까요?`)) return;
    try {
      setLoading(true);
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("삭제 실패");
      await loadStudents();
      setMessage("삭제 완료");
    } catch (err) {
      setMessage("삭제 실패: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-4">
      <header className="mb-3">
        <h1 className="fw-bold">학생 관리 – React CRUD (MockAPI)</h1>
        <p className="text-muted small mb-0">
          MockAPI <code>student</code> 리소스를 사용해 목록 / 상세 / 수정 페이지를
          Route로 나누어 구현했습니다.
        </p>
      </header>

      <div className="d-flex gap-2 my-3">
        <button
          className="btn btn-primary flex-fill"
          onClick={loadStudents}
          disabled={loading}
        >
          목록 새로고침 (GET)
        </button>
        <button
          className="btn btn-success flex-fill"
          onClick={() => navigate("/update")}
          disabled={loading}
        >
          새 학생 추가 (Create)
        </button>
      </div>

      <div className="small text-muted mb-2">{message}</div>

      <table className="table table-striped table-hover table-sm align-middle">
        <thead className="table-secondary">
          <tr>
            <th style={{ width: "60px" }}>id</th>
            <th>name</th>
            <th style={{ width: "80px" }}>age</th>
            <th>major</th>
            <th>email</th>
            <th style={{ width: "180px" }}>actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((st) => (
            <tr key={st.id}>
              <td>{st.id}</td>
              <td>{st.name}</td>
              <td>{st.age}</td>
              <td>{st.major}</td>
              <td>{st.email}</td>
              <td>
                <button
                  className="btn btn-sm btn-outline-primary me-1"
                  onClick={() => navigate(`/detail?id=${st.id}`)}
                >
                  상세
                </button>
                <button
                  className="btn btn-sm btn-outline-secondary me-1"
                  onClick={() => navigate(`/update?id=${st.id}`)}
                >
                  수정
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(st.id)}
                  disabled={loading}
                >
                  삭제
                </button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted py-3">
                데이터가 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListPage;
