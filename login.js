const formis = document.getElementById("myform");
const message = document.getElementById("message");

let userEmail = "";

formis.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const location = document.getElementById("location").value;
    const password = document.getElementById("password").value;

    if (!email || !password || !location) {
        message.innerHTML = "Please fill all fields";
        return;
    }

    const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password,
            location
        })
    });
        console.log(response)


    const result = await response.json();

    if (result) {

        userEmail = email;
        formis.remove();

        createOtpBox();

    } else {
        message.innerHTML = "Invalid login credentials";
    }
});

function createOtpBox() {

    const loginCard = document.querySelector(".login-card");

    const otpDiv = document.createElement("div");

    otpDiv.innerHTML = `
        <h3>Enter OTP</h3>

        <input 
            type="text" 
            id="otp" 
            placeholder="Enter OTP"
            style="width:100%; padding:10px; margin-top:10px;"
        />

        <button id="verifyOtpBtn"
            style="margin-top:15px; width:100%; padding:12px;
            background:#20c997; border:none; color:white;
            border-radius:25px; cursor:pointer;">
            Verify OTP
        </button>

        <p id="otpMessage" style="margin-top:10px;"></p>
    `;

    loginCard.appendChild(otpDiv);

    // VERIFY OTP EVENT
    document
        .getElementById("verifyOtpBtn")
        .addEventListener("click", verifyOtp);
}

async function verifyOtp() {

    const otp = document.getElementById("otp").value;
    const otpMessage = document.getElementById("otpMessage");

    const response = await fetch("http://localhost:8000/verify-otp", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: userEmail,
            otp: otp
        })
    });

    const result = await response.json();
    const data=await result;

    if (result) {
        otpMessage.innerHTML = `${data?.message}`;
        window.location.href="tenantdash.html";

    } else {
        otpMessage.innerHTML = "Invalid OTP";
    }
}