function renderProducts(products, containerId, type) {

    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "";

    products.forEach(product => {

        let cardClass = "sale-product-card";
        let imageClass = "product-media";
        let infoClass = "product-info";
        let titleClass = "product-title-row";

        if (type === "showroom") {
            cardClass = "showroom-card";
            imageClass = "showroom-image";
            infoClass = "showroom-info";
            titleClass = "showroom-title-row";
        }

        const progress = product.sold && product.remain
            ? (product.sold / (product.sold + product.remain)) * 100
            : 0;

        container.innerHTML += `

        <div class="col-6 col-md-4 col-lg-3">

            <article class="${cardClass}">

                <div class="product-actions">

                    <button class="icon-action js-favorite">
                        <i class="bi bi-heart"></i>
                    </button>

                    <button class="icon-action js-add-cart">
                        <i class="bi bi-cart3"></i>
                    </button>

                </div>

                <div class="${imageClass}">
                    <img src="${product.image}" alt="${product.name}">
                </div>

                <div class="${infoClass}">

                    <div class="${titleClass}">

                        <h3>${product.name}</h3>

                        <p>
                            ${product.price}
                            <span>VND</span>
                        </p>

                    </div>

                    <div class="color-options">

                        <button class="color-dot active" style="--swatch:#fff5e8"></button>
                        <button class="color-dot" style="--swatch:#f0c9b8"></button>
                        <button class="color-dot" style="--swatch:#dad8ce"></button>
                        <button class="color-dot" style="--swatch:#acb3a1"></button>

                    </div>

                </div>

                ${
                    type === "flash"
                    ?
                    `
                    <div class="sale-progress">

                        <div class="sale-progress-bar">

                            <div
                                class="sale-progress-fill"
                                style="width:${progress}%">
                            </div>

                        </div>

                        <div class="sale-progress-info">

                            <span>Đã bán ${product.sold}</span>

                            <span>Còn lại ${product.remain}</span>

                        </div>

                    </div>

                    <a href="#" class="buy-now-btn">
                        Mua ngay
                    </a>
                    `
                    :
                    ""
                }

            </article>

        </div>

        `;

    });
    initEvents();

}

renderProducts(
    flashSaleProducts,
    "flash-sale-products",
    "flash"
);

renderProducts(
    newProducts,
    "new-products",
    "new"
);

renderProducts(
    showroomProducts,
    "showroom-products",
    "showroom"
);



// ==========NEWS=========
function renderNews(){

    const container = document.getElementById("news-container");

    if(!container) return;

    container.innerHTML = "";

    news.forEach(item=>{

        container.innerHTML += `

          <div class="col-lg-4 col-md-6">

            <article class="news-card">

                <div class="news-image">

                    <img src="${item.image}" alt="${item.title}">

                </div>

                <div class="news-content">

                    <h3>${item.title}</h3>

                    <span>${item.date}</span>

                    <p>${item.desc}</p>

                    <a href="#">
                        <i class="bi bi-arrow-right"></i>
                    </a>

                </div>

            </article>

        </div>

        `;

    });

}
renderNews();