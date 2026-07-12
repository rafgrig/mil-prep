// function findElement(arr, element, i = 0, j = 0) {
//     if (arr[i] === element) {
//         return arr[i]
//     } else return findElement(arr, element, i + 1, j)

//     if (arr[i][j] === element) {
//         return arr
//     }
// }
function binarySearch(list, item) {
    let low = 0
    let high = list.length - 1

    for (let i = 0; i <= Math.floor(Math.log2(list.length)); i++) { // i <= Math.floor(Math.log(list.length)) because log2(list.length) is the formula for the steps in worst case for the binery search
        let mid = Math.floor((low + high) / 2)
        let guess = list[mid]

        if (guess === item) {
            return mid
        } else if (guess < item) {
            low = mid + 1 // adding 1 because by now you've already search everything up untill mid, and low = mid id making now sence
        } else if (guess > item) {
            high = mid - 1
        }
        return null
    }
}

// console.log(binarySearch([42],
//     42))

//Recursive functions

function factorial(num = 1, total = 1) {
    if (num > 1) return factorial(num - 1, total * num)
    return total
}
// console.log(factorial(5))



function recursiveSum(arr) {
    let arr2 = [...arr]
    if (arr.length === 1) return arr[0]
    else return arr2.shift() + recursiveSum(arr2) // when u write arr2.shift() u can use as a numbr or whatever the first element was, and it is automaticly removes the element from the array
}

function countItems(arr, count = 0) {
    if (!arr[count]) return count
    else return countItems(arr, count + 1)
}

// console.log(countItems([1, 2, 3]))

function findMax(arr, max) {
    let arr2 = [...arr]
    let first = arr2.shift()
    let maximum = first >= arr2[0] ? first : arr2[0]
    maximum = max > maximum ? max : maximum
    if (arr2.length === 1) return maximum
    else return findMax(arr2, maximum)
}

// console.log(findMax([14, 1, 1, 12, 1, 15345345]))

const graph = {
    A: ["G", "C",],
    G: ["F"],
    C: ["D", "E",],
    F: ["B"],
    E: ["F"],
    D: ['F'],
    B: []
}

function breadthFirstSearch(graph, start, end) {
    let arr = []
    let queue = [[start, 0]]
    while (queue.length > 0) {
        const [current, distance] = queue.shift();
        if (graph[current][0]) {
            for (let i of graph[current]) {
                queue.push([i, distance + 1])
            }
        } else if (current === end) {
            arr.push([current, distance])
            queue.shift()
        } else if (!graph[current][0] && current !== end) {
            queue.shift()
        }

    }
    arr.sort((a, b) => a[1] - b[1]);
    return arr[0][1]
}

console.log(breadthFirstSearch(graph, "A", "B"))