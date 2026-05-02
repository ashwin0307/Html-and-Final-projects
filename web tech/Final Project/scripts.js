try {
    let a = "Hello";
    console.log(a);
    console.log("Anu");
} catch (error) {
    console.error("Error Name: " + error.name);
    console.error("Error Message: " + error.message);
}
console.log("This code will working correctly");

async function load() {
    const url = "https://madhualapaka.github.io/JSON-file-for-JS-Final-Project/blog.json";
    const row = document.getElementById("card-row");          // ❌ removed [0]
    const model = document.getElementById("model");
    const closeBtn = document.getElementById("close-btn");
    const filter = document.getElementById("category-filter");
    const loadMoreBtn = document.getElementById("load-more");

    try {
        const response = await fetch(url);
        const data = await response.json();
        const allBlogs = data.blogs || [];                     // ❌ was data.blog
        const category = data.meta.categories || [];           // ❌ was data.meta.category

        let currentIndex = 0;
        const limit = 8;
        let currentData = allBlogs;                            // ❌ was broken assignment

        // Add ALL option first
        let allOpt = document.createElement("option");        // ❌ was getElement
        allOpt.value = "ALL";
        allOpt.innerText = "ALL";
        filter.appendChild(allOpt);

        category.forEach(cat => {
            let opt = document.createElement("option");       // ❌ was getElement
            opt.value = cat;
            opt.innerText = cat;
            filter.appendChild(opt);
        });

        const displayBlog = (blogList, reset = false) => {
            if (reset) {
                row.innerHTML = "";
                currentIndex = 0;
            }
            const nextItems = blogList.slice(currentIndex, currentIndex + limit);

            nextItems.forEach((element) => {
                let card = document.createElement("div");     // ❌ was getElement
                card.className = "card";

                let imgName = "";
                switch (element.category) {
                    case "Business":    imgName = "business.jpeg";    break;
                    case "Culture":     imgName = "culture.jpeg";     break;
                    case "Design":      imgName = "design.jpeg";      break;
                    case "Education":   imgName = "education.jpeg";   break;
                    case "Environment": imgName = "environment.jpeg"; break;
                    case "Health":      imgName = "health.jpeg";      break;
                    case "Lifestyle":   imgName = "lifestyle.jpeg";   break;
                    case "Programming": imgName = "programming.jpeg"; break;
                    case "Science":     imgName = "science.jpeg";     break;
                    case "Technology":  imgName = "technology.jpeg";  break;
                    case "Travel":      imgName = "travel.jpeg";      break;
                    default:            imgName = "default.jpeg";     break;
                }

                card.innerHTML = `
                    <img src="./image/${imgName}" alt="${element.category}">
                    <h1>${element.title}</h1>
                `;                                            // ❌ missing closing > on img tag

                card.onclick = () => {                        // ❌ was onClick (capital C)
                    document.getElementById("model-title").innerText = element.title;
                    document.getElementById("model-body").innerText = element.summary || "No summary available";
                    model.style.display = "flex";
                };

                row.appendChild(card);
            });

            currentIndex += limit;

            if (currentIndex >= blogList.length) {
                loadMoreBtn.style.display = "none";
            } else {
                loadMoreBtn.style.display = "block";
            }
        };

        displayBlog(currentData, true);

        loadMoreBtn.onclick = () => {                         // ❌ was onClick
            displayBlog(currentData);
        };

        filter.onchange = (e) => {
            const selected = e.target.value;
            if (selected === "ALL") {
                currentData = allBlogs;
            } else {
                currentData = allBlogs.filter(blog => blog.category === selected);
            }
            displayBlog(currentData, true);
        };

        closeBtn.onclick = () => {
            model.style.display = "none";
        };

        window.onclick = (event) => {
            if (event.target == model) {
                model.style.display = "none";
            }
        };

    } catch (error) {
        console.error("Fetch error name: " + error.name);
        console.error("Fetch error message: " + error.message);
    }
}

load();