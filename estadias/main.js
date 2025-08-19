import { Calendar } from 'https://cdn.jsdelivr.net/npm/fullcalendar@6.1.8/index.esm.js';

const calendarEl = document.getElementById('calendar');
const calendar = new Calendar(calendarEl, {
  initialView: 'dayGridMonth',
  locale: 'es',
  selectable: true,
  headerToolbar: {
    left: 'prev,next today',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay'
  }
});
calendar.render();
