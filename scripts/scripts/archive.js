console.log('Loaded');

const button = document.getElementById("enter");
const input = document.getElementById("password");
const loginArea = document.getElementById("login-area");
const output = document.getElementById("output");

const command1 = 'U2FsdGVkX18/MIBbtyAlKIwelcU7gd5WKnVn68Ehz90='
const key1 = 'U2FsdGVkX1+bKr2aTI8ag5zGc2CwVKbb/DREdPCAIcw='
const command2 = 'U2FsdGVkX190Gr6v4Tod83zMqNlll+I1BpCKXcui7hM='
const key2 = 'U2FsdGVkX18TJWTylHd9UUzhk9wwihX8GbxNq/kt/bc='
const command3 = 'U2FsdGVkX1+D96XOJPaBFTLU2Uv4ErFUIOH3jggD0WA='
const key3 = 'U2FsdGVkX1/xUq65EDbO2s2uxa65BywFWrWU4owtk58='
const command4 = 'U2FsdGVkX1/w2ric0l23qZgaMfDNIhOOjccTReVQV5o='
const key4 = 'U2FsdGVkX1/zuO73ZWW/TSkYSThwGui7T3Tc71SzA/8='
const command5 = 'U2FsdGVkX19OgcvxTFKBDTKbdz9JVQu5V/uxisdvvB4='
const key5 = 'U2FsdGVkX19+RSHHQV9LdM5/Uru+eTvwxwZnszqikSU='
const command6 = 'U2FsdGVkX18aeppPwXYqnnN6zk/j5frD5WRJbjGlwig='
const key6 = 'U2FsdGVkX1/Mc2EaC3vO9XRT8WK/j44N0zv+acwApHc='

const archives = [
    { command: command1, key: key1 },
    { command: command2, key: key2 },
    { command: command3, key: key3 },
    { command: command4, key: key4 },
    { command: command5, key: key5 },
    { command: command6, key: key6 }
];

const boot = document.getElementById("boot");
const login = document.getElementById("login-area");


const bootLines = [
    "ARCHIVE TERMINAL v1.04",
    "",
    "INITIALISING SYSTEM...",
    "LOADING MEMORY BLOCKS...",
    "CHECKING ARCHIVE INDEX...",
    "VERIFYING CONNECTION...",
    "",
    "SYSTEM READY."
];


let line = 0;


function bootSequence() {

    if (line < bootLines.length) {

        boot.textContent += bootLines[line] + "\n";

        line++;

        setTimeout(bootSequence, 500);

    } else {

        setTimeout(() => {

            boot.style.display = "none";

            login.style.display = "block";

        }, 1000);

    }

}


bootSequence();

button.addEventListener("click", () => {

    const enteredPassword = input.value;

    let found = false;

    console.log(enteredPassword)

    for (const archive of archives) {

        try {
            const command = CryptoJS.AES.decrypt(
                archive.command,
                enteredPassword
            ).toString(CryptoJS.enc.Utf8);

            const key = CryptoJS.AES.decrypt(
                archive.key,
                enteredPassword
            ).toString(CryptoJS.enc.Utf8);

            if (command && key) {

                found = true;

                loginArea.style.display = "none";

                output.textContent =
                `[ ACCESS GRANTED ]

                COMMAND:
                > ${command}

                KEY:
                > ${key}`;

                break;
            }
        } catch(e) {continue;}
    }


    if (!found) {
        output.textContent = "ACCESS DENIED";
    }

});