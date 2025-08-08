document.addEventListener("DOMContentLoaded", () => {
    fetch('data/recipes.json')
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById('recipe-list');
        data.forEach(r => {
            const div = document.createElement('div');
            div.innerHTML = `<h3>${r.name}</h3><img src="${r.image}" alt="${r.name}"><p>${r.instructions}</p>`;
            list.appendChild(div);
        });
    });
});
