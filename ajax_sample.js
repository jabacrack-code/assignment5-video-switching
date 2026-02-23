let number = 0;
let data = []; // Add variable to store data retrieved from ajax.json
const videoArea = document.getElementById("video");
const titleArea = document.getElementById("title");
const contentArea = document.getElementById("content");
const button = document.getElementById('btn');

function getData() {
    const request = new XMLHttpRequest();
    request.onreadystatechange = function () {
        if (request.readyState == 4) {
            if (request.status == 200) {
                data = request.response; // Store retrieved data
                updateDisplay(); // Update display after data is fetched
            }
        }
    }
    request.open("GET", "ajax.json");
    request.responseType = "json";
    request.send(null);
}

function updateDisplay() {
    titleArea.innerHTML = data[number].title;
    contentArea.innerHTML = data[number].content;
    videoArea.setAttribute("src", data[number].url);
    number == 2 ? number = 0 : number++;
}

function changeVideo() {
    button.addEventListener('click', e => {
        if (data.length === 0) {
            getData();
        } else {
            updateDisplay();
        }
    })
}

window.onload = changeVideo;
