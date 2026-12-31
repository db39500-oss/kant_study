# 가위 바위 보 게임 미니 프로젝트

import random

best_count = []

def game(best_count):
    win_count = 0
    com_win = 0

    while win_count <= 2 or com_win <= 2:
        computer_choice = random.choice(["가위", "바위", "보"]) # 컴퓨터 랜덤지정

        print("\n")
        print("=" * 30)
        print(f"{'가위 / 바위 / 보 게임':^24}")
        print("=" * 30)
        print(f"1. 가위 / 2. 바위 / 3. 보")

        user_number = input("번호를 선택하세요. : ")

        while not user_number.isdecimal():
            user_number = input("숫자(1~3)만 입력해주세요 :")
        user_number = int(user_number)

        while user_number > 3 or user_number <= 0 or user_number == "":
            user_number = int(input("1~3 사이의 값을 입력해주세요."))

        if user_number == 1:
            print(f"[게임 결과]\n나: 가위  vs  컴퓨터: {computer_choice}")
        elif user_number == 2:
            print(f"[게임 결과]\n나: 바위  vs  컴퓨터: {computer_choice}")
        elif user_number == 3:
            print(f"[게임 결과]\n나: 보  vs  컴퓨터: {computer_choice}")

        computer_info = {
            "가위" : 1,
            "바위" : 2,
            "보": 3
        }

        com_num = computer_info[computer_choice]

        if user_number == com_num:
            print(f"=> 비김")
            win_count += 0
            com_win += 0
            best_count.clear()
        elif user_number < com_num:
            print(f"=> 패배")
            win_count += 0
            com_win += 1
            best_count.clear()
        elif user_number == 3 and com_num == 1:
            print(f"=> 패배")
            win_count = 0
            com_win += 1
            best_count.clear()
        elif user_number > com_num:
            print(f"=> 승리")
            win_count += 1
            com_win += 0
            
        elif user_number == 1 and com_num == 3:
            print(f"=> 승리")
            win_count += 1
            com_win = 0
            
        if win_count >= 2: 
            print(f"\n{win_count} 판 연속으로 승리 중입니다")

        print(f"현재 스코어  나 {win_count} : {com_win} 컴퓨터")

        # 재시작 여부 묻기
        if win_count >=2 or com_win >= 2:
            restart = input("\n게임을 계속 진행 하시겠습니까? ( y / n ) : ")
           
            if win_count > com_win:
                best_count.append(1)
            else:
                best_count.clear()

            if restart.lower() != "y":
                print(f"게임을 종료합니다 3판2선최고기록 {len(best_count)}판입니다")
                break
            else:
                game(best_count)

game(best_count)