// ======================================
// UPDATE NOMOR RUMAH SESUAI BLOK
// ======================================

function updateNomorRumah(){

    const block =
    document.getElementById("inputBlock").value;

    const nomorSelect =
    document.getElementById("inputNumber");

    nomorSelect.innerHTML =
    `<option value="">
        Pilih Nomor Rumah
    </option>`;

    let start = 1;
    let end = 10;

    if(block === "A"){
        start = 1;
        end = 10;
    }

    else if(block === "B"){
        start = 11;
        end = 20;
    }

    else if(block === "C"){
        start = 21;
        end = 30;
    }

    else if(block === "D"){
        start = 31;
        end = 40;
    }

    for(let i = start; i <= end; i++){

        nomorSelect.innerHTML +=
        `<option value="${i}">
            ${i}
        </option>`;
    }
}

// ======================================
// UPDATE CARD
// ======================================

function updateCard() {

    // INPUT
    const nameInput =
    document.getElementById("inputName").value;

    const idInput =
    document.getElementById("inputID").value;

    const blockInput =
    document.getElementById("inputBlock").value;

    const numberInput =
    document.getElementById("inputNumber").value;

    // VALIDASI
    if(
        nameInput === "" ||
        idInput === "" ||
        blockInput === "" ||
        numberInput === ""
    ){
        alert("Semua data wajib diisi!");
        return;
    }

    // DISPLAY
    const displayName =
    document.getElementById("displayName");

    const displayID =
    document.getElementById("displayID");

    const displayUnit =
    document.getElementById("displayUnit");

    const displayStatus =
    document.getElementById("displayStatus");

    const displayImage =
    document.getElementById("displayImage");

    const accessList =
    document.getElementById("accessList");

    // CARD
    const cardFront =
    document.getElementById("cardFront");

    // TITLE & ICON
    const titleColor =
    document.getElementById("titleColor");

    const iconColor =
    document.getElementById("iconColor");

    // UPDATE DATA
    displayName.innerText = nameInput;

    displayID.innerText = idInput;

    displayUnit.innerText =
    "Blok " + blockInput + "-" + numberInput;

    // AVATAR
    displayImage.src =
    `https://api.dicebear.com/7.x/avataaars/svg?seed=${nameInput}`;

    // RESET
    displayName.style.color = "white";
    displayUnit.style.color = "white";

    // =================================
    // BLOK A = BLACK CARD
    // =================================

    if(blockInput === "A"){

        displayStatus.innerText =
        "BLACK CARD";

        cardFront.style.background =
        "linear-gradient(135deg, #000000, #1e293b)";

        displayStatus.style.background =
        "#111827";

        displayStatus.style.color =
        "white";

        titleColor.style.color =
        "white";

        iconColor.style.color =
        "white";

        displayImage.style.borderColor =
        "white";

        // ACCESS BLACK CARD
        accessList.innerHTML = `
          <li>• Main Gate Access</li>
          <li>• Executive Club House</li>
          <li>• VIP Executive Lounge</li>
          <li>• Private Gym Access</li>
          <li>• Private Padel Court Access</li>
               
        `;
    }

    // =================================
    // BLOK B = PLATINUM
    // =================================

    else if(blockInput === "B"){

        displayStatus.innerText =
        "PLATINUM MEMBER";

        cardFront.style.background =
        "linear-gradient(135deg, #0f172a, #1d4ed8, #2563eb)";

        displayStatus.style.background =
        "#dbeafe";

        displayStatus.style.color =
        "#111827";

        titleColor.style.color =
        "#dbeafe";

        iconColor.style.color =
        "#dbeafe";

        displayImage.style.borderColor =
        "#dbeafe";

        // ACCESS PLATINUM
        accessList.innerHTML = `
            <li>• Main Gate Access</li>
            <li>• Swimming Pool</li>
            <li>• Club House</li>
            <li>• Executive Lounge</li>
            <li>• Gym Access</li>
            <li>• Padel Court Access</li>

        `;
    }

    // =================================
    // BLOK C = GOLD
    // =================================

    else if(blockInput === "C"){

        displayStatus.innerText =
        "GOLD MEMBER";

        cardFront.style.background =
        "linear-gradient(135deg, #111827, #f59e0b)";

        displayStatus.style.background =
        "#fbbf24";

        displayStatus.style.color =
        "#111827";

        titleColor.style.color =
        "#fbbf24";

        iconColor.style.color =
        "#fbbf24";

        displayImage.style.borderColor =
        "#fbbf24";

        // ACCESS GOLD
        accessList.innerHTML = `
            <li>• Main Gate Access</li>
            <li>• Swimming Pool</li>
            <li>• Club House</li>
            <li>• Gym Access</li>
            <li>• Padel Court Access</li>


        `;
    }

    // =================================
    // BLOK D = SILVER
    // =================================

    else if(blockInput === "D"){

        displayStatus.innerText =
        "SILVER MEMBER";

        cardFront.style.background =
        "linear-gradient(135deg, #475569, #cbd5e1)";

        displayStatus.style.background =
        "#e2e8f0";

        displayStatus.style.color =
        "#111827";

        titleColor.style.color =
        "#e2e8f0";

        iconColor.style.color =
        "#e2e8f0";

        displayImage.style.borderColor =
        "#e2e8f0";

        // ACCESS SILVER
        accessList.innerHTML = `
            <li>• Main Gate Access</li>
            <li>• Public Area Access</li>
            <li>• Resident Park Access</li>
            <li>• Community Hall Access</li>
        `;
    }

    // BUTTON EFFECT
    const button =
    document.querySelector("button");

    button.innerHTML =
    "Berhasil ✔";

    button.classList.remove("from-blue-600");

    button.classList.add("from-green-600");

    setTimeout(() => {

        button.innerHTML =
        "Generate ID Card";

        button.classList.remove("from-green-600");

        button.classList.add("from-blue-600");

    }, 1500);
}

// DEFAULT
window.onload = function(){

    const cardFront =
    document.getElementById("cardFront");

    cardFront.style.background =
    "linear-gradient(135deg, #000000, #1e293b)";
}