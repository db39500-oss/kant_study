function App() {
  return (
    // <div>
    //   Tailwind 클래스 표기법
    //   <p>속성-값 p-4
    //   <p>속성-색상-단계 bg-blue-400</p>
    //   <p>조건:클래스 hover:bg-blue-900</p></p>
    // </div>

    <div className="space-y-3 m-3">
      <p className="text-sm font-semibold text-indigo-500">KANT CAFE</p>
      <h1 className="text-3xl font-bold">오늘의 커피</h1>
      <p className="text-cyan-600">최고급 블루마운틴 원두 사용</p>
      <div className="border border-slate-300 bg-white p-5 rounded-xl shadow-2xl">
        <h2 className="text-xl font-bold">오늘의 공지사항</h2>
        <p>오늘은 2차 역량 평가가 있습니다.</p>
      </div>
      {/* 버튼 */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="bg-indigo-500 rounded-lg px-4 py-1 text-white hover:bg-indigo-700
         active:scale-95 transition"
        >
          주문하기
        </button>
        <button
          type="button"
          disabled
          className="rounded-lg bg-indigo-600 px-4 py-1 text-white cursor-not-allowed disabled:cursor-not-allowed"
        >
          품절
        </button>
      </div>
      {/* 태그 또는 베지 */}
      <div className="flex flex-wrap gap-2 mt-3">
        <span className="bg-emerald-300 px-3 py-1 rounded-full font-medium">
          판매중
        </span>
        <span className="bg-fuchsia-400 px-3 py-1 rounded-full font-medium">
          인기메뉴
        </span>
        <span className="bg-slate-300 text-slate-700 px-3 py-1 rounded-full font-medium">
          품절메뉴
        </span>
      </div>

      {/* Flex 정렬 */}
      <div className="flex items-center justify-between border-slate-300 border rounded-lg p-4 mt-5">
        <div>
          <span className="text-5xl">☕</span>
        </div>
        <span className="font-bold">4,500원</span>
      </div>
      {/* 카드 UI */}
      <article className="mt-5 max-w-sm overflow-hidden border-slate-300 bg-white rounded-2xl shadow-2xl">
        <div className="grid aspect-video place-items-center bg-amber-100 text-6xl">
          ☕
        </div>
        <div className="space-y-3 p-5">
          <h2 className="text-xl font-bold">아메리카노</h2>
        </div>
      </article>
    </div>
  );
}

export default App;
