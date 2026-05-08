// 1
function filterEvenNumbers(nums: number[]): number[] {
    return nums.filter((num) => num % 2 === 0);
}

// 2
function reverseString(str: string): string {
    let revStr: string = "";

    for (let i = str.length - 1; i >= 0; i--) {
        revStr = revStr + str[i];
    }
    return revStr;
}

// 3
type StringOrNumber = string | number;

function checkType(input: StringOrNumber): string {
    let ans: string = "";

    if (typeof input === "string") {
        ans = "String";
    } else {
        ans = "Number";
    }
    return ans;
}

// 4
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

// 5
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

function toggleReadStatus(book: Book) {
    return {
        ...book,
        isRead: true,
    };
}

// 7
function getIntersection(arr1: number[], arr2: number[]): number[] {
    const set2 = new Set(arr2);
    return arr1.filter((item) => set2.has(item));
}
