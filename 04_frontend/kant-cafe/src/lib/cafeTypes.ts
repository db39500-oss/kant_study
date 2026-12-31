// 타입 Type

// 상품 구분(종류) | 유니온
export type Category = "coffee" | "tea" | "icecream";

// 메뉴
export type Menu = {
  id: number;
  name: string;
  price: number;
  category: Category; // 여기선 위에 정의했던대로 커피 티 아이스크림 중 들어가게된다
};

// 장바구니
export type CartItem = {
  menu: Menu;
  quantity: number;
};
