// Scrollspy: highlights the menu link for the section on screen (Lab 4)
let scrollSpy = new bootstrap.ScrollSpy(document.body, { target: '#mainNav' });


document.addEventListener('DOMContentLoaded', function () {

  // PROJECT FILTER AND SEARCH 
  // My own JavaScript, based on Lab 2 step 3. 
  const cards = document.querySelectorAll('.project-item');
  const searchBox = document.getElementById('projectSearch');
  const buttons = document.querySelectorAll('[data-filter]');
  const resultCount = document.getElementById('resultCount');
  const noResults = document.getElementById('noResults');
  let category = 'all';

  // Shows or hides each card depending on the selected year and the search box
  function updateCards() {
    const query = searchBox.value.trim().toLowerCase();
    let shown = 0;

    cards.forEach(function (card) {
      const matchesCategory = category === 'all' || card.dataset.category === category;
      const matchesText = card.dataset.search.includes(query);
      const visible = matchesCategory && matchesText;
      card.classList.toggle('d-none', !visible);
      if (visible) shown++;
    });

    // Result count (Lab 2 extension)
    resultCount.textContent = 'Showing ' + shown + ' of ' + cards.length + ' projects';

    // "No results" message when nothing matches (Lab 2 challenge)
    noResults.classList.toggle('d-none', shown > 0);
  }

  // Filter buttons
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      category = button.dataset.filter;

      // Make only the clicked button look selected (Lab 2 challenge)
      buttons.forEach(function (otherButton) {
        otherButton.classList.remove('btn-dark', 'active');
        otherButton.classList.add('btn-outline-dark');
        otherButton.setAttribute('aria-pressed', 'false');
      });
      button.classList.remove('btn-outline-dark');
      button.classList.add('btn-dark', 'active');
      button.setAttribute('aria-pressed', 'true');

      updateCards();
    });
  });

  // Live search: the cards update as you type
  searchBox.addEventListener('input', updateCards);

  // Reset button inside the "no results" message (Lab 2 extension)
  document.getElementById('resetFilters').addEventListener('click', function () {
    searchBox.value = '';
    buttons[0].click(); 
    searchBox.focus();
  });

  // Run once when the page loads so the count shows straight away
  updateCards();


  // PROJECT DETAILS MODAL 
  // Based on Lab 2 step 4. Bootstrap opens the modal;
  // this code fills it with the details stored on the button that was clicked.
  const modal = document.getElementById('projectModal');
  modal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    document.getElementById('projectModalTitle').textContent = button.dataset.title;
    document.getElementById('projectModalYear').textContent = button.dataset.year;
    document.getElementById('projectModalDescription').textContent = button.dataset.description;
    document.getElementById('projectModalTools').textContent = button.dataset.tools;
  });


  //  CONTACT FORM 
  // Based on Lab 3 steps 4 and 5. Checks the form, shows the errors next to each field,
  // then gets the message ready in the visitor's own email app.
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault(); // stop the page reloading
      const feedback = document.getElementById('formSuccess');
      feedback.classList.add('d-none');
      form.classList.add('was-validated');

      // If anything is wrong, move the cursor to the first problem and stop here
      if (!form.checkValidity()) {
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Read what the visitor typed (Lab 3 step 5)
      const values = new FormData(form);
      const firstName = String(values.get('fullName')).trim().split(/\s+/)[0];

      // My improvement on Lab 3: this site has no server to send email, so instead of
      // throwing the message away, build a link that opens the visitor's own email app
      // with the subject and message already filled in
      const subject = 'Portfolio message: ' + values.get('subject');
      const body = values.get('message') + '\n\n' + values.get('fullName') + '\n' + values.get('email');
      document.getElementById('mailLink').href =
        'mailto:ameerhassouna0@gmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      document.getElementById('successName').textContent = firstName;
      feedback.classList.remove('d-none');

      // Clear the form only after it was valid (Lab 3), then move focus to the success message
      form.reset();
      form.classList.remove('was-validated');
      feedback.focus();
    });
  }

});