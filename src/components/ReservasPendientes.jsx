import React, { useState, useEffect } from "react";
import "../reservas.css";
import "../resPendiente.css";

const ReservasPendientes = () => {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar reservas pendientes desde el backend
const cargarReservas = async () => {
  setLoading(true);
  try {
    const res = await fetch("http://localhost/club-backend/listarReservas.php");
    const json = await res.json(); // json = { success: true, data: [...] }

    if (json.success) {
      const hechas = json.data.filter(r => r.estado === "hecha");
      setReservas(hechas);
    } else {
      console.error("Error en el backend:", json.error);
      setReservas([]);
    }
  } catch (err) {
    console.error("Error al cargar reservas:", err);
    setReservas([]);
  }
  setLoading(false);
};


  // Eliminar reserva usando backend
  const eliminarReserva = async (id) => {
  if (window.confirm("¿Seguro que deseas cancelar esta reserva?")) {
    try {
      const res = await fetch(`http://localhost/club-backend/eliminarReservas.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      const data = await res.json();
      if (data.success) {
        alert("Reserva eliminada con éxito");
        cargarReservas(); // recarga la lista
      } else {
        alert("Error al eliminar la reserva");
      }
    } catch (err) {
      console.error("Error al eliminar reserva:", err);
      alert("Ocurrió un error al eliminar la reserva");
    }
  }
};


  // Editar duración usando backend
  const editarReserva = async (id) => {
    const nuevaDuracion = prompt("Ingrese nueva duración (horas):");
    if (nuevaDuracion) {
      try {
        const res = await fetch(`http://localhost/club-backend/actualizarReservas.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, duracion: nuevaDuracion })
        });
        const data = await res.json();
        if (data.success) {
          alert("Reserva modificada correctamente");
          cargarReservas();
        } else {
          alert("Error al modificar la reserva");
        }
      } catch (err) {
        console.error("Error al actualizar reserva:", err);
        alert("Ocurrió un error al modificar la reserva");
      }
    }
  };

  useEffect(() => {
    cargarReservas();
  }, []);

  return (
    <div>
      <header>
        <h1 className="titulo">Reservas Pendientes</h1>
      </header>

      <main className="container">
        {loading && <p>Cargando reservas...</p>}
        {!loading && reservas.length === 0 && <p>No hay reservas pendientes</p>}

        {reservas.map((reserva) => (
          <section className="reserva-card" key={reserva.id}>
            <h2>Reserva del Socio #{reserva.socio}</h2>

            <div className="info-general">
              <p><strong>Facilidad:</strong> {reserva.facilidad || "—"}</p>
              <p><strong>Fecha:</strong> {reserva.fecha}</p>
              <p><strong>Hora de inicio:</strong> {reserva.hora}</p>
              <p><strong>Duración:</strong> {reserva.duracion} horas</p>
            </div>

            {reserva.utensilios && reserva.utensilios.length > 0 && (
              <div className="utensilios-box">
                <h3>Utensilios Reservados</h3>
                <ul>
                  {reserva.utensilios.map((item, index) => (
                    <li key={index}>
                      {item} — <strong>{reserva.cantidad[index]} unidad(es)</strong>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="botones">
              <button className="btnEditar" onClick={() => editarReserva(reserva.id)}>
                Modificar Reserva
              </button>
              <button className="btnEliminar" onClick={() => eliminarReserva(reserva.id)}>
                Cancelar Reserva
              </button>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};

export default ReservasPendientes;
