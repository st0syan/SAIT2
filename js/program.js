fetch("./data/program.json")
  .then(response => response.json())
  .then(data => {
    console.log(data);

    document.querySelector("#program-title").textContent = data.program.title;
    document.querySelector("#program-description").textContent = data.program.description;
    document.querySelector("#program-details").textContent = data.program.details;
    document.querySelector("#program-url").href = data.program.programUrl;

    document.querySelector("#people-list").innerHTML = data.people
      .map(person => {
        let links;
        if (person.kr1Url) {
          links = `<a href="${person.kr1Url}" target="_blank">Контрольная 1</a>
                   <a href="${person.kr2Url}" target="_blank">Контрольная 2</a>`;
        } else {
          links = `<a href="${person.siteUrl}" target="_blank">Ссылка на страницу</a>`;
        }
        return `
          <div>
            <img src="${person.photo}" alt="${person.alt}">
            <p>${person.role}</p>
            <h3>${person.name}</h3>
            <a href="mailto:${person.email}">${person.email}</a>
            ${links}
          </div>
        `;
      })
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные о программе:", error));
