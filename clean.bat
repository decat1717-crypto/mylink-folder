@echo off
chcp 65001 > nul
echo ==============================================
echo [.next 캐시 초기화 및 포트 정리]
echo ==============================================

:: 3000번 포트 정리
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    echo 3000번 포트 프로세스(PID: %%a) 종료 중...
    taskkill /f /pid %%a > nul 2>&1
)

:: .next 폴더 완전 삭제
if exist .next (
    echo .next 캐시 폴더 삭제 중...
    rd /s /q .next
)

echo 초기화 완료! 이제 'dev.bat'을 실행해 보세요.
pause
