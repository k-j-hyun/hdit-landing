(function(){
  var form = document.getElementById('applyForm');
  var msg = document.getElementById('applyMsg');
  var err = document.getElementById('applyError');
  var btn = form.querySelector('.btn-submit');
  var btnText = btn.textContent;

  form.addEventListener('submit', function(e){
    e.preventDefault();
    err.classList.remove('show');
    btn.disabled = true;
    btn.textContent = '전송 중...';
    var data = new FormData(form);
    fetch('https://formsubmit.co/ajax/spellrain@naver.com', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: data
    }).then(function(res){
      if(!res.ok) throw new Error('bad response');
      return res.json();
    }).then(function(){
      form.style.display = 'none';
      msg.classList.add('show');
    }).catch(function(){
      btn.disabled = false;
      btn.textContent = btnText;
      err.classList.add('show');
    });
  });
})();
