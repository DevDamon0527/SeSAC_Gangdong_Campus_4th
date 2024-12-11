// 클래스
// - ES6 도입하여 클래스 기반 언어처럼 사용 가능.

// 클래스 기본 문법
// #1. class : 클래스를 정의 할 때 사용하는 키워드
class House {
    // #2. constructor : 클래스의 생성자
    // -  객체를 생성할 때 자동으로 호출되며 초기화 작업을 수행
    constructor(year, name, window) {
        // #3. this : 클래스 내부에서 현재 인스턴스를 참조하는 객체.
        // - 인스턴스의 속성, 메서드에 접근할 때 사용.
        // (참고) this.year = year;
        // - 현재 인스턴스(this)에 속성(name)을 추가하고, 그 값을 매개변수 name으로 설정하는 것.

        // - Q) 속성 이름과 매개변수 이름이 같으면?
        // - 코드 가독성 향상
        // - 중복 피하기
        this.year = year;
        this.name = name;
        this.window = window;
    }
    // #4. 메서드 : 클래스 내부에 정의된 함수
    // - 해당 클래스의 인스턴스에서 호출 가능.
    getAge() {
        console.log(`${this.name}는 건축한지 ${2024 - this.year}년 되었어요! `);
    }
    getWindow() {
        console.log(`${this.name}의 창문은 ${this.window}개 입니다!`);
    }
}

// #5. 인스턴스 : 클래스로부터 생성된 실제 객체 - new 키워드 사용하여 생성.
// 클래스 - 설계도
// 인스턴스 - 설계도로 만들어진 "실제 집"
// - 각각 독립적인 객체. (= 각자 자신만의 this 를 가짐.)
// (참고)
// - new를 사용하여 클래스를 호출하면 -> 해당 클래스의 constructor가 실행.
// -> 새로운 인스턴스 생성.

const house1 = new House(1990, '롯데', 1);
// 클래스를 이용해서 인스턴스를 생성시 constructor에 선언된 매개변수대로 값을 지정해야 한다
// console.log(house1)
// console.log(typeof house1)
// console.log(house1.year)
// house1.getAge();
// house1.getWindow();

// (참고) 클래스와 함수의 차이
// - 클래스를 선언하면 JS 엔진이 해당 클래스를 함수로 처리함.
// - But, 함수보다 더 명확한 구조와 문법을 제공함.

// 클래스의 상속
// - 상속을 통해 다른 클래스의 기능을 재사용 가능하다.
// - 'extends' 키워드를 사용하여 상속 구현.
class Apartment extends House {
    constructor(year, name, window, floor, windowMaker) {
        // #6. super() : 부모 클래스의 생성자를 호출 할 때 사용.
        super(year, name, window);
        this.floor = floor;
        this.windowMaker = windowMaker;
    }
    getAptInfo() {
        return `${this.year}년에 지어진 ${this.name} 아파트의 
            총 층수는 ${this.floor} 이며, 창문의 개수는 ${this.window}이다.`;
    }

    // #7. Override (오버라이드) 부모의 메소드와 같은 함수를 재정의할때
    // - 부모 클래스에서 정의된 메서드를 자식 클래스에서 "새롭게 재정의 하거나 변경"하는 것을 의미.
    // - 주로, 부모 클래스에서 제공한 기본 동작을 "자식 클래스의 특성에 맞게 수정" 할 때 사용.

    // ** 규칙
    // - 메서드 이름, 매개변수 리스트가 부모 클래스와 "동일" 해야함.
    // (참고)
    // 부모 매개변수 리스트를 지워도 출력이 잘 된다면?
    // JS 특성 - 동적 언어 이므로, 매개변수를 강제하지 않음.

    getWindow() {
        return `${this.name} 아파트의 ${this.window} 개의 창문은 
            ${this.windowMaker} 회사에서 생산되었습니다.`;
    }
}

const apt1 = new Apartment(2022, '래미안', 3, 20, 'KCC');
console.log(apt1);
console.log(apt1.getAptInfo());
console.log(apt1.getWindow());
