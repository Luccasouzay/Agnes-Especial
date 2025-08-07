document.getElementById('link-sobre').addEventListener('click', function(e) {
  e.preventDefault();
  document.getElementById('sobre').style.display = 'block';
  document.getElementById('mt').style.display = 'none';
});
document.getElementById('link-mt').addEventListener('click', function(e) {
  e.preventDefault();
  document.getElementById('sobre').style.display = 'none';
  document.getElementById('mt').style.display = 'block';
});
