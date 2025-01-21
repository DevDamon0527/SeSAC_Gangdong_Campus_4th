// 타입 관련 모든 정의가 모여 있는 곳

// #1. Type 지정
// 단일 Todo 아이템 Type
export interface ToDoItem {
    id: number; // 유일 ID
    text: string; // 투두 내용
    completed: boolean; // 완료 여부
}
