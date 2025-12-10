import { loadOpinions, saveOpinions } from "./render.js";

export function initAddOpinion() {

    let opinions = loadOpinions();

    const form = document.getElementById("opnFrm");
    if (!form) {
        console.warn("Form #opnFrm not found.");
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const f = form.elements;

        const name = f.visitorName.value.trim();
        const email = f.visitorEmail.value.trim();
        const imageUrl = f.imageUrl.value.trim();
        const rating = f.rating.value || "";
        const keyword = f.keyword.value.trim();
        const comment = f.comment.value.trim();

        // checkboxy -> pole hodnot
        const preferences = [];
        if (f.preferences) {

            const elems = f.preferences.length ? f.preferences : [f.preferences];
            for (const el of elems) {
                if (el.checked) {
                    preferences.push(el.value);
                }
            }
        }


        if (!name) {
            alert("Zadajte prosím meno.");
            f.visitorName.focus();
            return;
        }
        if (!email) {
            alert("Zadajte prosím e-mail.");
            f.visitorEmail.focus();
            return;
        }
        if (!rating) {
            alert("Vyberte hodnotenie.");
            return;
        }
        if (!comment || comment.length < 10) {
            alert("Komentár musí mať aspoň 10 znakov.");
            f.comment.focus();
            return;
        }

        const newOpinion = {
            name,
            email,
            imageUrl,
            rating,
            preferences,
            keyword,
            comment,
            created: new Date().toISOString(),
        };

        opinions.push(newOpinion);
        saveOpinions(opinions);

        alert("Your opinion has been stored.");
        form.reset();


        window.location.hash = "#opinions";
    });
}
