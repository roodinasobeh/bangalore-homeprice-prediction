
window.onload = function () {
    loadLocations();
};
function loadLocations() {

    fetch("http://127.0.0.1:5000/get_location_names")
        .then(response => response.json())
        .then(data => {

            let location = document.getElementById("location");

            location.innerHTML = "";

            for (let i = 0; i < data.locations.length; i++) {

                let option = document.createElement("option");

                option.value = data.locations[i];
                option.text = data.locations[i];

                location.appendChild(option);
            }

        });
}

function estimatePrice() {

    let area = document.getElementById("area").value;
    let bhk = document.getElementById("bhk").value;
    let bath = document.getElementById("bath").value;
    let location = document.getElementById("location").value;

    if (area === "") {
        alert("Please enter the property area.");
        return;
    }

    let formData = new FormData();

    formData.append("total_sqft", area);
    formData.append("bhk", bhk);
    formData.append("bath", bath);
    formData.append("location", location);

    fetch("http://127.0.0.1:5000/predict_home_price", {

        method: "POST",
        body: formData

    })
    .then(response => response.json())
    .then(data => {

        document.getElementById("result").innerHTML =
            "Estimated Price : " +
            data.estimated_price +
            " Lakh";

    })
    .catch(error => {

        alert("Error connecting to Flask Server.");

    });

}