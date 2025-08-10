const getData = async () => {
    try {
        const response = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
        );

        return response.data;
    } catch (err) {
        console.log(err);
    }
};

const container = document.querySelector("#users-container");

const printOnScreen = async () => {
    const data = await getData();

    data.forEach((user) => {
        const nameElement = document.createElement("h2");
        nameElement.textContent = user.name;

        const emailElement = document.createElement("p");
        emailElement.textContent = user.email;

        const elementsDiv = document.createElement("div");
        elementsDiv.appendChild(nameElement);
        elementsDiv.appendChild(emailElement);

        container.appendChild(elementsDiv);
    });
};

printOnScreen();
