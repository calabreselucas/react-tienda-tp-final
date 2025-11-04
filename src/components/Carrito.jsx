import styles from "./Carrito.module.css";

const Carrito = ({ productosEnCarrito, productosEliminados }) => {
  return (
    <div>
      <h2>Carrito</h2>
      <div className={styles.grid}>
        {productosEnCarrito.map((producto, indice) => (
          <div key={indice} className={styles.item}>
            <img src={producto.image} alt={producto.title} height={80} width={80} />
            <p>{producto.title} : {producto.price}$</p>
            <button onClick={() => productosEliminados(indice)}>Eliminar</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carrito;