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

console.log(binarySearch([42],
    42))