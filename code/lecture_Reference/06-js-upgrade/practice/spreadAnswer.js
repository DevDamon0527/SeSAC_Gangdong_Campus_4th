// 실습 1
const word1 = 'abc';
const word2 = 'xyz';

const result = [...word1, ...word2];

console.log(result); // ["a", "b", "c", "x", "y", "z"]

// 실습 2
// Shape 클래스 정의
class Shape {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height; // 넓이 구하기
    }
}

// 직사각형 객체 생성
let rec1 = new Shape(3, 4);
console.log(rec1.getArea()); // 12가 출력됩니다.

// 실습 3
// 1. Rectangle 클래스 정의
class Rectangle extends Shape {
    constructor(width, height) {
        super(width, height); // 부모 클래스의 생성자 호출
    }

    // 사각형의 대각선 길이를 구하는 메소드 추가
    getDiagonal() {
        return Math.sqrt(this.width ** 2 + this.height ** 2); // 피타고라스의 정리
    }
}

// 2. Triangle 클래스 정의
class Triangle {
    constructor(base, height) {
        this.base = base;
        this.height = height;
    }

    // 삼각형의 넓이를 구하는 메소드
    getArea() {
        return (this.base * this.height) / 2;
    }
}

// 3. Circle 클래스 정의
class Circle extends Shape {
    constructor(radius) {
        super(radius, radius); // 원은 가로와 세로가 같으므로 동일 값으로 전달
        this.radius = radius; // 반지름
    }

    // 원의 넓이를 구하는 메소드
    getArea() {
        return Math.PI * this.radius ** 2; // 원의 넓이 계산
    }
}

// 인스턴스 생성 및 확인

// Rectangle 인스턴스
let rec2 = new Rectangle(3, 4);
console.log(rec2.getArea()); // 사각형 넓이: 12
console.log(rec2.getDiagonal()); // 사각형 대각선 길이

// Triangle 인스턴스
let tri = new Triangle(4, 6);
console.log(tri.getArea()); // 삼각형 넓이: 12

// Circle 인스턴스
let cir = new Circle(5);
console.log(cir.getArea()); // 원 넓이: 78.5398 (반지름이 5일 때)
