import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API = "https://6916d613a7a34288a27e90bb.mockapi.io/student";

function DetailPage() {
  const [student, setStudent] = useState(null);
  const [message, setMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const search = new URLSearchParams(location.search);
  const id = search.get("id");

  useEffect(() => {
    if (!id) {
      setMessage("id 파라미터가 없습니다.");
      return;
    }
    loadDetail();
    // eslint-disable-next-line
  }, [id]);

  async function loadDetail() {
    try {
      setMessage("상세 정보를 불러오는 중입니다...");
      const res = await fetch(`${API}/${id}`);
      if (!res.ok) throw new Error("상세 조회 실패");
      const data = await res.json();
      setStudent(data);
      setMessage("상세 조회 완료");
    } catch (err) {
      setMessage(err.message);
    }
  }

  if (!id) {
    return (
      <div className="container py-4">
        <p>잘못된 접근입니다. 목록으로 돌아가세요.</p>
        <button className="btn btn-secondary" onClick={() => navigate("/list")}>
          목록으로
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-3">학생 상세 정보</h2>
      <div className="small text-muted mb-2">{message}</div>

      {student && (
        <div className="card p-3">
          <p>
            <strong>id:</strong> {student.id}
          </p>
          <p>
            <strong>name:</strong> {student.name}
          </p>
          <p>
            <strong>age:</strong> {student.age}
          </p>
          <p>
            <strong>major:</strong> {student.major}
          </p>
          <p>
            <strong>email:</strong> {student.email}
          </p>
        </div>
      )}

      <div className="mt-3 d-flex gap-2">
        <button className="btn btn-secondary" onClick={() => navigate("/list")}>
          목록으로
        </button>
        <button
          className="btn btn-primary"
          onClick={() => navigate(`/update?id=${id}`)}
        >
          이 학생 수정하기
        </button>
      </div>
    </div>
  );
}

export default DetailPage;
