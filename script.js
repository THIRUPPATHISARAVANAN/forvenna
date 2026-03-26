document.addEventListener("DOMContentLoaded", function () {

    // ===== SMOOTH SCREEN SWITCH =====
    function showScreen(hideId, showId) {
        const hideEl = document.getElementById(hideId);
        const showEl = document.getElementById(showId);

        if (!hideEl || !showEl) return;

        hideEl.style.opacity = 0;
        setTimeout(() => {
            hideEl.style.display = "none";
            showEl.style.display = "block";
            // FIX: set opacity to 0 first, then transition in
            showEl.style.opacity = 0;
            showEl.style.transition = "opacity 0.4s ease";
            setTimeout(() => {
                showEl.style.opacity = 1;
            }, 50);
        }, 400);
    }

    // Show Next button after 2s
    setTimeout(() => {
        document.getElementById("nextBtn").style.display = "block";
    }, 2000);

    // HI → ROBOT
    document.getElementById("nextBtn").addEventListener("click", function () {
        showScreen("hiScreen", "robotScreen");
    });

    // ROBOT → LOGIN
    document.getElementById("verifyBtn").addEventListener("click", function () {
        showScreen("robotScreen", "loginScreen");
    });

    // ===== PASSWORD =====
    const correctPassword = "paithiyam";

    document.getElementById("unlockBtn").addEventListener("click", checkPassword);
    document.getElementById("password").addEventListener("keypress", function (e) {
        if (e.key === "Enter") checkPassword();
    });

    function checkPassword() {
        const userInput = document.getElementById("password").value.trim();

        if (userInput.toLowerCase() === correctPassword.toLowerCase()) {
            showScreen("loginScreen", "nothingScreen");
            startNothingSequence();
        } else {
            const errorEl = document.getElementById("error");
            errorEl.innerText = "Idiot! Wrong password 😢 Try again!";

            // FIX: CSS class-based shake animation (cleaner)
            const loginBox = document.getElementById("loginScreen");
            loginBox.classList.remove("shake");
            void loginBox.offsetWidth; // force reflow to restart animation
            loginBox.classList.add("shake");
            setTimeout(() => loginBox.classList.remove("shake"), 500);
        }
    }

    // ===== NOTHING SCREEN =====
    function startNothingSequence() {
        const text = document.getElementById("nothingText");

        setTimeout(() => {
            text.innerHTML = "Why u are still waiting? 😏";
        }, 5000);

        setTimeout(() => {
            showScreen("nothingScreen", "somethingScreen");
        }, 8000);
    }

    // ===== SOMETHING SCREEN =====
    document.getElementById("continueBtn").addEventListener("click", function () {
        showScreen("somethingScreen", "quizScreen");
        showQuestion();
    });

    // ===== QUIZ =====
    // TODO: Replace answers below with real ones only Venna would know about you!
    const quizQuestions = [
        { q: "What is my favorite color?", a: "pink" },
        { q: "What is my favorite food?", a: "pizza" },
        { q: "Where did we first meet?", a: "school" },
        { q: "What is my nickname?", a: "cutie" },
        { q: "What is my favorite song?", a: "love" }
    ];

    let currentQuestion = 0;
    let correctAnswers = 0;
    let totalAnswered = 0;

    function showQuestion() {
        if (currentQuestion >= quizQuestions.length) {
            goToMain();
            return;
        }

        document.getElementById("question").innerText = quizQuestions[currentQuestion].q;
        document.getElementById("answer").value = "";
        document.getElementById("quizMsg").innerText = "";
        document.getElementById("progress").innerText = `Correct: ${correctAnswers} / 3 needed`;
    }

    document.getElementById("submitAnswer").addEventListener("click", handleAnswer);
    document.getElementById("answer").addEventListener("keypress", function (e) {
        if (e.key === "Enter") handleAnswer();
    });

    function handleAnswer() {
        const userAns = document.getElementById("answer").value.trim().toLowerCase();
        const correctAns = quizQuestions[currentQuestion].a.toLowerCase();

        if (userAns.includes(correctAns)) {
            correctAnswers++;
            document.getElementById("quizMsg").innerText = "Correct! 🎉";
            document.getElementById("quizMsg").style.color = "#ffe066";
        } else {
            document.getElementById("quizMsg").innerText = "Wrong 😢";
            document.getElementById("quizMsg").style.color = "#ffaaaa";
        }

        totalAnswered++;
        currentQuestion++;

        if (correctAnswers >= 3) {
            setTimeout(goToMain, 1000);
            return;
        }

        if (totalAnswered >= quizQuestions.length) {
            document.getElementById("quizMsg").innerText = "Quiz over 😅 Moving on...";
            setTimeout(goToMain, 2000);
            return;
        }

        setTimeout(showQuestion, 900);
    }

    function goToMain() {
        showScreen("quizScreen", "mainContent");
    }

    // ===== SURPRISE — CAKE + CANDLES =====
    const surpriseText =
        "🎉 Happy Birthday Venna! 🎉\n\n" +
        "You are my favorite person in the whole world 💖✨\n" +
        "Make a wish and blow the candles! 🎂";

    document.getElementById("surpriseBtn").addEventListener("click", startSurprise);

    function startSurprise() {
        const btn = document.getElementById("surpriseBtn");
        btn.style.opacity = 0;
        btn.style.transform = "scale(0.8)";
        setTimeout(() => { btn.style.display = "none"; }, 600);

        confetti({ particleCount: 300, spread: 140, origin: { y: 0.6 } });

        // Typewriter into messageText
        const cakeSection = document.getElementById("cakeSection");
        cakeSection.style.display = "block";
        const msgEl = document.getElementById("messageText");
        msgEl.innerHTML = "";
        let i = 0;

        function typeWriter() {
            if (i < surpriseText.length) {
                msgEl.innerHTML += surpriseText.charAt(i);
                i++;
                setTimeout(typeWriter, 35);
            }
        }
        typeWriter();
    }

    // ===== BLOW CANDLES =====
    document.getElementById("blowBtn").addEventListener("click", function () {
        const flames = document.querySelectorAll(".flame");
        const smoke  = document.getElementById("smokeGroup");
        const blowMsg = document.getElementById("blowMsg");
        const lightsBtn = document.getElementById("lightsBtn");
        const blowBtn = document.getElementById("blowBtn");

        // Hide flames
        flames.forEach(f => { f.style.display = "none"; });

        // Show smoke briefly
        smoke.setAttribute("opacity", "1");
        smoke.querySelectorAll("ellipse").forEach(e => e.classList.add("smoke-anim"));

        setTimeout(() => { smoke.setAttribute("opacity", "0"); }, 1800);

        blowBtn.style.display = "none";
        blowMsg.innerHTML = "🎊 Wish made! Now light up the party! 🎊";
        lightsBtn.style.display = "inline-block";
        document.getElementById("cakeNextBtn").style.display = "inline-block";
    });

    // ===== PARTY LIGHTS =====
    let partyOn = false;
    document.getElementById("lightsBtn").addEventListener("click", function () {
        partyOn = !partyOn;
        const lightsBtn = document.getElementById("lightsBtn");

        if (partyOn) {
            document.body.classList.add("party-mode");
            lightsBtn.textContent = "🔴 Stop Party";

            // Add blinking bulbs row if not already there
            if (!document.getElementById("partyLightsRow")) {
                const row = document.createElement("div");
                row.id = "partyLightsRow";
                row.innerHTML =
                    `<span class="party-bulb">💡</span>` +
                    `<span class="party-bulb">🔴</span>` +
                    `<span class="party-bulb">🟡</span>` +
                    `<span class="party-bulb">🟢</span>` +
                    `<span class="party-bulb">🔵</span>` +
                    `<span class="party-bulb">🟣</span>`;
                document.getElementById("cakeButtons").after(row);
            }
            document.getElementById("partyLightsRow").style.display = "block";

            confetti({ particleCount: 200, spread: 160, origin: { y: 0.5 } });
        } else {
            document.body.classList.remove("party-mode");
            lightsBtn.textContent = "🎉 Party Lights!";
            if (document.getElementById("partyLightsRow")) {
                document.getElementById("partyLightsRow").style.display = "none";
            }
        }
    });

    // ===== CAKE NEXT → FAV FRIEND PAGE =====
    document.getElementById("cakeNextBtn").addEventListener("click", function () {
        document.body.classList.remove("party-mode");
        showFavFriendPage();
    });

    // ===== FAVORITE FRIEND PAGE =====
    function showFavFriendPage() {
        const favScreen = document.createElement("div");
        favScreen.id = "favFriendScreen";
        favScreen.className = "container";
        favScreen.innerHTML = `
            <h1>"I'm your favorite best friend right now, right?" 😏</h1>
            <div class="btn-group">
                <button id="yesBtn">Yes ✅</button>
            </div>
            <button id="noBtn">No ❌</button>
        `;
        document.body.appendChild(favScreen);

        favScreen.style.opacity = 0;
        favScreen.style.transition = "opacity 0.4s ease";

        const mainEl = document.getElementById("mainContent");
        mainEl.style.opacity = 0;
        setTimeout(() => {
            mainEl.style.display = "none";
            favScreen.style.display = "block";
            setTimeout(() => {
                favScreen.style.opacity = 1;

                // Set initial noBtn position using left/top after screen is visible
                const noBtn = document.getElementById("noBtn");
                const parentRect = favScreen.getBoundingClientRect();
                noBtn.style.left = (parentRect.width - noBtn.offsetWidth - 30) + "px";
                noBtn.style.top  = (parentRect.height - noBtn.offsetHeight - 30) + "px";
                noBtn.style.bottom = "auto";
                noBtn.style.right  = "auto";

            }, 50);
        }, 400);

        const noBtn = document.getElementById("noBtn");
        const yesBtn = document.getElementById("yesBtn");

        // ===== DODGE NO BUTTON — Mouse + Touch =====
        function moveNoBtnRandomly() {
            const parentRect = favScreen.getBoundingClientRect();
            const maxX = parentRect.width - noBtn.offsetWidth - 20;
            const maxY = parentRect.height - noBtn.offsetHeight - 20;

            const newX = Math.max(10, Math.random() * maxX);
            const newY = Math.max(10, Math.random() * maxY);

            noBtn.style.left = newX + "px";
            noBtn.style.top  = newY + "px";
        }

        // Mouse proximity dodge — increased range to 150px so it feels very reactive
        favScreen.addEventListener("mousemove", function (e) {
            const rect = noBtn.getBoundingClientRect();
            const offsetX = e.clientX - (rect.left + rect.width / 2);
            const offsetY = e.clientY - (rect.top + rect.height / 2);
            const distance = Math.sqrt(offsetX * offsetX + offsetY * offsetY);

            if (distance < 150) {
                moveNoBtnRandomly();
            }
        });

        // Touch support — dodge on touchmove too so it escapes on mobile swipes
        favScreen.addEventListener("touchmove", function (e) {
            const touch = e.touches[0];
            const rect = noBtn.getBoundingClientRect();
            const offsetX = touch.clientX - (rect.left + rect.width / 2);
            const offsetY = touch.clientY - (rect.top + rect.height / 2);
            const distance = Math.sqrt(offsetX * offsetX + offsetY * offsetY);
            if (distance < 150) moveNoBtnRandomly();
        }, { passive: true });

        noBtn.addEventListener("touchstart", function (e) {
            e.preventDefault();
            moveNoBtnRandomly();
        }, { passive: false });

        // Yes → video screen
        yesBtn.addEventListener("click", function () {
            favScreen.style.opacity = 0;
            setTimeout(() => {
                favScreen.style.display = "none";
                showVideoScreen();
            }, 400);
        });
    }

    // ===== VIDEO SCREEN =====
    function showVideoScreen() {
        const videoScreen = document.getElementById("videoScreen");
        videoScreen.style.display = "block";
        videoScreen.style.opacity = 0;
        videoScreen.style.transition = "opacity 0.4s ease";
        setTimeout(() => { videoScreen.style.opacity = 1; }, 50);

        const video = document.getElementById("birthdayVideo");
        const overlay = document.getElementById("playOverlay");

        // Click on overlay → play/pause toggle
        overlay.addEventListener("click", function () {
            if (video.paused) {
                video.play();
                overlay.classList.add("hidden");
            }
        });

        // Tap on video to pause and show overlay again
        video.addEventListener("click", function () {
            if (!video.paused) {
                video.pause();
                overlay.classList.remove("hidden");
            }
        });

        // When video ends, show overlay again
        video.addEventListener("ended", function () {
            overlay.classList.remove("hidden");
        });

        // Skip button → final greetings
        document.getElementById("skipVideoBtn").addEventListener("click", function () {
            video.pause();
            videoScreen.style.opacity = 0;
            setTimeout(() => {
                videoScreen.style.display = "none";
                const textPage = document.getElementById("textPageScreen");
                textPage.style.display = "block";
                textPage.style.opacity = 0;
                textPage.style.transition = "opacity 0.4s ease";
                setTimeout(() => {
                    textPage.style.opacity = 1;

                    // Add a Next button to greetings page to go to letter
                    if (!document.getElementById("greetingsNextBtn")) {
                        const btn = document.createElement("button");
                        btn.id = "greetingsNextBtn";
                        btn.textContent = "💌 Read My Letter";
                        btn.style.cssText = "width:auto; padding:12px 32px; margin-top:20px;";
                        btn.addEventListener("click", function () {
                            textPage.style.opacity = 0;
                            setTimeout(() => {
                                textPage.style.display = "none";
                                showLetterScreen();
                            }, 400);
                        });
                        textPage.appendChild(btn);
                    }
                }, 50);

                confetti({ particleCount: 200, spread: 120, origin: { y: 0.5 } });
            }, 400);
        });
    }

    // ===== LETTER SCREEN =====
    function showLetterScreen() {
        const letterScreen = document.getElementById("letterScreen");
        letterScreen.style.display = "block";
        letterScreen.style.opacity = 0;
        letterScreen.style.transition = "opacity 0.4s ease";
        setTimeout(() => { letterScreen.style.opacity = 1; }, 50);

        // Show open button after envelope flies in
        setTimeout(() => {
            document.getElementById("openLetterBtn").style.display = "inline-block";
        }, 1400);
    }

    // Open letter
    document.getElementById("openLetterBtn").addEventListener("click", function () {
        const envelope = document.getElementById("envelope");
        const openBtn  = document.getElementById("openLetterBtn");
        const paper    = document.getElementById("letterPaper");

        // Flap opens
        envelope.classList.add("open-flap");

        setTimeout(() => {
            // Envelope flies away
            envelope.classList.add("opened");
            openBtn.style.opacity = 0;

            setTimeout(() => {
                envelope.style.display = "none";
                openBtn.style.display  = "none";
                // Letter paper unfolds
                paper.style.display = "block";

                confetti({ particleCount: 120, spread: 100, origin: { y: 0.4 } });
            }, 400);
        }, 600);
    });

    // Close letter — fold back
    document.getElementById("closeLetter").addEventListener("click", function () {
        const paper    = document.getElementById("letterPaper");
        const envelope = document.getElementById("envelope");
        const openBtn  = document.getElementById("openLetterBtn");

        paper.style.opacity = 0;
        paper.style.transform = "translateY(20px)";
        paper.style.transition = "opacity 0.4s ease, transform 0.4s ease";

        setTimeout(() => {
            paper.style.display = "none";
            envelope.style.display = "block";
            envelope.classList.remove("opened", "open-flap");
            envelope.style.opacity = 1;
            envelope.style.transform = "scale(1)";
            openBtn.style.display  = "inline-block";
            openBtn.style.opacity  = "1";
            // Reset letter paper style for re-open
            paper.style.opacity   = "";
            paper.style.transform = "";
            paper.style.transition = "";
        }, 400);
    });

});
