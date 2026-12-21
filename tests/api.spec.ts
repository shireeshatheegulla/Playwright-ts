import {test, expect} from '@playwright/test';

test('get a post',async({request})=>{
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect (response.status()).toBe(200);
    const body=await response.json();
    expect(body.id).toBe(1);
    expect(body.userId).toBe(1);
    console.log(body);
})
test("Create a post",async({request})=>{
    const response=await request.post('https://jsonplaceholder.typicode.com/posts',{
        data:{
            title:"heading1",
            body:"hellow",
            userid:2,
        }
    });
    expect(response.status()).toBe(201);
    const body=await response.json();
    console.log(body);
})
test("update a post",async({request})=>{
    const response=await request.put('https://jsonplaceholder.typicode.com/posts/1',{
        data:{title:"heading new"
            
        }

});
    expect(response.status()).toBe(200);
    const body=await response.json();
    console.log(body);
})