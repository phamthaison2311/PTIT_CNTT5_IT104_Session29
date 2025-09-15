import React, { useEffect, useState } from "react";
import axios from "axios";

interface Student {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  created_at: string;
}

export default function Ex4_SS29() {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/students")
      .then((response) => {
        console.log("Danh sách sinh viên:", response.data);
        setStudents(response.data);
      })
      .catch((error) => {
        console.error("Lỗi GET:", error);
      });
  }, []);

  return (
    <div>
      <h1>Danh sách học sinh</h1>
      <ul>
        {students.map((item) => (
          <li key={item.id}>
            <p>Họ tên học sinh: {item.student_name}</p>
            <p>Email: {item.email}</p>
            <p>Địa chỉ: {item.address}</p>
            <p>Trạng thái: {item.status ? "Đang học" : "Nghỉ học"}</p>
            <p>Thời gian thêm: {item.created_at}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
