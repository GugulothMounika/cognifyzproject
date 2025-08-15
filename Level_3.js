document.addEventListener("DOMContentLoaded", () => {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => {
            createTable(data); 
        })
        .catch(error => {
            console.error("Error fetching posts:", error);
        });
});

function createTable(users) {
    var table = document.createElement("table");


    var tr1 = document.createElement("tr");
    var headers = ["ID", "Username", "Email", "Address", "Phone", "Website", "Company"];
    
    headers.forEach(header => {
        var th = document.createElement("th");
        th.innerText = header;
        tr1.appendChild(th);
    });

    table.appendChild(tr1);


    table.style.width = "1300px";
    table.style.margin = "auto";
    table.style.borderCollapse = "collapse";
    table.cellPadding = "10";
    table.style.marginTop="20px";
    table.rules="all";
    table.frame="box";

    tr1.style.backgroundColor = "black";
    tr1.style.color = "white";

    
    for (let user of users) {
        var tr = document.createElement("tr");

        var td1 = document.createElement("td");
        td1.innerText = user.id;

        var td2 = document.createElement("td");
        td2.innerText = user.username;

        var td3 = document.createElement("td");
        td3.innerText = user.email;

        var td4 = document.createElement("td");
        td4.innerText = `${user.address.street}, ${user.address.city}`;

        var td5 = document.createElement("td");
        td5.innerText = user.phone;

        var td6 = document.createElement("td");
        td6.innerText = user.website;

        var td7 = document.createElement("td");
        td7.innerText = user.company.name;

        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tr.appendChild(td4);
        tr.appendChild(td5);
        tr.appendChild(td6);
        tr.appendChild(td7);

        table.appendChild(tr);
    }

    document.body.appendChild(table);
}



