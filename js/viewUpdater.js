import {toggleMenu} from './menu.js';
import {toggleBooking} from './booking.js';
import {toggleStart} from './start.js';

function updateView(view) {
    const main = document.querySelector('main');
    main.innerHTML = '';
    if (view === 'start') {
        toggleStart();
    } else if (view === 'menu') {
        toggleMenu();
    } else if (view === 'booking') {
        toggleBooking();
    }
    else {
        toggleStart();
    }
}

document.querySelector('.home-btn').addEventListener('click', () => updateView('start'));
document.querySelector('.menu-btn').addEventListener('click', () => updateView('menu'));
document.querySelector('.booking-btn').addEventListener('click', () => updateView('booking'));  

updateView('start');
