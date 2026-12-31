// 예외 처리
// try catch finally

function parseUser(text) {
  try {
    return JSON.parse(text); // 텍스르를 JSON 객체를 반환
  } catch (error) {
    console.log("읽기 실패:", error.name);
    return null;
  } finally {
    console.log("JSON 파싱 작업 종료");
  }
}
console.log(parseUser('{"name": "김칸트"}'));
console.log(parseUser('{ name : "홍길동"}'));

console.clear();

// Error Raise : 에러 생성
// 출금 (잔액, 출금요청금액)

function withdraw(balance, amount) {
  // 잔액보다 출금요청금액이 큰 경우
  if (balance < amount)
    throw new Error(`잔액이 부족합니다. (잔액 : ${balance}원)`);
}

try {
  withdraw(10000, 20000);
} catch (error) {
  console.log("실패:", error.message); // 자동완성안됨
}

console.clear();

// 배열에 스프레드
const nums = [1, 2, 3];

const total = [...nums, 4, 5]; // [1, 2, 3, 4, 5]

console.log(total);

// 객체에 스프레드
const settings = { theme: "dark", fontSize: 16 };
const globalSettings = { ...settings, fontFamily: "namum gothic" };

console.log(globalSettings);

console.clear();

// ? / ??   ? :     ?? : 앞에 있는 것이 널이면 뒤쪽 내용을 반환
const user = { name: "김칸트", age: 23, level: 10 };

console.log(user.name);
console.log(user.profile?.image); // 에러 대신에 undefined
// console.log(user.getLevel());
console.log(user.getLevel?.()); // 없는 메서드도 안전하게..

console.clear();

// ?? 널 병합연산자
// A ?? B; // A가 Null 이면 B, A가 Null이 아니면 A

console.log(user.level ?? 50); // 10
console.log(user.nickname ?? "익명사용자");
