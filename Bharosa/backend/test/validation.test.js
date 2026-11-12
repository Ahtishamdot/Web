import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateAction, positiveId, RULES } from '../src/validation.js';

const valid = {
  postTask: { title:'Fix kitchen tap', category:'Plumbers', city:'Abbottabad', budget:1500, details:'Please repair the tap' },
  updateTask: { taskId:1, budget:2000, status:'Assigned', details:'Bring replacement tap' },
  cancelTask: { taskId:1, reason:'No longer needed', confirm:true },
  addService: { name:'Repair plumbing', category:'Plumbers', price:1500, availability:'Weekdays', description:'Fixes household pipes' },
  editService: { serviceId:1, price:2500, availability:'Weekends', description:'Fixes pipes and taps' },
  removeService: { serviceId:1, reason:'No longer offered', confirm:true },
  addCategory: { name:'Painters', icon:'🎨', description:'Painting services' },
  editProviderStatus: { providerId:2, status:'Verified', notes:'ID checked in person' },
  removeUser: { userId:2, reason:'User request', confirm:true },
};

test('all nine form actions have distinct backend validation rules', () => {
  assert.deepEqual(Object.keys(RULES).sort(), Object.keys(valid).sort());
});
for (const [action, input] of Object.entries(valid)) {
  test(`${action} accepts valid fields`, () => {
    assert.deepEqual(validateAction(action,input), {data:input});
  });
  test(`${action} rejects invalid/missing fields`, () => {
    assert.ok(Object.keys(validateAction(action,{}).errors).length>0);
  });
}
test('IDs are positive integers and reject injection strings', () => {
  assert.equal(positiveId('42'),42);
  for(const x of ['0','-1','2.5','2x','1e12', {}, null]) assert.equal(positiveId(x),null);
});
test('DELETE requires confirmation and valid reason', () => {
  assert.ok(validateAction('removeUser',{...valid.removeUser, confirm:false}).errors.confirm);
  assert.ok(validateAction('cancelTask',{...valid.cancelTask, reason:'INVALID'}).errors.reason);
});
test('POST rejects unknown action and array payload', () => {
  assert.ok(validateAction('somethingElse', {}).errors);
  assert.ok(validateAction('postTask', []).errors);
});
test('text fields trim values and number fields reject numeric strings at backend', () => {
  const r = validateAction('addService', {...valid.addService, name:'  Repair plumbing  '});
  assert.equal(r.data.name, 'Repair plumbing');
  assert.ok(validateAction('addService', {...valid.addService, price:'1000'}).errors.price);
});
