// WELCOME MESSAGE

function showMessage()
{
    alert("Welcome to Mohanlal and Mammooty College Of Acting");
}


// SHOW COURSES

function showCourses()
{
    alert("Courses: B.Acting, B.Stage Acting, B.Classical Acting, Masters Acting");
}


// CHANGE HEADING COLOR

function changeHeading()
{
    document.querySelector("h1").style.color =
    "yellow";
}


// CHANGE IMAGE BORDER

function changeImage()
{
    document.querySelector("img").style.border =
    "8px solid red";
}


// SHOW DATE

function showDate()
{
    let current = new Date();

    document.getElementById("date").innerHTML =
    current;
}


// PROMPT FUNCTION

function studentName()
{
    let person;

    person = prompt("Enter Your Name");

    if(person == "")
    {
        alert("Please Enter Your Name");
    }

    else
    {
        document.getElementById("student").innerHTML =
        "Welcome " + person + " to MM College";
    }
}


// CONFIRM FUNCTION

function confirmAdmission()
{
    let answer;

    answer = confirm("Do you want admission in MM College?");

    if(answer == true)
    {
        document.getElementById("confirm").innerHTML =
        "Admission Confirmed";
    }

    else
    {
        document.getElementById("confirm").innerHTML =
        "Admission Cancelled";
    }
}


// PARSEINT FUNCTION

function totalStudents()
{
    let str = "500";

    let num = parseInt(str);

    document.getElementById("total").innerHTML =
    "Total Students: " + num;
}


// SETTIMEOUT FUNCTION

function delayedMessage()
{
    setTimeout(showDelay, 5000);
}

function showDelay()
{
    document.getElementById("delay").innerHTML =
    "New Admissions Started!";
}


// FORM SUBMISSION

function submitForm()
{
    alert("Form Submitted Successfully");
}