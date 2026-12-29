import{test,expect} from "@playwright/test"

test.beforeAll(async ()=>{
    console.log('This is Before All')
})

test.beforeEach(async ()=>{
    console.log('This is Before Each')
})

test.afterAll(async ()=>{
    console.log('This is After all')
})

test.afterEach(async ()=>{
    console.log('This is After Each')
})

test('This is First Test',async ()=>{
    console.log('this is my First Test')
})

test('This is Second Test',async ()=>{
    console.log('this is my Second Test')
})