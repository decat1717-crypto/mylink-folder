@echo off
chcp 65001 > nul
echo ==============================================
echo [토스 프로필] 개발 서버를 시작합니다...
echo ==============================================

:: 3000번 포트 점유 중인 프로세스 자동 정리
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    echo 기존 3000번 포트 프로세스(PID: %%a)를 종료합니다...
    taskkill /f /pid %%a > nul 2>&1
)

echo.
echo http://localhost:3000 주소로 개발 서버를 실행합니다.
echo 브라우저에서 'http://localhost:3000'을 열어주세요!
echo.
npm.cmd run dev
