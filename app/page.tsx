export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-gradient-to-b from-gray-50 to-gray-100 text-gray-800">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-md border border-gray-100 p-8 flex flex-col items-center text-center transition-all hover:shadow-lg">
        {/* 프로필 이미지/아바타 */}
        <div className="w-24 h-24 mb-5 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-inner">
          홍
        </div>

        {/* 이름 */}
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          홍길동
        </h1>

        {/* 상태 배지 */}
        <span className="mt-2 inline-block px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded-full">
          Software Engineer
        </span>

        {/* 소개글 */}
        <p className="mt-4 text-gray-600 text-sm leading-relaxed">
          안녕하세요! 기술을 통해 문제를 해결하고 가치 있는 사용자 경험을 만들어가는 개발자입니다.
        </p>

        {/* 소셜 / 연락처 링크 (심플 버튼형) */}
        <div className="mt-6 w-full flex flex-col gap-2.5">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-200"
          >
            GitHub 바로가기
          </a>
          <a
            href="mailto:example@email.com"
            className="w-full py-2.5 px-4 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-200"
          >
            이메일 보내기
          </a>
        </div>
      </div>
    </main>
  );
}
