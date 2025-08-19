// agenda.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.3.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot,
  query
} from "https://www.gstatic.com/firebasejs/10.3.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyACflsLO7rLyAw6BBE7_pH6-YZaYV-8EoQ",
  authDomain: "odontomart-1568c.firebaseapp.com",
  projectId: "odontomart-1568c",
  storageBucket: "odontomart-1568c.appspot.com",
  messagingSenderId: "150773569198",
  appId: "1:150773569198:web:26da1b5643a3d5e0333f3f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

let calendar;

function cerrarFormulario() {
  document.getElementById('modalOverlay').style.display = 'none';
  document.getElementById('formularioCita').reset();
  document.getElementById('btnActualizar').style.display = 'none';
  document.getElementById('btnGuardar').style.display = 'block';
}

function mostrarFormulario(start = null, end = null, citaData = null) {
  const form = document.getElementById('formularioCita');
  document.getElementById('modalOverlay').style.display = 'flex';

  form.dataset.start = start || new Date().toISOString().split('T')[0];
  form.dataset.end = end || new Date().toISOString().split('T')[0];
  form.dataset.id = citaData?.id || '';

  if (citaData) {
    document.getElementById('nombre').value = citaData.nombre;
    document.getElementById('apellido').value = citaData.apellido;
    document.getElementById('telefono').value = citaData.telefono;
    document.getElementById('especialidad').value = citaData.especialidad;
    document.getElementById('motivo').value = citaData.motivo;
    document.getElementById('hora').value = citaData.hora || '';

    document.getElementById('btnGuardar').style.display = 'none';
    document.getElementById('btnActualizar').style.display = 'block';
  } else {
    form.reset();
    document.getElementById('btnActualizar').style.display = 'none';
    document.getElementById('btnGuardar').style.display = 'block';
  }
}

export async function guardarCita() {
  const form = document.getElementById('formularioCita');
  const nombre = document.getElementById('nombre').value.trim();
  const apellido = document.getElementById('apellido').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const especialidad = document.getElementById('especialidad').value.trim();
  const motivo = document.getElementById('motivo').value;
  const hora = document.getElementById('hora').value;
  const start = `${form.dataset.start}T${hora}`;

  if (!nombre || !apellido || !telefono || !hora) {
    alert("Completa todos los campos obligatorios.");
    return;
  }

  try {
    await addDoc(collection(db, "citas"), {
      nombre,
      apellido,
      telefono,
      especialidad,
      motivo,
      hora,
      fechaInicio: start,
      estado: "pendiente"
    });
    cerrarFormulario();
  } catch (e) {
    alert("Error al guardar la cita: " + e);
  }
}

export async function actualizarCita() {
  const form = document.getElementById('formularioCita');
  const id = form.dataset.id;
  const nombre = document.getElementById('nombre').value.trim();
  const apellido = document.getElementById('apellido').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const especialidad = document.getElementById('especialidad').value.trim();
  const motivo = document.getElementById('motivo').value;
  const hora = document.getElementById('hora').value;
  const start = `${form.dataset.start}T${hora}`;

  if (!nombre || !apellido || !telefono || !hora) {
    alert("Completa todos los campos obligatorios.");
    return;
  }

  try {
    await updateDoc(doc(db, "citas", id), {
      nombre,
      apellido,
      telefono,
      especialidad,
      motivo,
      hora,
      fechaInicio: start,
    });
    cerrarFormulario();
  } catch (e) {
    alert("Error al actualizar la cita: " + e);
  }
}

export async function eliminarCita() {
  const id = document.getElementById('formularioCita').dataset.id;
  if (confirm("¿Estás seguro de eliminar esta cita?")) {
    try {
      await deleteDoc(doc(db, "citas", id));
      cerrarFormulario();
    } catch (e) {
      alert("Error al eliminar la cita: " + e);
    }
  }
}

function escucharCitasEnTiempoReal() {
  const q = query(collection(db, "citas"));
  onSnapshot(q, (querySnapshot) => {
    calendar.getEvents().forEach(e => e.remove());
    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      calendar.addEvent({
        title: `Paciente: ${data.nombre} ${data.apellido} - ${data.motivo}`,
        start: data.fechaInicio,
        allDay: false,
        extendedProps: {
          ...data,
          id: docSnap.id
        }
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const calendarEl = document.getElementById('calendar');
  calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    locale: 'es',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay'
    },
    selectable: true,
    select: function(info) {
      mostrarFormulario(info.startStr, info.endStr);
    },
    eventClick: function(info) {
      mostrarFormulario(null, null, info.event.extendedProps);
    }
  });
  calendar.render();
  escucharCitasEnTiempoReal();

  document.getElementById("btnGuardar").addEventListener("click", guardarCita);
  document.getElementById("btnActualizar").addEventListener("click", actualizarCita);
  document.getElementById("btnEliminar").addEventListener("click", eliminarCita);
  document.getElementById("btnCerrar").addEventListener("click", cerrarFormulario);
});
