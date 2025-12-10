//an array, defining the routes
import { loadOpinions, renderAll } from "./render.js";
import { initAddOpinion } from "./addOpinion.js";


export default [

    {
        hash: "welcome",
        target: "router-view",
        getTemplate: (targetElm) =>
            document.getElementById(targetElm).innerHTML =
                document.getElementById("template-welcome").innerHTML
    },

    {
        hash: "addOpinion",
        target: "router-view",
        getTemplate: (targetElm) => {
            document.getElementById(targetElm).innerHTML =
                document.getElementById("template-add-opinion").innerHTML;
            initAddOpinion();
        }
    },

    {
        hash: "opinions",
        target: "router-view",
        getTemplate: (targetElm) => {
            createHtml4opinions(targetElm);
        }
    },

    {
        hash: "articles",
        target: "router-view",
        getTemplate: createHtml4Main
    },

    {
        hash: "about",
        target: "router-view",
        getTemplate: (targetElm) =>
            document.getElementById(targetElm).innerHTML =
                document.getElementById("template-about").innerHTML
    }

];




function createHtml4Main(targetElm, offsetStr, _unused) {
    const target = document.getElementById(targetElm);
    if (!target) return;

    const max = 20; // koľko článkov na stránku

    let offset = parseInt(offsetStr, 10);
    if (isNaN(offset) || offset < 0) {
        offset = 0; // default pri prvom otvorení #articles
    }

    const xhr = new XMLHttpRequest();
    const url = `https://wt.kpi.fei.tuke.sk/api/article?max=${max}&offset=${offset}`;

    xhr.open("GET", url, true);

    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);

            const totalCount = data.meta.totalCount;
            const currPage = Math.floor(offset / max) + 1;
            const pageCount = Math.ceil(totalCount / max);

            const view = {
                articles: data.articles,
                currPage,
                pageCount
            };


            if (offset > 0) {
                const prevOffset = Math.max(0, offset - max);
                view.prevLink = `#articles/${prevOffset}/${pageCount}`;
            }

            if (offset + max < totalCount) {
                const nextOffset = offset + max;
                view.nextLink = `#articles/${nextOffset}/${pageCount}`;
            }

            const tmpl = document.getElementById("template-articles").innerHTML;
            target.innerHTML = Mustache.render(tmpl, view);
        } else {
            const tmplErr = document.getElementById("template-articles-error").innerHTML;
            target.innerHTML = Mustache.render(tmplErr, {
                status: xhr.status,
                statusText: xhr.statusText
            });
        }
    };

    xhr.onerror = function () {
        const tmplErr = document.getElementById("template-articles-error").innerHTML;
        target.innerHTML = Mustache.render(tmplErr, {
            status: "network",
            statusText: "Chyba spojenia so serverom."
        });
    };

    xhr.send();
}



function createHtml4opinions(targetElmId) {
    const targetElm = document.getElementById(targetElmId);
    if (!targetElm) return;


    targetElm.innerHTML = `
        <section class="reviews">
            <h2>Vaše názory</h2>
            <div id="opinionsContainer"></div>
        </section>
    `;


    const opinions = loadOpinions();
    renderAll(opinions);
}
