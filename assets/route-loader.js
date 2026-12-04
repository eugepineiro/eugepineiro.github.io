(function () {
  'use strict';

  fetch('/index.html')
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Unable to load the portfolio application.');
      }
      return response.text();
    })
    .then(function (html) {
      document.open();
      document.write(html);
      document.close();
    })
    .catch(function () {
      var status = document.getElementById('route-status');
      if (status) {
        status.textContent = 'The article could not be loaded. Return to the portfolio overview and try again.';
      }
    });
}());
