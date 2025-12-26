document.addEventListener("DOMContentLoaded", () => {
    let selectedRating = 0;

    const params = new URLSearchParams(window.location.search);
    const orderId = params.get("order") || "";
    const phone = params.get("phone") || "";
    const ratingItems = document.querySelectorAll(".rating-item");
    const submitBtn = document.getElementById("submitBtn");
    const feedbackInput = document.getElementById("feedback");
    const thankYouMsg = document.getElementById("thankYou");
    const popup = document.getElementById("reviewPopup");

    // Rating click logic
    ratingItems.forEach(item => {
        item.addEventListener("click", () => {
            // Remove active class from all
            ratingItems.forEach(ri => ri.classList.remove("active"));

            // Add active class to clicked
            item.classList.add("active");
            selectedRating = Number(item.getAttribute("data-value"));

            // Simple CSS-triggered "pop" effect
            const emoji = item.querySelector(".emoji");
            emoji.style.transform = "scale(1.5)";
            setTimeout(() => {
                emoji.style.transform = "";
            }, 200);
        });
    });

    // Submit logic
    submitBtn.addEventListener("click", () => {
        const feedback = feedbackInput.value.trim();

        if (selectedRating === 0) {
            // Shake animation using CSS class
            popup.classList.add("shake");
            setTimeout(() => {
                popup.classList.remove("shake");
            }, 400);
            return;
        }

        console.log("Rating:", selectedRating);
        console.log("Feedback:", feedback);

        console.log("Order ID:", orderId);
        console.log("Phone:", phone);

        fetch("https://script.google.com/macros/s/AKfycbxHgpsfsPpO99Deg6iG7WkXHhWl4jnx4YKLJTZki7Jy57p58xJeqeI0VWxlQ2y52MOFxQ/exec", {
            method: "POST",
            mode: "no-cors",   // 🔥 THIS IS THE FIX
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                rating: selectedRating,
                feedback: feedback,
                orderId: orderId,
                phone: phone
            })
        })
            .then(data => {
                console.log("Saved:", data);
            })
            .catch(err => {
                console.error("Error:", err);
            });

        if (selectedRating >= 4) {
            setTimeout(() => {
                window.open(
                    "https://share.google/aOWVCRmf4VW4uVELt",
                    "_blank"
                );
            }, 1500);
        }


        // Transition to Thank You
        // 1. Hide the main content elements
        const contentElements = popup.querySelector(".popup-content").children;
        Array.from(contentElements).forEach(el => {
            if (el.id !== "thankYou") {
                el.style.transition = "all 0.4s ease";
                el.style.opacity = "0";
                el.style.transform = "translateY(-10px)";
            }
        });

        // 2. Show Thank You message
        setTimeout(() => {
            thankYouMsg.classList.remove("hidden");
            // Small delay to trigger the 'show' transition
            setTimeout(() => {
                thankYouMsg.classList.add("show");
            }, 50);
        }, 400);
    });
});
