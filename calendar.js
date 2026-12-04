
"use strict";

const getElement = selector => document.querySelector(selector);

// Get the current date, month, and year.
const today = new Date();
const year = today.getFullYear();
const month = today.getMonth();

// Display the current month and year.
const monthName = today.toLocaleString("en-US", { month: "long" });
getElement("#month_year").textContent = `${monthName} ${year}`;

// Find the first weekday and number of days in the month.
const firstDay = new Date(year, month, 1).getDay();
const daysInMonth = new Date(year, month + 1, 0).getDate();

// Build the calendar table.
let day = 1;

for (let week = 0; day <= daysInMonth; week++) {
    const row = document.createElement("tr");

    for (let weekday = 0; weekday < 7; weekday++) {
        const cell = document.createElement("td");

        // Leave the cells before the first day empty.
        if ((week > 0 || weekday >= firstDay) && day <= daysInMonth) {
            cell.textContent = day;

            // Highlight today's date.
            if (day === today.getDate()) {
                cell.classList.add("today");
            }

            day++;
        }

        row.appendChild(cell);
    }

    getElement("#calendar").appendChild(row);
}
