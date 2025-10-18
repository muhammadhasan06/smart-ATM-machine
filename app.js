
function smartAtm() {
    let amount = parseInt(document.getElementById("amount").value)
    let output = document.getElementById("output")
    output.innerHTML = "";

    let denominations = [10000, 5000, 1000, 500, 100, 50, 20, 10];
    let notesCounter = {};
    let totalCounter = 0;

    if (amount % 10 !==  0) {
        output.innerHTML= "❌ Ye amount available notes se nahi diya ja sakta.";
        return;
    }

    let reserved = amount > 1000 ? 200 : 0;
    let mainPart = amount - reserved

    for (let i = 0; i < denominations.length; i++) {
        let note = denominations[i];
        if (mainPart >= note) {
            let count = Math.floor(mainPart / note);
            notesCounter[note] = count;
            mainPart -= count * note;
            totalCounter += count;
        }
        else {
            notesCounter[note] = 0;
        }
    }

    for (let i = denominations.length - 1; i >= 0; i--) {
        let note = denominations[i]
        if (reserved >= note) {
            let count = Math.floor(reserved / note)
            notesCounter[note] += count
            reserved -= count * note
            totalCounter += count
        }
    }

    if (mainPart + reserved !== 0) {
        output.innerHTML = "❌ Ye amount available notes se nahi di ja sakti."
        return;
    }

         let result = "<h3>🧾 Note Details:</h3>";
    for (let note of denominations) {
        result += `${note}: ${notesCounter[note]}<br>`
    }
     result += `<strong>Total Notes:</strong> ${totalCounter}`;
      output.innerHTML = result;
}



