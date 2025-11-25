import { useEffect, useState } from "react";

export default function App() {
    const [productos, setProductos] = useState([]);

    useEffect(() => {

    fetch("https://api.escuelajs.co/api/v1/products")
    .then((res) => res.json())
    .then((data) => setProductos(data))
    .catch((err) => console.error(err));
    }, []);

    return (

        <div style={{ padding: "20px" }}>
            <h1>Productos</h1>
            

            <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px"
        }}>

        {productos.map(producto => (

            <div
            
            key={producto.id} style={{
            border: "1px solid #000000ff",
            padding: "10px",
            backgroundColor: "#e9d9d9e7",
            borderRadius: "10px"
            }}>

            <img

            src={producto.images[0]}
            alt={producto.title}
            style={{ width: "100%", borderRadius: "10px" }}

            />

            <h3>{producto.title}</h3>
            <p>${producto.price}</p>

            </div>
        ))}

    </div>

    </div>

    );
}

