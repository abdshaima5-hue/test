import{test,expect} from '@playwright/test'

test('Asserting Complex JSON Response',async({request})=>{
    const url ="https://jsonplaceholder.typicode.com/posts";
    const response=await request.get(url)
    await expect(response).toBeOK();

    const body = await response.json();
    expect(body).toHaveLength(100);
    expect(body[0]).toMatchObject({ userId: 1, id: 1 });
})