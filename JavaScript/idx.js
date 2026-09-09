// let a = new Proxy({ name: 'Aram', surename: "Yesayan" }, {
//     setPrototypeOf: (target, value) => {
//         if (value === null) {
//             console.log("Nuh uh")
//         } else return Reflect.setPrototypeOf(target, { greetings: () => { console.log(target.name) }, ...value })

//         return 1

//     },

//     getPrototypeOf: (target) => {
//         console.log("Geting the prototype...")
//         return target.__proto__
//     }
// })

// // console.log(a.__proto__)
// // // Object.setPrototypeOf(a, null)
// // Object.setPrototypeOf(a, { armGreet: () => { console.log("Barev") } })
// // console.log(a.__proto__)

// Object.prototype[Symbol.iterator] = function () {
//     let arr = Object.values(this)
//     let idx = 0

//     return {
//         next: () => {
//             return {
//                 value: arr[idx++],
//                 done: idx > arr.length
//             }
//         }
//     }
// }

// let b = { name: "Ara", addres: "Green str" }

// for (let i of b) {
//     console.log(i)
// }

// let myPromise = new Promise(async function (res, rej) {
//     let isFinished = false
//     // await setTimeout(() => {
//     //     isFinished = true
//     // }, 1000)

//     if (isFinished) res("The task has finised")
//     else rej("The thing is not finished")
// })

// myPromise.then((res) => { console.log(res) }).catch((rej) => { console.log(rej) })


//task 2
const user = {
    name: "John",
    age: 20
}

const proxy = new Proxy(user, {
    get(target, prop, recevier) {
        return target[prop]
    },

    set(target, prop, value) {
        // console.log("target: ", target, " prop: ", prop, ' value; ', value)

        if (prop === "name") {
            return;
        }
        return Reflect.set(...arguments)
    }
})

proxy.name = 'andro'
// console.log(proxy)

//task 3
function countWords(string) {
    let arr = string.split(" ")
    let map = new Map
    for (let i of arr) {

        if (!map.get(i)) {
            map.set(i, 1)
        } else {
            map.set(i, map.get(i) + 1)
        }
    }
    return map
}

// console.log(countWords("hello world hello javascript world hello"))

//task 5

// const range = {
//     start: 1,
//     end: 5,
//     *[Symbol.iterator]() {
//         // return function* () {
//         //     let currnet = this.start
//         //     if (currnet <= this.end) {
//         //         currnet++
//         //         yield currnet
//         //     } else {
//         //         return currnet
//         //     }
//         // }
//         for (let i = this.start; i <= this.end; i++) {
//             yield i
//         }
//         return "e"
//     }
// }

const range = {
    start: 1,
    end: 5,

    [Symbol.iterator]() {
        let currnet = this.start
        let last = this.end
        return {
            next() {
                if (currnet <= last) {
                    return { value: currnet++, done: false }
                } else {
                    return { value: null, done: true }
                }
            }
        }
    }
}

// for (let num of range) {
//     console.log(num)
// }

//task 6
function* numGen() {
    for (let i = 1; i <= 6; i++) {
        yield i
    }
    return;
}

let gen = numGen()

// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())


//task 7

class Range {
    constructor(start, end) {
        if (start > end) [start, end] = [end, start]
        this.start = start
        this.end = end
    }

    *[Symbol.iterator]() {
        for (let i = this.start; i <= this.end; i++) {
            yield i
        }
    }
}

let range1 = new Range(1, 20)
// for (let i of range1) {
//     console.log(i)
// }

//task 8

function sortIntoMap(arr) {
    let map = new Map()

    for (let i of arr) {
        // map.set(i.name, new Set([i.role]))
        if (!map.get(i.role)) {
            map.set(i.role, new Set([i.name]))
        } else {
            map.get(i.role).add(i.name)
        }
    }
    return map
}

const users = [
    { name: "John", role: "admin" },
    { name: "Bob", role: "user" },
    { name: "Alice", role: "admin" },
    { name: "Mike", role: "user" },
    { name: "Steve", role: "moderator" }
];

let sortedMap = sortIntoMap(users)
// console.log(sortedMap)

//task 9
let user1 = {
    name: "John",
    surename: "Smith",
}

let proxy1 = new Proxy(user1, {
    get(target, prop, recevier) {
        if (prop === "fullName") {
            return `${target.name} ${target.surename}`
        }
        return Reflect.get(...arguments)
    }
})

// console.log("name: ", proxy1.name)
// console.log("surename: ", proxy1.surename)
// console.log("fullName: ", proxy1.fullName)

//task 11
const user2 = {
    name: "John",
    age: 20
}

let proxy2 = new Proxy(user2, {
    set(target, prop, value) {
        if (prop === "name" && typeof value !== "string") throw new Error("cannot set name")
        else if (prop === "age" && typeof value !== "number") throw new Error("cannot set age")
        return Reflect.set(...arguments)
    }
})

// proxy2.name = "Armen"
// console.log(proxy2)

//task 12
let config = {
    host: "localhost",
    port: 3000,
    debug: true
}

let configProxy = new Proxy(config, {
    deleteProperty(target, parp) {
        if (parp !== "debug") throw new Error(`cannot delete ${parp}`)
        return Reflect.deleteProperty(...arguments)
    }
})

// delete configProxy.port
// console.log(configProxy)

//task 13
function countNumber(arr) {
    let map = new Map()
    for (let i of arr) {
        if (!map.get(i)) map.set(i, 1)
        else map.set(i, map.get(i) + 1)
    }
    return map
}

function mostFrequent(arr) {
    let map = countNumber(arr)
    let frequentArr = [0, 0]
    for (let i of map) {
        if (i[1] > frequentArr[1]) frequentArr = [i[0], i[1]]
    }
    return frequentArr[0]
}

const numbers = [
    5, 2, 5, 3, 2, 5,
    1, 3, 3, 3, 2
];


let mostFrequentNum = mostFrequent(numbers)
// console.log(mostFrequentNum)


//task 14
const a = new Set([1, 2, 3, 4, 5]);
const b = new Set([4, 5, 6, 7, 8]);

function union(set1, set2) {
    return new Set([...set1, ...set2])
}

// function intersection(set1, set2) {
//     let arr = []
//     for(let i of set1)
// }