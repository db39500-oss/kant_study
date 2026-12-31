# shopping cart 클래스 선언
# 상품 목록 저장 기능
# 매서드
# - 장바구니 담기
# - 장바구니 빼기
# - 상품 목록 조회

# 상품 클래스
# 속성
# - 제품명
# - 가격

# 쇼핑 카트 생성
# 상품 3개 생성
# 상품 1개 장바구니 담기
# 상품 1개 장바구니 담기
# 상품 1개 장바구니 에서 빼기
# 장바구니에 담기 상품 목록 조회

class Shopping_Cart:
    # 저장 기능
    def __init__(self):
        self.bucket = []

    # 장바구니 담기
    def add_item(self, item):
        self.bucket.append(item)

    # 장바구니 빼기
    def remove_item(self, item):
        self.bucket.remove(item)

    # 상품 목록 조회
    def show_items(self):
        return self.bucket

# 상품 클래스
# 속성
# - 제품명
# - 가격

class Item:
    def __init__(self, name, price):
        self.name = name
        self.price = price

# 쇼핑 카트 생성
# 상품 3개 생성
# 상품 1개 장바구니 담기
# 상품 1개 장바구니 담기
# 상품 1개 장바구니 에서 빼기
# 장바구니에 담기 상품 목록 조회

cart = Shopping_Cart()
item_a = Item("초코파이", 12000)
item_b = Item("새우깡", 2500)
item_c = Item("빅파이", 3000)

cart.add_item(item_a)

cart.add_item(item_b)

cart.add_item(item_c)

cart.remove_item(item_b)

for Item in cart.show_items():
    print(Item.name, Item.price)