import React, { useState, useEffect } from "react";
import "../reservas.css";
import "../resPendiente.css";

const ReservasHechas = () => {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    cargarReservas();
  }, []);

  return (
    <div>
      <header>
        <h1 className="titulo">Reservas Realizadas</h1>
      </header>
      <main className="container">
        {loading && <p>Cargando reservas...</p>}
        {!loading && reservas.length === 0 && <p>No hay reservas realizadas</p>}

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
                  {reserva.utensilios.map((u, i) => (
                    <li key={i}>
                      {u} — <strong>{reserva.cantidad[i]} unidad(es)</strong>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </main>
    </div>
  );
};

export default ReservasHechas;
