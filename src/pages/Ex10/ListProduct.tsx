import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

export default function ListProduct() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryName = searchParams.get("name")?.toLowerCase() || "";

  const [products, setProducts] = useState<
    {
      id: number;
      name: string;
      price: string;
      image: string;
    }[]
  >([]);
  const [search, setSearch] = useState("");

  const productData = [
    {
      id: 1,
      name: "Laptop MacBook Air M2 13 inch",
      price: "27.500.000 VND",
      image:
        "https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/323325/hp-240-g10-i5-9h2e4pt-170225-105517-942-600x600.jpg",
    },
    {
      id: 2,
      name: "Laptop ASUS TUF Gaming F15",
      price: "22.900.000 VND",
      image:
        "https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/323325/hp-240-g10-i5-9h2e4pt-170225-105517-942-600x600.jpg",
    },
    {
      id: 3,
      name: "Laptop Dell Inspiron 15",
      price: "18.200.000 VND",
      image:
        "https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/323325/hp-240-g10-i5-9h2e4pt-170225-105517-942-600x600.jpg",
    },
    {
      id: 4,
      name: "Laptop HP Pavilion 14",
      price: "16.500.000 VND",
      image:
        "https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/323325/hp-240-g10-i5-9h2e4pt-170225-105517-942-600x600.jpg",
    },
  ];

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(productData));
    setProducts(productData);
  }, []);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(queryName)
  );

  const handleSearch = () => {
    navigate(`/list-product?name=${search}`);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>List product</h2>
      <input
        type="text"
        placeholder="Tìm kiếm theo tên"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>Tìm kiếm</button>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              width: "180px",
            }}
          >
            <img src={p.image} alt={p.name} style={{ width: "100%" }} />
            <h4>{p.name}</h4>
            <p>{p.price}</p>
            <Link to={`/product-e/${p.id}`}>
              <button>Xem chi tiết</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
