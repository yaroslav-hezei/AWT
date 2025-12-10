// js/render.js
export const LS_KEY = "splitOpinions";

export function loadOpinions() {
    try {
        const raw = localStorage.getItem(LS_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function saveOpinions(list) {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
}


export function renderOne(opinion) {
    const container = document.getElementById("opinionsContainer");
    if (!container) return;

    const tmplElm = document.getElementById("template-opinions");
    if (!tmplElm) return;


    const view = {
        name: opinion.name,
        comment: opinion.comment,
        keyword: opinion.keyword || "",
        created: opinion.created,
        createdDate: new Date(opinion.created).toLocaleDateString("sk-SK", {
            year: "numeric",
            month: "short",
            day: "2-digit",
        }),
        ratingLabel: opinion.rating === "like" ? "Páči sa mi" : "Nepáči sa mi",
        newsletter: (opinion.preferences || []).includes("newsletter"),
        avatar:
            (opinion.preferences || []).includes("showAvatar") && opinion.imageUrl
                ? opinion.imageUrl
                : "",
    };

    const html = Mustache.render(tmplElm.innerHTML, view);

    const wrapper = document.createElement("div");
    wrapper.innerHTML = html;
    container.append(...wrapper.childNodes);
}


export function renderAll(list) {
    list.forEach(renderOne);
}
