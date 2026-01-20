function getAnimal() {
    let animal = document.getElementById("animal").value;

    let apiKey = "HVCoSi33yORYPyz241VbizGpP3sffegaJ6hnQ7fq";

    let url = `https://api.api-ninjas.com/v1/animals?name=${animal}`;

    fetch(url, {
        headers: {
            "X-Api-Key": apiKey
        }
    })
    .then(response => response.json())
    .then(data => {

        if (data.length === 0) {
            document.getElementById("result").innerHTML = "Animal not found!";
            return;
        }

        let a = data[0];

        let output = `
            <b>Name:</b> ${a.name} <br>
            <b>Scientific Name:</b> ${a.taxonomy.scientific_name} <br>
            <b>Habitat:</b> ${a.characteristics.habitat} <br>
            <b>Diet:</b> ${a.characteristics.diet} <br>
            <b>Lifespan:</b> ${a.characteristics.lifespan}
        `;

        document.getElementById("result").innerHTML = output;
    })
    .catch(error => {
        document.getElementById("result").innerHTML = "Error loading data!";
    });
}