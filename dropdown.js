const dropdowns = document.querySelectorAll('.dropdown-item');

if (dropdowns.length > 0) {
  dropdowns.forEach(function (dropdown) {
    const trigger = dropdown.querySelector('.dropdown-trigger');
    const icon = dropdown.querySelector('.icon');

    trigger.addEventListener('click', function () {
      const isActive = dropdown.classList.contains('active');

      dropdowns.forEach(function (item) {
        item.classList.remove('active');
        item.querySelector('.icon').innerHTML = '&#9662;';
      });

      if (!isActive) {
        dropdown.classList.add('active');
        icon.innerHTML = '&#9652;';
      }
    });
  });
}
