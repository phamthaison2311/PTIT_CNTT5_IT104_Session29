import React, { useEffect } from "react";
import axios from "axios";

const getStudentById = (id: number) => {
  axios
    .get(`http://localhost:3000/students/${id}`)
    .then((response) => {
      if (response.data) {
        console.log("Thông tin sinh viên:", response.data);
      } else {
        console.log("Không tìm thấy bản ghi");
      }
    })
    .catch((error) => {
      if (error.response && error.response.status === 404) {
        console.log("Không tìm thấy bản ghi");
      } else {
        console.error("Lỗi khi gọi API:", error);
      }
    });
};

export default function Ex5_SS29() {
  useEffect(() => {
    getStudentById(1); 
  }, []);

  return (
    <div>
      <h1>Lấy thông tin sinh viên theo ID</h1>
      <p>Kiểm tra console để xem kết quả.</p>
    </div>
  );
}
