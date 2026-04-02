// Get the ADD A TASK button and formulaire
const button = document.getElementById('add');
const formulaire = document.querySelector('.user .formulaire');

// Toggle formulaire display on button click
button.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Toggle active class
    formulaire.classList.toggle('active');
    
    // Focus on first input when opened
    if (formulaire.classList.contains('active')) {
        const firstInput = formulaire.querySelector('input[type="text"]');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
});

// Close formulaire when clicking outside
document.addEventListener('click', (e) => {
    // If click is not on button or formulaire, close it
    if (!button.contains(e.target) && !formulaire.contains(e.target)) {
        formulaire.classList.remove('active');
    }
});

// Optional: Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        formulaire.classList.remove('active');
    }
});

//Au dessus c'est pour le formulaire qui s'ouvre et se ferme au click et c'est tout de l'IA je dois bosser ça 




const titre = document.getElementById('titre');
const sousTitre = document.getElementById('sous-titre');
const message = document.getElementById('message');
const email = document.getElementById('email');
const dateAjout = document.getElementById('date-ajout');
const dateLimite = document.getElementById('date-limite');
const completer = document.getElementById('completer');

const submitBtn = document.getElementById('ajout');
const form = document.getElementById('connexion');

const listContainer = document.getElementById('list-container');

const ensembleTache = [];



// permet que le truck ne se reinitialise pas automatiquement
form.addEventListener('submit', (e) => {
    e.preventDefault();
    addTask();
});


function afficherTaches() {
    listContainer.innerHTML = ''; 

    ensembleTache.forEach((tache, index) => {
        const li = document.createElement('li');
        li.className = 'task-card';
        
        // Ajouter la classe "checked" si la tâche est complétée
        if (tache.completer === 'complété') {
            li.classList.add('checked');
        }
        
        li.innerHTML = 
          `<h3>Titre: ${tache.titre}</h3>
           <p>Sous-titre: ${tache.sousTitre}</p>
           <p>Message: ${tache.message}</p>
           <p>Email:${tache.email}</p>
           <p>Date d'ajout: ${tache.dateAjout}</p>
           <p>Date Limite: ${tache.dateLimite}</p>
           <p>Statut: <strong>${tache.completer}</strong></p>`;
           li.style.cursor = 'pointer';

           li.dataset.index = index;
           let span = document.createElement('span');
           span.className = 'close';
           span.dataset.index = index;
           span.innerHTML = '\u00d7';
           li.appendChild(span);

           //bouton de suppression
            const delBtn = document.createElement('button');
            delBtn.className = 'delete-btn';
            delBtn.type = 'button';
            delBtn.textContent = 'Supprimer';

            // Assigner l'index de la tâche au bouton ( je suis associé à la tâche numéro X )
            delBtn.dataset.index = index;
            li.appendChild(delBtn);

        listContainer.appendChild(li);

        savedata();
    });

 
    if (ensembleTache.length > 3) {
        listContainer.classList.add(`grid-${ensembleTache.length}x3`);
    } else {
        listContainer.classList.remove(`grid-${ensembleTache.length}x3`);
    }
}

function addTask() {
    if(titre.value == '' || sousTitre.value=='' ) {
        alert("Veillez remplir tout les champs");
    }else{
        const tache = {
            titre: titre.value,
            sousTitre: sousTitre.value,
            message: message.value,
            email: email.value,
            dateAjout: dateAjout.value,
            dateLimite: dateLimite.value,
            completer: completer.value // Récupère la valeur du select (par défaut "non-complété")
        }

        ensembleTache.push(tache);
        console.log(ensembleTache);

        afficherTaches();

        // Vider le formulaire
        titre.value = '';
        sousTitre.value = '';
        message.value = '';
        email.value = '';
        dateAjout.value = '';
        dateLimite.value = '';
        completer.value = 'non-complété'; // Réinitialiser le select
        
        // Fermer le formulaire
        formulaire.classList.remove('active');

        savedata();
        
    }
}


listContainer.addEventListener("click", function(e) {
    const target = e.target;
    const idx = Number(target.dataset.index);
    
    if(target.tagName === "LI" && !Number.isNaN(idx)){
        // Toggle le statut de complétude
        if (ensembleTache[idx].completer === 'complété') {
            ensembleTache[idx].completer = 'non-complété';
        } else {
            ensembleTache[idx].completer = 'complété';
        }
        afficherTaches();
        savedata();
    }
}, false);




// PURE IA
    listContainer.addEventListener('click', function(e) {
    const target = e.target; //Recupére l'élément sur lequel on a cliqué

    if (target.classList && target.classList.contains('delete-btn')) { //verifie que l'élément a bien une liste de classe et que cette liste contient la classe delete-btn
        const idx = Number(target.dataset.index); //Recupére l'index de la tâche associée au bouton et le convertit en nombre 
        if (!Number.isNaN(idx)) { //Vérifie que l'index est un nombre valide (NaN = Not a Number)
            ensembleTache.splice(idx, 1);//supprime la tâche du tableau ensembleTache à l'index idx en elevant 1 élément
            afficherTaches();
            savedata();
        }
        return;
    }

    if (target.classList && target.classList.contains('close')) {
        const idx = Number(target.dataset.index);
        if (!Number.isNaN(idx)) {
            ensembleTache.splice(idx, 1);
            afficherTaches();
            savedata();
        }
        return;
    }

    }, false);




// JSON.stringify convertit le tableau en une chaîne de caractères car localStorage ne peut stocker que des chaînes de caractères
function savedata() {
    localStorage.setItem("taches", JSON.stringify(ensembleTache));
}

// charge les tâches depuis le localStorage      IA
function loaddata() {
    const saved = localStorage.getItem("taches");
    if (saved) {
        try {
            const loaded = JSON.parse(saved); // Convertit la chaîne de caractères en tableau d'objets javascript
                                              //JSON.parse fait l'inverse de JSON.stringify (Retransforme en tableau que tu peux manipuler )
            if (Array.isArray(loaded)) { //Array.isArray vérifie que loaded est bien un tableau ( fonction qui retourne true ou false en cas de tableau ou pas )
                ensembleTache.push(...loaded);  // L'opérateur de décomposition (...) permet d'ajouter chaque élément de loaded individuellement dans ensembleTache
                afficherTaches();
            }
        } catch (e) {
            console.error("Erreur lors du chargement des tâches:", e);
        }
    }
}

// charge les tâches quand la page démarre
window.addEventListener('DOMContentLoaded', loaddata);