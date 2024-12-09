// 실습1
// 두 개 변수 선언.
const word1 = 'abc';
const word2 = 'xyz';

// Q) 두 개의 문자열 합쳐서 배열로 만들기
// A) ["a" , "b", "c", "x", "y", "z"]

// 실습2
// 클래스

// Shape(직사각형) 클래스의 속성 : 가로와 세로
// Shape 클래스의 메소드 : getArea()
// - 넓이 반환하는 메소드 (가로 * 세로)

let rec1 = new Shape(3, 4);
console.log(rec1.getArea()); // 12가 나오는지 확인.

// 실습3
/**
 * 1. Rectangle(직사각형) 클래스 만들기
 * - Shape 클래스 상속
 * - 사각형의 넓이 구하는 메소드 : getArea()
 * - 직사각형의 대각선 길이 구하는 메소드 추가
 * - Math.sqrt() 이용 : Math.sqrt(n**2) == n // Math.sqrt(9) == 3
 *   제곱근 구하는 함수
 *
 * 2. Triangle(삼각형) 클래스 만들기
 * - 넓이 반환하는 메소드 : getArea()
 *
 * 3. Circle(원) 클래스 만들기
 * - Shape 클래스를 상속
 * - width, height 이외에 radius 생성자 추가
 * - getArea() 메소드는 원의 넓이를 리턴.
 *
 * - Shape를 상속받은 각각의 클래스 Retangel, Triangle, Circle 클래스를
 * 이용해서 인스턴스 하나씩 생성
 * - getArea로 사각형, 삼각형, 원의 넓이가 잘 나오는지 확인하기.
 */
