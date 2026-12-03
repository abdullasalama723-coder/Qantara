/* طبقة التخزين: كل التطبيق بيكلّمها هي بس. لتغيير طريقة التخزين (مثلًا IndexedDB) بدّل المحتوى هنا وخلّي نفس الدوال. */
(function(Q){
var P='qn:',mem={};
Q.storage={
 async get(k,d){try{var v=localStorage.getItem(P+k);return v==null?d:JSON.parse(v)}catch(e){return k in mem?mem[k]:d}},
 async set(k,v){try{localStorage.setItem(P+k,JSON.stringify(v))}catch(e){mem[k]=v}},
 async remove(k){try{localStorage.removeItem(P+k)}catch(e){delete mem[k]}}
};
})(window.Q=window.Q||{});
