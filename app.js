
let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        let value = e.target.innerHTML;

       if (value == '=') {
    try {
        let calcString = string
            .replace(/÷/g, '/')
            .replace(/×/g, '*')
            .replace(/(\d+\.?\d*)([+\-])(\d+\.?\d*)%/g, (_, a, op, b) => {
                let percent = (parseFloat(a) * parseFloat(b)) / 100;
                return parseFloat(a) + op + percent;
            })
            .replace(/(\d+\.?\d*)%/g, '($1/100)');

        string = eval(calcString).toString();
        input.value = string;
    } catch {
        input.value = "Error";
        string = "";
    }
}
        else if (value == 'C') {
            string = "";
            input.value = string;
        }
        else if (value == '⌫') {
            string = string.substring(0, string.length - 1);
            input.value = string;
        }
        else if (value == '+/-') {
            if (string !== "") {
                if (string.startsWith('-')) {
                    string = string.substring(1);
                } else {
                    string = '-' + string;
                }
                input.value = string;
            }
        }
        else {
            string += value;
            input.value = string;
        }
    })
});

