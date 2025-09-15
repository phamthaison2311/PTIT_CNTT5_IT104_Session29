import React, { useEffect } from "react";
import axios from "axios";
const createStudent = () => {
  const student = {
    id: Date.now(), 
    student_name: "Nguyễn Văn B",
    email: "nguyenvanb@example.com",
    address: "Hà Nội",
    phone: "0987654321",
    status: true,
    created_at: new Date().toISOString(),
  };

  axios
    .post("http://localhost:3000/students", student)
    .then((response) => {
      console.log("Thêm mới thành công:", response.data);
    })
    .catch((error) => {
      console.error("Lỗi khi thêm sinh viên:", error);
    });
};

export default function Ex6_SS29() {
  useEffect(() => {
    createStudent();
  }, []);

  return (
    <div>
      <h1>Thêm mới sinh viên</h1>
      <p>Kiểm tra console để xem kết quả.</p>
    </div>
  );
}
