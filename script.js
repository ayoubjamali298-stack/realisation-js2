let livres = [
    {code:2,titre:"Jane Eyre", annee:1847 ,prix:99,auteur:"CharlotteBrontë" ,disponible :true},
    {code:2,titre:"octobr", annee:1947 ,prix:199,auteur:"ahmadben ali" ,disponible :true},

];

let btnAjouter = document.getElementById("ajoute-livre");
let catalogue = document.getElementById("catalogue");
let searchInput = document.getElementById("search");

// New: sort state ('none' | 'asc' | 'desc') and sort control
let sortState = 'none'; // cycles: none -> asc -> desc -> none

function createSortControl() {
    if (document.getElementById('sortAlpha')) return;
    let btnSort = document.createElement('button');
    btnSort.id = 'sortAlpha';
    btnSort.type = 'button';
    btnSort.textContent = 'Sort: none';
    btnSort.style.marginRight = '8px';
    btnSort.addEventListener('click', () => {
        if (sortState === 'none') sortState = 'asc';
        else if (sortState === 'asc') sortState = 'desc';
        else sortState = 'none';
        btnSort.textContent = sortState === 'none' ? 'Sort: none' : sortState === 'asc' ? 'Sort: A→Z' : 'Sort: Z→A';
        afficherLivres(searchInput.value);
    });
    // place before catalogue if possible, otherwise at top of body
    if (catalogue && catalogue.parentNode) catalogue.parentNode.insertBefore(btnSort, catalogue);
    else document.body.insertBefore(btnSort, document.body.firstChild);
}

function afficherLivres(filtre = "") {
    catalogue.innerHTML = "";

    // filter (case-insensitive)
    let livresFiltres = livres.filter(livre =>
        livre.titre.toLowerCase().includes(filtre.toLowerCase())
    );

    // sort according to sortState
    if (sortState !== 'none') {
        livresFiltres.sort((a, b) => {
            // localeCompare with base sensitivity for alphabetic compare
            const cmp = a.titre.localeCompare(b.titre, undefined, { sensitivity: 'base' });
            return sortState === 'asc' ? cmp : -cmp;
        });
    }

    livresFiltres.forEach((livre) => {
        let div = document.createElement("div");
        div.className = "carte";

        // show Reserve or Return button depending on availability
        const dispoText = livre.disponible ? "Oui" : "Non";
        div.innerHTML = `
          <h3>${livre.titre}</h3>
          <p>Code : ${livre.code}</p>
          <p>Auteur : ${livre.auteur}</p>
          <p>Année : ${livre.annee}</p>
          <p>Prix : ${livre.prix} DH</p>
          <p>Disponible : ${dispoText}</p>
        `;

        // Buttons container
        let btnContainer = document.createElement('div');

        // Reserve / Return button
        let btnToggle = document.createElement('button');
        btnToggle.type = 'button';
        btnToggle.textContent = livre.disponible ? 'Réserver' : 'Retourner';
        btnToggle.style.marginRight = '8px';
        btnToggle.addEventListener('click', function () {
            // toggle availability on the actual object
            livre.disponible = !livre.disponible;
            // re-render with current filter to reflect change
            afficherLivres(searchInput.value);
        });
        btnContainer.appendChild(btnToggle);

        // Delete button
        let btnDelete = document.createElement('button');
        btnDelete.type = 'button';
        btnDelete.textContent = 'Supprimer';
        btnDelete.className = 'supprime';
        btnDelete.addEventListener('click', function () {
            // need to find the real index in the original livres array
            let realIndex = livres.indexOf(livre);
            if (realIndex > -1) {
                livres.splice(realIndex, 1);
            }
            afficherLivres(searchInput.value);
        });
        btnContainer.appendChild(btnDelete);

        div.appendChild(btnContainer);
        catalogue.appendChild(div);
    });
}

document.getElementById("form-ajout").addEventListener("submit", function (e) {
    e.preventDefault()
    let code = Number(document.getElementById("code").value);
    let titre = document.getElementById("titre").value;
    let auteur = document.getElementById("auteur").value;
    let annee = Number(document.getElementById("annee").value);
    let prix = Number(document.getElementById("prix").value);


    let disponible = document.getElementById("disponible").value === "true";

    let nouveauLivre = { code, titre, auteur, annee, prix, disponible };

    livres.push(nouveauLivre);
    // re-render respecting current search and sort
    afficherLivres(searchInput.value);
    document.getElementById("form-ajout").reset();
});


let btnSearch = document.getElementById("btnSearch")
btnSearch.addEventListener("click", function () {
  afficherLivres(searchInput.value);
});

// create sort control and initial render
createSortControl();
afficherLivres();