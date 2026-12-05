(function(){
  var form = document.getElementById('applyForm');
  var msg = document.getElementById('applyMsg');
  var err = document.getElementById('applyError');
  var btn = form.querySelector('.btn-submit');
  var btnText = btn.textContent;

  var telInput = form.querySelector('input[name="연락처"]');
  if(telInput){
    telInput.setAttribute('maxlength', 13);
    telInput.addEventListener('input', function(){
      var v = telInput.value.replace(/[^0-9]/g, '').slice(0, 11);
      if(v.length > 10){
        v = v.slice(0,3) + '-' + v.slice(3,7) + '-' + v.slice(7,11);
      } else if(v.length > 6){
        if(v.startsWith('02')){
          v = v.slice(0,2) + '-' + v.slice(2, v.length-4) + '-' + v.slice(-4);
        } else {
          v = v.slice(0,3) + '-' + v.slice(3, v.length-4) + '-' + v.slice(-4);
        }
      } else if(v.length > 3){
        v = v.slice(0,3) + '-' + v.slice(3);
      }
      telInput.value = v;
    });
  }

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
