import React, { useEffect, useState } from "react";
interface Product {
  id: number;
  product_name: string;
  image: string;
  price: number;
  quantity: number;
  created_at: string;
}

export default function Ex2_SS29() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/product")
      .then((response) => response.json())
      .then((data: Product[]) => {
        setProducts(data);
      })
      .catch((error) => {
        console.error("Lỗi khi fetch dữ liệu:", error);
      });
  }, []); 

  return (
    <div>
      <h1>Danh sách sản phẩm</h1>
      <ul>
        {products.map((item) => (
          <li key={item.id}>
            <img src={item.image} alt={item.product_name} width={100} />
            <h3>{item.product_name}</h3>
            <p>Giá: {item.price.toLocaleString()} VND</p>
            <p>Số lượng: {item.quantity}</p>
            <small>Ngày thêm: {new Date(item.created_at).toLocaleDateString()}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
