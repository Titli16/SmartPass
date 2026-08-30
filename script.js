const passwordInput =
    document.getElementById("passwordInput");

const togglePassword =
    document.getElementById("togglePassword");

const scoreValue =
    document.getElementById("scoreValue");

const strengthLevel =
    document.getElementById("strengthLevel");

const riskMessage =
    document.getElementById("riskMessage");

const lengthValue =
    document.getElementById("lengthValue");

const uppercaseValue =
    document.getElementById("uppercaseValue");

const lowercaseValue =
    document.getElementById("lowercaseValue");

const numberValue =
    document.getElementById("numberValue");

const specialValue =
    document.getElementById("specialValue");

const lengthMessage =
    document.getElementById("lengthMessage");

const complexityMessage =
    document.getElementById("complexityMessage");

const uniquenessMessage =
    document.getElementById("uniquenessMessage");

const patternMessage =
    document.getElementById("patternMessage");

const lengthStatus =
    document.getElementById("lengthStatus");

const complexityStatus =
    document.getElementById("complexityStatus");

const uniquenessStatus =
    document.getElementById("uniquenessStatus");

const patternStatus =
    document.getElementById("patternStatus");

const recommendationList =
    document.getElementById("recommendationList");

const analysisStatus =
    document.getElementById("analysisStatus");

const generateButton =
    document.getElementById("generatePassword");

const generatedPassword =
    document.getElementById("generatedPassword");

const entropyValue =
    document.getElementById("entropyValue");

const entropyProgress =
    document.getElementById("entropyProgress");

const entropyMessage =
    document.getElementById("entropyMessage");

const reportButton =
    document.getElementById("reportButton");

const reportOutput =
    document.getElementById("reportOutput");

const reportStatus =
    document.getElementById("reportStatus");

const checkReuseButton =
    document.getElementById("checkReuseButton");

const savePasswordButton =
    document.getElementById("savePasswordButton");

const historyStatus =
    document.getElementById("historyStatus");


const commonPasswords = [
    "password",
    "123456",
    "12345678",
    "123456789",
    "qwerty",
    "qwerty123",
    "admin",
    "welcome",
    "letmein",
    "password123",
    "abc123"
];


togglePassword.addEventListener(
    "click",
    function () {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            togglePassword.textContent = "Hide";

        } else {

            passwordInput.type = "password";
            togglePassword.textContent = "Show";

        }

    }
);


passwordInput.addEventListener(
    "input",
    analyzePassword
);


function analyzePassword() {

    const password =
        passwordInput.value;

    if (password.length === 0) {

        resetAnalyzer();
        return;

    }

    analysisStatus.textContent =
        "ANALYZING";


    const hasLowercase =
        /[a-z]/.test(password);

    const hasUppercase =
        /[A-Z]/.test(password);

    const hasNumber =
        /[0-9]/.test(password);

    const hasSpecial =
        /[^A-Za-z0-9]/.test(password);


    const uniqueCharacters =
        new Set(password).size;


    const repeatedCharacters =
        detectRepetition(password);


    const predictablePattern =
        detectPattern(password);


    const isCommon =
        commonPasswords.includes(
            password.toLowerCase()
        );


    updateEntropy(password);


    let score = 0;


    if (password.length >= 8) {
        score += 15;
    }

    if (password.length >= 12) {
        score += 15;
    }

    if (password.length >= 16) {
        score += 10;
    }

    if (hasLowercase) {
        score += 10;
    }

    if (hasUppercase) {
        score += 10;
    }

    if (hasNumber) {
        score += 10;
    }

    if (hasSpecial) {
        score += 10;
    }

    if (uniqueCharacters >= 6) {
        score += 5;
    }

    if (uniqueCharacters >= 10) {
        score += 5;
    }

    if (repeatedCharacters) {
        score -= 10;
    }

    if (predictablePattern) {
        score -= 15;
    }

    if (isCommon) {
        score -= 30;
    }


    score =
        Math.max(
            0,
            Math.min(100, score)
        );


    lengthValue.textContent =
        password.length;

    uppercaseValue.textContent =
        hasUppercase ? "YES" : "NO";

    lowercaseValue.textContent =
        hasLowercase ? "YES" : "NO";

    numberValue.textContent =
        hasNumber ? "YES" : "NO";

    specialValue.textContent =
        hasSpecial ? "YES" : "NO";


    scoreValue.textContent =
        score;


    if (score < 30) {

        strengthLevel.textContent =
            "Very Weak";

        riskMessage.textContent =
            "This password has a high guessing risk.";

    } else if (score < 50) {

        strengthLevel.textContent =
            "Weak";

        riskMessage.textContent =
            "This password needs improvement.";

    } else if (score < 70) {

        strengthLevel.textContent =
            "Moderate";

        riskMessage.textContent =
            "Some security improvements are recommended.";

    } else if (score < 85) {

        strengthLevel.textContent =
            "Strong";

        riskMessage.textContent =
            "Good password characteristics detected.";

    } else {

        strengthLevel.textContent =
            "Very Strong";

        riskMessage.textContent =
            "Excellent password characteristics detected.";

    }


    if (password.length >= 12) {

        lengthMessage.textContent =
            "Good length detected.";

        lengthStatus.textContent =
            "GOOD";

    } else if (password.length >= 8) {

        lengthMessage.textContent =
            "Acceptable, but a longer password is better.";

        lengthStatus.textContent =
            "OK";

    } else {

        lengthMessage.textContent =
            "Password is too short.";

        lengthStatus.textContent =
            "RISK";

    }


    const complexityCount =
        Number(hasLowercase) +
        Number(hasUppercase) +
        Number(hasNumber) +
        Number(hasSpecial);


    if (complexityCount === 4) {

        complexityMessage.textContent =
            "All major character types are present.";

        complexityStatus.textContent =
            "GOOD";

    } else {

        complexityMessage.textContent =
            "Some character types are missing.";

        complexityStatus.textContent =
            "IMPROVE";

    }


    if (isCommon) {

        uniquenessMessage.textContent =
            "This password appears in the common-password list.";

        uniquenessStatus.textContent =
            "HIGH RISK";

    } else if (repeatedCharacters) {

        uniquenessMessage.textContent =
            "Repeated characters reduce uniqueness.";

        uniquenessStatus.textContent =
            "RISK";

    } else {

        uniquenessMessage.textContent =
            "No major repetition problem detected.";

        uniquenessStatus.textContent =
            "GOOD";

    }


    if (predictablePattern) {

        patternMessage.textContent =
            "A predictable sequence or pattern was detected.";

        patternStatus.textContent =
            "RISK";

    } else {

        patternMessage.textContent =
            "No obvious predictable sequence detected.";

        patternStatus.textContent =
            "GOOD";

    }


    generateRecommendations(
        password,
        hasLowercase,
        hasUppercase,
        hasNumber,
        hasSpecial,
        repeatedCharacters,
        predictablePattern,
        isCommon
    );


    analysisStatus.textContent =
        "COMPLETE";
}


function detectRepetition(password) {

    if (password.length < 4) {
        return false;
    }


    if (/(.)\1\1/.test(password)) {
        return true;
    }


    const frequency = {};


    for (const character of password) {

        frequency[character] =
            (frequency[character] || 0) + 1;

    }


    const highestFrequency =
        Math.max(
            ...Object.values(frequency)
        );


    return (
        highestFrequency /
        password.length
    ) >= 0.5;
}


function detectPattern(password) {

    const lower =
        password.toLowerCase();


    const patterns = [
        "1234",
        "2345",
        "3456",
        "4567",
        "5678",
        "6789",
        "abcd",
        "bcde",
        "cdef",
        "qwerty",
        "asdf"
    ];


    for (const pattern of patterns) {

        if (lower.includes(pattern)) {
            return true;
        }

    }


    if (/^(.)\1+$/.test(password)) {
        return true;
    }


    return false;
}


function generateRecommendations(
    password,
    hasLowercase,
    hasUppercase,
    hasNumber,
    hasSpecial,
    repeatedCharacters,
    predictablePattern,
    isCommon
) {

    const suggestions = [];


    if (password.length < 12) {

        suggestions.push(
            "Increase the password length to 12 or more characters."
        );

    }


    if (!hasUppercase) {

        suggestions.push(
            "Add uppercase letters to increase character diversity."
        );

    }


    if (!hasLowercase) {

        suggestions.push(
            "Include lowercase letters."
        );

    }


    if (!hasNumber) {

        suggestions.push(
            "Add numbers in a non-predictable position."
        );

    }


    if (!hasSpecial) {

        suggestions.push(
            "Add special characters such as @, #, %, or !."
        );

    }


    if (repeatedCharacters) {

        suggestions.push(
            "Reduce repeated characters to improve uniqueness."
        );

    }


    if (predictablePattern) {

        suggestions.push(
            "Avoid simple sequences such as 1234 or ABCD."
        );

    }


    if (isCommon) {

        suggestions.push(
            "Avoid commonly used passwords."
        );

    }


    if (suggestions.length === 0) {

        suggestions.push(
            "No major weakness detected. Keep this password unique for one account only."
        );

    }


    recommendationList.innerHTML = "";


    suggestions.forEach(
        function (suggestion) {

            const item =
                document.createElement("div");


            item.className =
                "recommendation";


            item.innerHTML = `
                <span class="recommendation-icon">→</span>
                <p>${suggestion}</p>
            `;


            recommendationList.appendChild(item);

        }
    );
}


function resetAnalyzer() {

    scoreValue.textContent =
        "0";


    strengthLevel.textContent =
        "Waiting for password";


    riskMessage.textContent =
        "Enter a password to start the security analysis.";


    lengthValue.textContent =
        "0";


    uppercaseValue.textContent =
        "—";

    lowercaseValue.textContent =
        "—";

    numberValue.textContent =
        "—";

    specialValue.textContent =
        "—";


    lengthMessage.textContent =
        "Waiting for password input.";


    complexityMessage.textContent =
        "Character variety will be checked.";


    uniquenessMessage.textContent =
        "Repetition and common patterns will be checked.";


    patternMessage.textContent =
        "Simple sequences will be detected.";


    lengthStatus.textContent =
        "—";

    complexityStatus.textContent =
        "—";

    uniquenessStatus.textContent =
        "—";

    patternStatus.textContent =
        "—";


    entropyValue.textContent =
        "0";


    entropyProgress.style.width =
        "0%";


    entropyMessage.textContent =
        "Enter a password to estimate its entropy.";


    recommendationList.innerHTML = `
        <div class="recommendation">
            <span class="recommendation-icon">→</span>
            <p>
                Enter a password to receive personalized
                security recommendations.
            </p>
        </div>
    `;


    analysisStatus.textContent =
        "READY";


    reportStatus.textContent =
        "READY";


    reportOutput.textContent =
        "Enter a password and generate a report.";


    historyStatus.textContent =
        "Enter a password to check reuse status.";
}


generateButton.addEventListener(
    "click",
    generateStrongPassword
);


function generateStrongPassword() {

    const lowercase =
        "abcdefghijkmnopqrstuvwxyz";

    const uppercase =
        "ABCDEFGHJKLMNPQRSTUVWXYZ";

    const numbers =
        "23456789";

    const symbols =
        "@#$%&*!";


    const allCharacters =
        lowercase +
        uppercase +
        numbers +
        symbols;


    let password = "";


    password +=
        getRandomCharacter(lowercase);


    password +=
        getRandomCharacter(uppercase);


    password +=
        getRandomCharacter(numbers);


    password +=
        getRandomCharacter(symbols);


    for (
        let i = password.length;
        i < 16;
        i++
    ) {

        password +=
            getRandomCharacter(
                allCharacters
            );

    }


    password =
        shufflePassword(password);


    generatedPassword.textContent =
        password;
}


function getRandomCharacter(characters) {

    const randomIndex =
        Math.floor(
            Math.random() *
            characters.length
        );


    return characters[randomIndex];
}


function shufflePassword(password) {

    const characters =
        password.split("");


    for (
        let i = characters.length - 1;
        i > 0;
        i--
    ) {

        const randomIndex =
            Math.floor(
                Math.random() *
                (i + 1)
            );


        [
            characters[i],
            characters[randomIndex]
        ] = [
            characters[randomIndex],
            characters[i]
        ];

    }


    return characters.join("");
}


function calculateEntropy(password) {

    let poolSize = 0;


    if (/[a-z]/.test(password)) {
        poolSize += 26;
    }


    if (/[A-Z]/.test(password)) {
        poolSize += 26;
    }


    if (/[0-9]/.test(password)) {
        poolSize += 10;
    }


    if (/[^A-Za-z0-9]/.test(password)) {
        poolSize += 32;
    }


    if (poolSize === 0) {
        return 0;
    }


    return Math.round(
        password.length *
        Math.log2(poolSize)
    );
}


function updateEntropy(password) {

    const entropy =
        calculateEntropy(password);


    entropyValue.textContent =
        entropy;


    const progress =
        Math.min(
            100,
            Math.round(
                (entropy / 100) * 100
            )
        );


    entropyProgress.style.width =
        progress + "%";


    if (entropy < 40) {

        entropyMessage.textContent =
            "Low estimated entropy. The password may be easier to guess.";

    } else if (entropy < 60) {

        entropyMessage.textContent =
            "Moderate estimated entropy. Consider increasing length and variety.";

    } else if (entropy < 80) {

        entropyMessage.textContent =
            "Good estimated entropy.";

    } else {

        entropyMessage.textContent =
            "High estimated entropy based on character space and length.";

    }
}


reportButton.addEventListener(
    "click",
    generateSecurityReport
);


function generateSecurityReport() {

    const password =
        passwordInput.value;


    if (password.length === 0) {

        reportOutput.textContent =
            "Please enter a password before generating the report.";

        reportStatus.textContent =
            "WAITING";

        return;
    }


    const score =
        Number(scoreValue.textContent);


    const entropy =
        Number(entropyValue.textContent);


    const strength =
        strengthLevel.textContent;


    const length =
        password.length;


    const uppercase =
        /[A-Z]/.test(password);


    const lowercase =
        /[a-z]/.test(password);


    const number =
        /[0-9]/.test(password);


    const special =
        /[^A-Za-z0-9]/.test(password);


    const unique =
        new Set(password).size;


    const report = `
        <strong>Security Score:</strong> ${score}/100<br>
        <strong>Strength Level:</strong> ${strength}<br>
        <strong>Estimated Entropy:</strong> ${entropy} bits<br>
        <strong>Password Length:</strong> ${length} characters<br>
        <strong>Unique Characters:</strong> ${unique}<br>
        <strong>Uppercase:</strong> ${uppercase ? "Present" : "Missing"}<br>
        <strong>Lowercase:</strong> ${lowercase ? "Present" : "Missing"}<br>
        <strong>Numbers:</strong> ${number ? "Present" : "Missing"}<br>
        <strong>Special Characters:</strong> ${special ? "Present" : "Missing"}
    `;


    reportOutput.innerHTML =
        report;


    reportStatus.textContent =
        "GENERATED";
}


async function createPasswordHash(password) {

    const encoder =
        new TextEncoder();


    const data =
        encoder.encode(password);


    const hashBuffer =
        await crypto.subtle.digest(
            "SHA-256",
            data
        );


    const hashArray =
        Array.from(
            new Uint8Array(hashBuffer)
        );


    return hashArray
        .map(
            byte =>
                byte
                    .toString(16)
                    .padStart(2, "0")
        )
        .join("");
}


function getPasswordHistory() {

    const stored =
        localStorage.getItem(
            "smartpass_password_history"
        );


    if (!stored) {
        return [];
    }


    try {

        return JSON.parse(stored);

    } catch (error) {

        return [];

    }
}


checkReuseButton.addEventListener(
    "click",
    checkPasswordReuse
);


savePasswordButton.addEventListener(
    "click",
    savePasswordHash
);


async function checkPasswordReuse() {

    const password =
        passwordInput.value;


    if (!password) {

        historyStatus.textContent =
            "Please enter a password first.";

        return;
    }


    const hash =
        await createPasswordHash(password);


    const history =
        getPasswordHistory();


    if (history.includes(hash)) {

        historyStatus.textContent =
            "REUSED: This password matches a previously saved password hash.";

    } else {

        historyStatus.textContent =
            "NOT REUSED: No matching password hash was found.";

    }
}


async function savePasswordHash() {

    const password =
        passwordInput.value;


    if (!password) {

        historyStatus.textContent =
            "Please enter a password first.";

        return;
    }


    const hash =
        await createPasswordHash(password);


    const history =
        getPasswordHistory();


    if (history.includes(hash)) {

        historyStatus.textContent =
            "This password hash is already stored.";

        return;
    }


    history.push(hash);


    localStorage.setItem(
        "smartpass_password_history",
        JSON.stringify(history)
    );


    historyStatus.textContent =
        "Password hash saved successfully. The original password was not stored.";
}