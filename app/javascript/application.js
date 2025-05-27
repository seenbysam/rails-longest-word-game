// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"

const uri = "https://dictionary.lewagon.com/";
const guess = document.getElementById('guess').innerText;
const result = document.getElementById('result')
fetch(uri + guess)
  .then(response => response.json())
  .then((data) => {
    if (data.found === true) {
      result.insertAdjacentHTML('beforeend', '<p>The word is a word</p>')
    } else {
      result.insertAdjacentHTML('beforeend', '<p>not a word</p>')
    }
  });
