let courses = JSON.parse(localStorage.getItem("courses")) || [];

function updateUI() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    courses.forEach((c, i) => {
        let li = document.createElement("li");
        li.innerHTML = c + " <button onclick='removeCourse(" + i + ")'>Remove</button>";
        list.appendChild(li);
    });

    document.getElementById("count").innerText = courses.length;

    let progress = (courses.length / 4) * 100;
    document.getElementById("progress").value = progress;

    localStorage.setItem("courses", JSON.stringify(courses));
}

function enroll(course) {
    if (!courses.includes(course)) {
        courses.push(course);
        updateUI();
    } else {
        alert("Already Enrolled!");
    }
}

function removeCourse(index) {
    courses.splice(index, 1);
    updateUI();
}

function searchCourse() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.getElementsByClassName("course");

    for (let i = 0; i < cards.length; i++) {
        let name = cards[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

        if (name.includes(input)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

updateUI();