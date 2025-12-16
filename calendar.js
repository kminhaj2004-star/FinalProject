"use strict";


var slides = ["slide1.jpg", "slide2.jpg", "slide3.jpg", "slide4.jpg"];
var currentIndex = 0;

function showSlide(index) {
    var img = document.getElementById("slideImage");
    img.src = slides[index];

    
    var dots = document.querySelectorAll(".dot");
    for (var i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }
    dots[index].classList.add("active");
}

function nextSlide() {
    currentIndex++;
    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }
    showSlide(currentIndex);
}




var thisDay = new Date();


var dayEvent = [];
for (var i = 1; i <= 31; i++) {   
    dayEvent[i] = ""; 
}


dayEvent[3]  = "<br><span class='evt'>Yoga 6 PM</span>";
dayEvent[7]  = "<br><span class='evt'>Leg Day</span>";
dayEvent[12] = "<br><span class='evt'>HIIT 7 AM</span>";
dayEvent[18] = "<br><span class='evt'>Boxing 5 PM</span>";
dayEvent[24] = "<br><span class='evt'>Zumba 6 PM</span>";


function loadCalendar() {
    document.getElementById("calendar").innerHTML = createCalendar(thisDay);

    
    var dateCells = document.querySelectorAll(".calendar_dates");
    for (var i = 0; i < dateCells.length; i++) {
        dateCells[i].addEventListener("click", handleDateClick);
    }
}


function createCalendar(calDate) {
    var calendarHTML = "<table id='calendar_table'>";
    calendarHTML += calCaption(calDate);
    calendarHTML += calWeekdayRow();
    calendarHTML += calDays(calDate);
    calendarHTML += "</table>";
    return calendarHTML;
}


function calCaption(calDate) {
    var monthName = ["January", "February", "March", "April",
        "May", "June", "July", "August", "September",
        "October", "November", "December"];

    var thisMonth = calDate.getMonth();
    var thisYear = calDate.getFullYear();

    return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}


function calWeekdayRow() {
    var dayName = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

    var rowHTML = "<tr>";
    for (var i = 0; i < dayName.length; i++) {
        rowHTML += "<th class='calendar_weekdays'>" + dayName[i] + "</th>";
    }
    rowHTML += "</tr>";
    return rowHTML;
}


function daysInMonth(calDate) {
    var dayCount = [31, 28, 31, 30, 31, 30, 31, 31, 31, 30, 31, 31];

    var thisYear = calDate.getFullYear();
    var thisMonth = calDate.getMonth();

    
    if (thisMonth === 1) {
        if (thisYear % 4 === 0) {
            if ((thisYear % 100 !== 0) || (thisYear % 400 === 0)) {
                dayCount[1] = 29;
            }
        }
    }

    return dayCount[thisMonth];
}


function calDays(calDate) {
    var day = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
    var weekDay = day.getDay();

    var htmlCode = "<tr>";

    
    for (var i = 0; i < weekDay; i++) {
        htmlCode += "<td></td>";
    }

    var totalDays = daysInMonth(calDate);
    var highlightDay = calDate.getDate();

    for (var d = 1; d <= totalDays; d++) {
        day.setDate(d);
        weekDay = day.getDay();

        if (weekDay === 0) htmlCode += "<tr>";

        if (d === highlightDay) {
            htmlCode += "<td class='calendar_dates' id='calendar_today' data-day='" + d + "'>"
                + d + (dayEvent[d] || "") + "</td>";
        } else {
            htmlCode += "<td class='calendar_dates' data-day='" + d + "'>"
                + d + (dayEvent[d] || "") + "</td>";
        }

        if (weekDay === 6) htmlCode += "</tr>";
    }

    return htmlCode;
}


function handleDateClick(e) {
    var clickedDay = e.target.getAttribute("data-day");

    
    if (!clickedDay && e.target.parentElement) {
        clickedDay = e.target.parentElement.getAttribute("data-day");
    }

    if (!clickedDay) return;

    var eventBox = document.getElementById("eventBox");
    var msg = "";

    if (dayEvent[clickedDay] && dayEvent[clickedDay] !== "") {
        
        msg = "Event on day " + clickedDay + ": " + dayEvent[clickedDay]
            .replace("<br>", "")
            .replace(/<[^>]*>/g, "");
    } else {
        msg = "No event scheduled on day " + clickedDay + ".";
    }

    eventBox.textContent = msg;
    eventBox.classList.remove("hidden");
}



document.addEventListener("DOMContentLoaded", function () {
    
    document.getElementById("nextBtn").addEventListener("click", nextSlide);
    document.getElementById("prevBtn").addEventListener("click", prevSlide);

    
    var dots = document.querySelectorAll(".dot");
    for (var i = 0; i < dots.length; i++) {
        dots[i].addEventListener("click", function () {
            currentIndex = parseInt(this.getAttribute("data-index"));
            showSlide(currentIndex);
        });
    }

    
    setInterval(nextSlide, 3000);

    
    showSlide(currentIndex);

    
    loadCalendar();
});
