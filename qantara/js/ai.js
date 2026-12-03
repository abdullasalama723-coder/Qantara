/* طبقة الذكاء الاصطناعي: فاضية دلوقتي ومفيش أي اتصال خارجي. لإضافة مزوّد مستقبلًا سجّله بـ Q.ai.register({explain:async ctx=>({text:'...'})}) وزرار «اشرح» هيظهر لوحده. */
(function(Q){
Q.ai={provider:null,
 register(p){this.provider=p},
 available(){return !!this.provider},
 explain(question,pick){return this.provider?this.provider.explain({question:question,pick:pick}):Promise.resolve(null)}};
})(window.Q=window.Q||{});
