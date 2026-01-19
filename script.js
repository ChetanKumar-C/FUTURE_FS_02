// Load leads when page opens
window.onload = function () {
    loadLeads();
};

function addLead() {
    var nameInput = document.getElementById("name");
    var emailInput = document.getElementById("email");
    var statusInput = document.getElementById("status");

    var name = nameInput.value;
    var email = emailInput.value;
    var status = statusInput.value;

    if (name === "" || email === "") {
        alert("Please enter name and email");
        return;
    }

    var lead = {
        name: name,
        email: email,
        status: status
    };

    var leads = JSON.parse(localStorage.getItem("leads")) || [];
    leads.push(lead);
    localStorage.setItem("leads", JSON.stringify(leads));

    addLeadToTable(lead);

    nameInput.value = "";
    emailInput.value = "";
    statusInput.value = "New";
}

function loadLeads() {
    var leads = JSON.parse(localStorage.getItem("leads")) || [];
    for (var i = 0; i < leads.length; i++) {
        addLeadToTable(leads[i]);
    }
}

function addLeadToTable(lead) {
    var table = document.getElementById("leadsTable");
    var row = table.insertRow();

    row.insertCell(0).innerHTML = lead.name;
    row.insertCell(1).innerHTML = lead.email;
    row.insertCell(2).innerHTML = lead.status;

    var actionCell = row.insertCell(3);
    actionCell.innerHTML = '<button onclick="deleteLead(this)">Delete</button>';
}

function deleteLead(button) {
    var row = button.parentNode.parentNode;
    var email = row.cells[1].innerHTML;

    var leads = JSON.parse(localStorage.getItem("leads")) || [];
    leads = leads.filter(function (lead) {
        return lead.email !== email;
    });

    localStorage.setItem("leads", JSON.stringify(leads));
    row.remove();
}
