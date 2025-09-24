document.addEventListener("DOMContentLoaded", () => {
  const idGenerator = (() => {
    let id = 0;
    return () => ++id;
  })();

  let events = [];

  const titleInput = document.getElementById("title");
  const dateInput = document.getElementById("date");
  const timeInput = document.getElementById("time");
  const addEventBtn = document.getElementById("addEvent");
  const eventList = document.getElementById("eventList");
  const filterDateInput = document.getElementById("filterDate");
  const filterBtn = document.getElementById("filterBtn");
  const showAllBtn = document.getElementById("showAll");

  function formatDate(dateStr) {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateStr).toLocaleDateString(undefined, options);
  }

  function displayEvents(eventArray) {
    eventList.innerHTML = "";
    if (eventArray.length === 0) {
      eventList.innerHTML = "<p style='color:#444;'>No events found.</p>";
      return;
    }

    eventArray.forEach(ev => {
      const div = document.createElement("div");
      div.classList.add("event-card");
      div.innerHTML = `
        <div class="event-title">📍 ${ev.title}</div>
        <div class="event-time">${formatDate(ev.date)} at ${ev.time}</div>
      `;
      eventList.appendChild(div);
    });
  }

  addEventBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;

    if (!title || !date || !time) {
      alert("Please fill all fields.");
      return;
    }

    const event = {
      id: idGenerator(),
      title,
      date,
      time
    };

    events.push(event);
    displayEvents(events);

    titleInput.value = "";
    dateInput.value = "";
    timeInput.value = "";
  });

  filterBtn.addEventListener("click", () => {
    const filterDate = filterDateInput.value;
    if (!filterDate) {
      alert("Select a date to filter.");
      return;
    }
    const filtered = events.filter(ev => ev.date === filterDate);
    displayEvents(filtered);
  });

  showAllBtn.addEventListener("click", () => displayEvents(events));
});
