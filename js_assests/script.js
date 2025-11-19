document.addEventListener("DOMContentLoaded", () => {

    /* ===========================================
       LIGHTBOX (ENLARGES IMAGES WHEN CLICKED)
    ============================================ */
    const lightbox = document.createElement("div");
    lightbox.id = "lightbox";
    lightbox.style.position = "fixed";
    lightbox.style.top = "0";
    lightbox.style.left = "0";
    lightbox.style.width = "100%";
    lightbox.style.height = "100%";
    lightbox.style.background = "rgba(0,0,0,0.8)";
    lightbox.style.display = "none";
    lightbox.style.justifyContent = "center";
    lightbox.style.alignItems = "center";
    lightbox.style.zIndex = "1000";

    const img = document.createElement("img");
    img.style.maxWidth = "90%";
    img.style.maxHeight = "90%";
    img.style.border = "5px solid white";
    img.style.borderRadius = "10px";

    lightbox.appendChild(img);
    document.body.appendChild(lightbox);

    document.querySelectorAll(".gallery-img").forEach(picture => {
        picture.addEventListener("click", () => {
            img.src = picture.src;
            lightbox.style.display = "flex";
        });
    });

    lightbox.addEventListener("click", () => {
        lightbox.style.display = "none";
    });


    /* ===========================================
       SERVICES SECTION (OPTIONAL)
    ============================================ */
    const SERVICES = [
        { title: "Leak Detection", text: "Find and repair plumbing leaks." },
        { title: "Emergency Plumbing", text: "24/7 urgent plumbing repairs." },
        { title: "Pipe Installation", text: "New pipes & replacements." },
        { title: "Geyser Repair", text: "Fast water heater repair." }
    ];

    const grid = document.getElementById("servicesGrid");
    if (grid) {
        grid.innerHTML = SERVICES.map(s =>
            `<div class="service-card">
                <h3>${s.title}</h3>
                <p>${s.text}</p>
            </div>`
        ).join("");
    }


    /* ===========================================
       ENQUIRY FORM VALIDATION
    ============================================ */
    const enquiryForm = document.getElementById("enquiryForm");
    if (enquiryForm) {
        enquiryForm.addEventListener("submit", e => {
            e.preventDefault();

            const name = document.getElementById("eName").value.trim();
            const email = document.getElementById("eEmail").value.trim();
            const service = document.getElementById("eService").value.trim();
            const message = document.getElementById("eMessage").value.trim();
            const out = document.getElementById("enquiryResponse");

            let errors = [];

            if (name.length < 2) errors.push("Enter a valid full name.");
            if (!email.includes("@")) errors.push("Enter a valid email address.");
            if (service.length < 2) errors.push("Enter a service.");
            if (message.length < 10) errors.push("Message must be at least 10 characters.");

            if (errors.length > 0) {
                out.innerHTML = `<p style="color:red;"><b>Error(s):</b><br>${errors.join("<br>")}</p>`;
                return;
            }

            out.innerHTML =
                `<p style="color:green;"><b>Thank you!</b><br>
                Your enquiry was successfully submitted.<br>
                We will reply to <b>${email}</b> shortly.</p>`;

            enquiryForm.reset();
        });
    }


    /* ===========================================
       CONTACT FORM VALIDATION
    ============================================ */
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {

        contactForm.addEventListener("submit", e => {
            e.preventDefault();

            const name = document.getElementById("cName").value.trim();
            const email = document.getElementById("cEmail").value.trim();
            const type = document.getElementById("cType").value.trim();
            const msg = document.getElementById("cMessage").value.trim();
            const out = document.getElementById("contactResponse");

            let errors = [];

            if (name.length < 2) errors.push("Enter your full name.");
            if (!email.includes("@")) errors.push("Enter a valid email address.");
            if (msg.length < 10) errors.push("Message is too short.");

            if (errors.length > 0) {
                out.innerHTML = `<p style="color:red;"><b>Error(s):</b><br>${errors.join("<br>")}</p>`;
                return;
            }

            out.innerHTML =
                `<p style="color:green;"><b>Message Sent!</b><br>
                 Thank you ${name}. Your ${type} message has been received.</p>`;

            contactForm.reset();
        });
    }


    /* ===========================================
       INTERNSHIP FORM VALIDATION
    ============================================ */
    const internForm = document.getElementById("internForm");
    if (internForm) {

        internForm.addEventListener("submit", e => {
            e.preventDefault();

            const name = document.getElementById("iFullname").value.trim();
            const email = document.getElementById("iEmail").value.trim();
            const age = document.getElementById("iAge").value.trim();
            const msg = document.getElementById("iMessage").value.trim();
            const out = document.getElementById("internResponse");

            let errors = [];

            if (name.length < 2) errors.push("Enter your full name.");
            if (!email.includes("@")) errors.push("Invalid email.");
            if (age < 16 || age > 80) errors.push("Enter a valid age.");
            if (msg.length < 20) errors.push("Message must be at least 20 characters.");

            if (errors.length > 0) {
                out.innerHTML =
                    `<p style="color:red;"><b>Error(s):</b><br>${errors.join("<br>")}</p>`;
                return;
            }

            out.innerHTML =
                `<p style="color:green;"><b>Application Received!</b><br>
                 Thank you ${name}, we will contact you soon.</p>`;

            internForm.reset();
        });
    }

});
