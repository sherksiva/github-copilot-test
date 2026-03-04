// basic_examples.js

// Sample function to show an alert
function showAlert() {
    alert('This is a sample alert from basic_examples.js!');
}

// Add event listeners after DOM content is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Button click example
    const alertButton = document.getElementById('alertButton');
    if (alertButton) {
        alertButton.addEventListener('click', showAlert);
    }

    // Form submission example (prevent default)
    const sampleForm = document.getElementById('sampleForm');
    if (sampleForm) {
        sampleForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Form submitted by ${name}`);
        });
    }

    // Table row highlight example
    const table = document.querySelector('table');
    if (table) {
        table.addEventListener('mouseover', (e) => {
            const target = e.target.closest('tr');
            if (target) {
                target.style.backgroundColor = '#eef';
            }
        });
        table.addEventListener('mouseout', (e) => {
            const target = e.target.closest('tr');
            if (target) {
                target.style.backgroundColor = '';
            }
        });
    }
});

// jQuery samples
$(document).ready(function() {
    // toggle visibility of paragraph when heading clicked
    $('h1').click(function() {
        $(this).next('p').toggle();
    });

    // change link color on hover
    $('a').hover(
        function() { $(this).css('color', 'red'); },
        function() { $(this).css('color', ''); }
    );

    // add row to table via button
    const addRowButton = $('<button id="addRow">Add row</button>');
    $('section#table').append(addRowButton);
    addRowButton.click(function() {
        $('table tbody').append('<tr><td>New Item</td><td>$0.00</td></tr>');
    });

    // fade toggle example
    $('#fadeBtn').click(function() {
        $('#fadeBox').fadeToggle(500);
    });

    // slide toggle example
    $('#slideBtn').click(function() {
        $('#slideBox').slideToggle(500);
    });

    // simple AJAX GET example
    $('#ajaxBtn').click(function() {
        $('#ajaxResult').text('Loading...');
        $.get('https://jsonplaceholder.typicode.com/todos/1', function(data) {
            $('#ajaxResult').text(JSON.stringify(data, null, 2));
        });
    });

    // animate example: move alert button horizontally
    $('#alertButton').click(function() {
        $(this).animate({left: '+=50px'}, 300);
    });

    // Chart.js examples
    const barCtx = document.getElementById('barChart').getContext('2d');
    const lineCtx = document.getElementById('lineChart').getContext('2d');

    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
            datasets: [{
                label: '# of Votes',
                data: [12, 19, 3, 5, 2, 3],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(255, 159, 64, 0.2)'
                ],
                borderColor: [
                    'rgba(255,99,132,1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: ['January', 'February', 'March', 'April', 'May', 'June'],
            datasets: [{
                label: 'Sales',
                data: [65, 59, 80, 81, 56, 55],
                fill: false,
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1
            }]
        }
    });
});