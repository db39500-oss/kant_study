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

class Shopping_Kart:
    def __init__(self):
        self.bascket = []

    def __str__(self):
        return f"현재 장바구니: {len(self.bascket)}개 {self.bascket}"

    def __repr__(self):
        return f"현재 장바구니: {len(self.bascket)}개 {self.bascket}"
                           
    # 장바구니 담기
    def add_kart(self, item):
        self.bascket.append(item)

    def remove_kart(self, item):
        self.bascket.remove(item)
        
    def show_bascket(self):
        return f"장바구니 목록 : {self.bascket}"

# 상품 클래스
# 속성
# - 제품명
# - 가격

class Item:
    def __init__(self, name, price):
        self.name = name
        self.price = price
        # print(f"상품 이름: {self.name}, 가격 : {self.price}")

    def __repr__(self):
        return f"상품 이름: {self.name}, 가격 : {self.price}"
    


kart = Shopping_Kart()
apple = Item("사과", "3000")
apple2 = Item("사과2", "3000")
apple3 = Item("사과3", "3000")

for x in range(1, 10):
    kart.add_kart(Item(str(x), 1000)) 

print(kart)