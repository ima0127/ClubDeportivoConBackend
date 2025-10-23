import React, { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import "../reservas.css";
import "../resPendiente.css";

// Configuración Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC4Lvo-Gwz2_gdo9Qv8N21PiEk1fCp9nDs",
  authDomain: "proyecto-de-prueba-58604.firebaseapp.com",
  projectId: "proyecto-de-prueba-58604",
  storageBucket: "proyecto-de-prueba-58604.firebasestorage.app",
  messagingSenderId: "860084919327",
  appId: "1:860084919327:web:851f4db008707ec263492a",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const ReservasHechas = () => {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargarReservas = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "reservas"));
      const lista = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (data.estado === "hecha") {
          lista.push({ id: docSnap.id, ...data });
        }
      });
      setReservas(lista);
    } catch (error) {
      console.error("Error al cargar reservas:", error);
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
            {reserva.utensilios && (
              <div className="utensilios-box">
                <h3>Utensilios Reservados</h3>
                <ul>
                  {reserva.utensilios.map((u, i) => (
                    <li key={i}>{u} — <strong>{reserva.cantidad[i]} unidad(es)</strong></li>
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
