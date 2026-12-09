fetch("./data/shop.json")
  .then(response => response.json())
  .then(data => {
    console.log(data);
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li>
          <img src="${product.img}" alt="${product.title}">
          <h3>${product.title}</h3>
          <p>${product.description}</p>
          <p>Артикул: ${product.vendor_code}</p>
          <p class="price">Цена: ${product.price} р. за 100 г</p>
        </li>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить каталог:", error));
