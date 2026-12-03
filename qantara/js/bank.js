/* الجسور (المواد): المادة بتظهر «قريبًا» لحد ما يتحط ملف data/<id>.js بتاعها (شكله في data/_template.js). */
(function(Q){
Q.subjects=[{id:'physics',ar:'الفيزياء'},{id:'statics',ar:'الاستاتيكا'},{id:'chemistry',ar:'الكيمياء'},{id:'math',ar:'الرياضيات'}];
Q.bank={subs:{}};
Q.defineSubject=function(id,d){Q.bank.subs[id]=d};
Q.questions=function(){var o=[];Q.subjects.forEach(function(s){var d=Q.bank.subs[s.id];if(d)d.parts.forEach(function(p){p.questions.forEach(function(q){o.push(Object.assign({sid:s.id,pid:p.id},q))})})});return o};
})(window.Q=window.Q||{});
