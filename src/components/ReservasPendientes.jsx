import React, { useState, useEffect } from "react";
import "../reservas.css";
import "../resPendiente.css";

// Firebase
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

// Configuración de Firebase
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

const ReservasPendientes = () => {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar reservas desde Firebase
  const cargarReservas = async () => {
    setLoading(true);
    const querySnapshot = await getDocs(collection(db, "reservas"));
    const lista = [];
    querySnapshot.forEach((docSnap) => {
      lista.push({ id: docSnap.id, ...docSnap.data() });
    });
    setReservas(lista);
    setLoading(false);
  };

  // Eliminar reserva
  const eliminarReserva = async (id) => {
    if (window.confirm("¿Seguro que deseas cancelar esta reserva?")) {
      await deleteDoc(doc(db, "reservas", id));
      alert("Reserva eliminada con éxito");
      cargarReservas();
    }
  };

  // Editar duración
  const editarReserva = async (id) => {
    const nuevaDuracion = prompt("Ingrese nueva duración (horas):");
    if (nuevaDuracion) {
      await updateDoc(doc(db, "reservas", id), { duracion: nuevaDuracion });
      alert("Reserva modificada correctamente");
      cargarReservas();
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
