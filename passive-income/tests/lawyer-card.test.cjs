const {test}=require('node:test');
const assert=require('node:assert/strict');
const {calculate,recommendStocks,itemPrice}=require('../torn-passive-income.user.js');
test('LAG income and next purchase include the possessive catalogue name',()=>{
  for (const name of ["Lawyer's Business Card",'Lawyer\u2019s Business Card','Lawyer Business Card']) {
    const data={stocks:[{id:1,acronym:'LAG',name:'Legal Authorities Group',market:{price:100},bonus:{passive:false,requirement:750000,frequency:7,description:'1x Lawyer Business Card'}}],
      holdings:[{id:1,shares:750000,bonus:{increment:1,frequency:7}}],
      items:[{id:368,name,is_tradable:true,value:{market_price:700000}}]};
    assert.equal(calculate(data,{saleFee:10}).rows[0].daily,90000);
    const next=recommendStocks(data,{saleFee:10});
    assert.equal(next.rows.length,1);assert.equal(next.rows[0].daily,90000);
    assert.equal(next.rows[0].sharesNeeded,1500000);
  }
});
test('unrelated and unpriced cards remain unavailable',()=>{
  assert.equal(itemPrice([{name:'Business Card',value:{market_price:700000}}],"Lawyer's Business Card"),null);
  assert.equal(itemPrice([{name:"Lawyer's Business Card",value:{market_price:0}}],"Lawyer's Business Card"),null);
});
