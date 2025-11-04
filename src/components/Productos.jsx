import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from "./Productos.module.css";

const Productos = ({ agregarProducto }) => {
  
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const URL = 'https://fakestoreapi.com/products';

  useEffect(() => {
    fetch(URL)
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setProductos(datos);
        setCargando(false);
      })
      .catch((error) => {
        setError('Error al cargar productos');
        setCargando(false);
      });
  },[]);

  if (cargando) return 'Cargando productos...';
  if (error) return error;

  return(
    <div>
      <h2>Productos</h2>
      <ul className={styles.grid}>
        {productos.map((p) => (
        <li key={p.id} className={styles.item}>
          <h3>{p.title}</h3>
            <p>{p.price}$</p>
            <img src={p.image} height={80} width={80} />
            <button onClick={() => agregarProducto(p)}>Agregar</button>
          <Link to={`/productos/${p.id}`}>Detalles</Link>
        </li>
        ))}
      </ul>
    </div>
  );
};

export default Productos;
