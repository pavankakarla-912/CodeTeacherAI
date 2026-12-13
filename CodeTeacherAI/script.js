
const codeInput = document.getElementById("code");
const output = document.getElementById("output");
const explainBtn = document.getElementById("explainBtn");
const speakBtn = document.getElementById("speakBtn");
const stopBtn = document.getElementById("stopBtn");

let explanationText = "";

function explainLine(line, language) {
    const code = line.trim();

    if (code === "") return "";

    if (language === "te") {
        if (code.includes("class "))
            return "Idi oka class declaration. Java program structure lo class important.";

        if (code.includes("public static void main"))
            return "Idi main method. Java program execution ikkadi nunchi start avutundi.";

        if (code.includes("int "))
            return "Int anedi integer numbers store cheyyadaniki use chestham.";

        if (code.includes("String "))
            return "String anedi text store cheyyadaniki use chestham.";

        if (code.includes("if"))
            return "If condition. Condition true aithe lopala unna code execute avutundi.";

        if (code.includes("else"))
            return "Else ante if condition false ayinappudu execute ayye block.";

        if (code.includes("for (") || code.includes("for("))
            return "Idi for loop. Oka pani ni repeated ga execute cheyyadaniki use chestham.";

        if (code.includes("while"))
            return "Idi while loop. Condition true unnanta varaku repeat avutundi.";

        if (code.includes("return"))
            return "Return statement method nunchi result ni return chestundi.";

        if (code.includes("System.out.println"))
            return "Idi console lo output print cheyyadaniki use chestundi.";

        if (code.includes("%"))
            return "Percentage operator kaadu, modulo operator. Division tarvatha remainder istundi.";

        if (code.includes("/"))
            return "Division operator. Rendu values ni divide chestundi.";

        if (code.includes("}"))
            return "Curly bracket block ni close chestundi.";

        if (code.includes("{"))
            return "Curly bracket oka code block ni start chestundi.";

        return "Ee line Java program lo oka statement leda instruction. Daani meaning context batti depend avutundi.";
    }

    if (code.includes("class "))
        return "This declares a Java class.";

    if (code.includes("main"))
        return "This is the main method where Java program execution starts.";

    if (code.includes("int "))
        return "This declares an integer variable.";

    if (code.includes("if"))
        return "This checks a condition.";

    if (code.includes("else"))
        return "This block executes when the if condition is false.";

    if (code.includes("for"))
        return "This is a for loop used for repetition.";

    if (code.includes("while"))
        return "This is a while loop.";

    if (code.includes("return"))
        return "This returns a value from the method.";

    return "This is a Java statement. Its meaning depends on the surrounding code.";
}

explainBtn.addEventListener("click", function () {
    const code = codeInput.value;
    const language = document.getElementById("voiceLanguage").value;

    if (code.trim() === "") {
        output.textContent = "Please paste your code first!";
        return;
    }

    const lines = code.split("\n");
    explanationText = "";

    output.innerHTML = "";

    lines.forEach(function (line, index) {
        const explanation = explainLine(line, language);

        if (explanation !== "") {
            explanationText += "Line " + (index + 1) + ". " + explanation + " ";
            
            const item = document.createElement("p");
            item.textContent = "Line " + (index + 1) + ": " + line + "\n" + explanation;
            item.style.marginBottom = "18px";
            output.appendChild(item);
        }
    });

    if (explanationText === "") {
        output.textContent = "No code found.";
    }
});

speakBtn.addEventListener("click", function () {
    if (!explanationText) {
        alert("First click Explain My Code!");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(explanationText);
    const language = document.getElementById("voiceLanguage").value;

    speech.lang = language === "te" ? "te-IN" : "en-US";
    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);
});

stopBtn.addEventListener("click", function () {
    window.speechSynthesis.cancel();
});
