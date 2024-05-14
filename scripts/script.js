function showDate() {
    var date = new Date();
    var day = date.getDay();
    var days = date.getDate();
    var month = date.getMonth();
    var year = date.getFullYear();

    switch (day) {
        case 0:
            day = 'Sunday' + ' ' + days;
        break;
        case 1:
            day = 'Monday' + ' ' + days;
        break;
        case 2:
            day = 'Tuesday' + ' ' + days;
        break;
        case 3:
            day = 'Wednesday' + ' ' + days;
        break;
        case 4:
            day = 'Thursday' + ' ' + days;
        break;
        case 5:
            day = 'Friday' + ' ' + days;
        break;
        case 6:
            day = 'Saturday' + ' ' + days;
        break;
    }

    switch (month) {
        case 0:
            month = 'January';
        break;
        case 1:
            month = 'February';
        break;
        case 2:
            month = 'March';
        break;
        case 3:
            month = 'April';
        break;
        case 4:
            month = 'May';
        break;
        case 5:
            month = 'June';
        break;
        case 6:
            month = 'July';
        break;
        case 7:
            month = 'August';
        break;
        case 8:
            month = 'September';
        break;
        case 9:
            month = 'October';
        break;
        case 10:
            month = 'November';
        break;
        case 11:
            month = 'December';
        break;
    }

        var displayedDate = day + ' ' + month + ' ' + year;
        document.getElementById('datemodule').innerHTML = '<p>' + displayedDate + '</p>';

        }


window.onload = function() {
    showDate();
}

$(function() {
    $('#tabs').tabs();
});

$('#home').children('p').css('textAlign', 'justify');
$('#tabs ul li').children('a').css('fontWeight', 'bold');
$('#contact').children('h2').css('textAlign', 'center');
$('#about').children('h2').css('textAlign', 'center');
$('.tab-li').siblings('a').css('backgroundColor', 'lightgrey');
$('#home').children('.cta').css('textAlign', 'center');
$('#home').children('.cta').css('fontWeight', 'bold');
$('#home').children('.cta').css('fontSize', '1.5rem');

