const container = document.getElementById("container");

for(let i = 0; i < data.results.length; i++){

    const person = data.results[i];

    const card = document.createElement("div");
    card.className = "card";

    const name = document.createElement("div");
    name.className = "name";
    name.innerHTML = person.name.first;

    const age = document.createElement("div");
    age.className = "box";
    age.innerHTML = "Age: " + person.dob.age;

    const height = document.createElement("div");
    height.className = "box";
    height.innerHTML = "Height: " + (150 + Math.floor(Math.random() * 40)) + " cm";

    const place = document.createElement("div");
    place.className = "box";
    place.innerHTML = "place: " + person.nat;

    card.appendChild(name);
    card.appendChild(age);
    card.appendChild(height);
    card.appendChild(place);

    container.appendChild(card);
}